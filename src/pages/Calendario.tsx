import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./css/calendario.css";
import "./css/toolbar.css";
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
  getDoc,
  updateDoc,
  doc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";
import Zoom from "react-medium-image-zoom";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonCard,
  IonTitle,
  IonCardContent,
  IonContent,
  IonCardHeader,
  IonCardTitle,
  IonButton,
  IonCardSubtitle,
  IonButtons,
  IonMenuButton,
} from "@ionic/react";

import app from "./firebaseConfig";
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";

interface EventCardProps {
  id: string;
  title: string;
  date: Date;
  img: string;
  local: string;
  horario: string;
  isSelected: boolean;
  handleCheckboxChange: (eventId: string, newIsSelected: boolean) => void; // Modificado para aceitar dois argumentos
}

const EventCard: React.FC<EventCardProps> = ({
  id,
  title,
  date,
  img,
  local,
  horario,
  isSelected,
  handleCheckboxChange,
}) => {
  return (
    <IonCard>
      <IonCardHeader>
        <IonCardTitle>{title}</IonCardTitle>
        <IonCardSubtitle style={{ marginLeft: "-0px" }}>
          {date.toLocaleString("pt-PT", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </IonCardSubtitle>
      </IonCardHeader>
      <IonCardContent>
        <Zoom>
          <img
            src={img}
            alt="Event"
            style={{ maxWidth: "100%", height: "auto" }}
          />
          <div style={{ marginTop: "10px" }}>
            <strong>Local: </strong>
            {local}
          </div>
          <div style={{ marginTop: "10px" }}>
            <strong>Horário: </strong>
            {horario}
          </div>
          <div style={{ marginTop: "10px" }}>
            <strong>Quero participar:</strong>{" "}
            <input
              type="checkbox"
              style={{ width: "15px", height: "15px" }}
              checked={isSelected}
              onChange={() => handleCheckboxChange(id, !isSelected)}
            />
          </div>
        </Zoom>
      </IonCardContent>
    </IonCard>
  );
};

const Calendario: React.FC = () => {
  const [date, setDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [events, setEvents] = useState<EventCardProps[]>([]);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([]);

  const auth = getAuth();

  useEffect(() => {
    fetchEventos();
  }, []);

  const fetchEventos = async () => {
    try {
      const db = getFirestore(app);
      const eventosCollection = collection(db, "Eventos");
      const eventosSnapshot = await getDocs(eventosCollection);
      const user = auth.currentUser;

      if (user) {
        const userEmail = user.email;
        const userQuery = query(
          collection(db, "Utilizadores"),
          where("email", "==", userEmail)
        );
        const userQuerySnapshot = await getDocs(userQuery);

        if (!userQuerySnapshot.empty) {
          const userDoc = userQuerySnapshot.docs[0];
          const userData = userDoc.data();
          const eventosGuardados = userData.EventosGuardados || [];

          const eventosData: EventCardProps[] = eventosSnapshot.docs.map(
            (doc) => {
              const dateArray = doc.data().Data.split("/");
              const eventDate = new Date(
                Number(dateArray[0]),
                Number(dateArray[1]) - 1,
                Number(dateArray[2])
              );

              const eventId = doc.id;
              const isSelected = eventosGuardados.includes(eventId);

              return {
                id: eventId,
                date: eventDate,
                title: doc.data().Nome || "",
                img: doc.data().Imagem || "",
                local: doc.data().Local || "",
                horario: doc.data().Horario || "",
                isSelected: isSelected,
                handleCheckboxChange: handleCheckboxChange,
              };
            }
          );

          setSelectedEvents(eventosGuardados); // Defina os eventos selecionados no estado

          setEvents(eventosData);
        } else {
          console.error("Usuário não encontrado");
        }
      } else {
        console.error("Usuário não autenticado");
      }
    } catch (error) {
      console.error("Erro ao buscar eventos:", error);
    }
  };

  const handleCheckboxChange = async (
    eventId: string,
    newIsSelected: boolean
  ) => {
    try {
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        console.error("Usuário não autenticado");
        return;
      }

      const userEmail = user.email;
      const firestore = getFirestore(app);

      // Atualize o estado selecionado
      const updatedSelectedEvents = newIsSelected
        ? [...selectedEvents, eventId]
        : selectedEvents.filter((id) => id !== eventId);

      setSelectedEvents(updatedSelectedEvents);

      // Obtenha uma referência para o documento do usuário
      const userQuerySnapshot = await getDocs(
        query(
          collection(firestore, "Utilizadores"),
          where("email", "==", userEmail)
        )
      );

      // Verifique se há um documento correspondente ao usuário
      if (!userQuerySnapshot.empty) {
        // Suponha que haja apenas um documento correspondente ao usuário
        const userDoc = userQuerySnapshot.docs[0];
        const userId = userDoc.id;
        const userDocRef = doc(firestore, "Utilizadores", userId);

        // Verifique se o usuário existe
        if (userDoc.exists()) {
          let updatedUserData;
          if (newIsSelected) {
            updatedUserData = {
              EventosGuardados: arrayUnion(eventId),
            };
          } else {
            updatedUserData = {
              EventosGuardados: arrayRemove(eventId),
            };
          }

          // Atualize os dados do usuário na tabela Utilizadores
          await updateDoc(userDocRef, updatedUserData);

          console.log(
            `Evento com ID ${eventId} atualizado nos EventosGuardados do usuário com e-mail ${userEmail}`
          );

          // Obter a referência do documento do evento
          const eventDocRef = doc(firestore, "Eventos", eventId);
          const eventDocSnapshot = await getDoc(eventDocRef);

          if (eventDocSnapshot.exists()) {
            const eventData = eventDocSnapshot.data();
            let currentParticipants = eventData?.participantes || 0;

            // Atualize o número de participantes do evento na tabela de Eventos
            if (newIsSelected) {
              currentParticipants++;
            } else {
              currentParticipants--;
            }

            await updateDoc(eventDocRef, {
              participantes: currentParticipants,
            });

            console.log(
              `Número de participantes do evento com ID ${eventId} atualizado com sucesso.`
            );
          } else {
            console.error(`Evento com ID ${eventId} não encontrado.`);
          }
        } else {
          console.error("Usuário não encontrado");
        }
      } else {
        console.error("Usuário não encontrado");
      }
    } catch (error) {
      console.error(
        "Erro ao adicionar evento aos EventosGuardados do usuário:",
        error
      );
    }
  };

  const tileClassName = ({ date }: { date: Date }): string | null => {
    const formattedDate = date.toDateString();
    const eventForDay = events.find(
      (event) => event.date.toDateString() === formattedDate
    );

    return eventForDay ? "event-marker" : "";
  };

  const onChange = (newDate: Date) => {
    setDate(newDate);
  };

  const onCalendarClick = (value: Date) => {
    setSelectedDate(value);
  };

  return (
    <IonPage>
      <IonHeader class="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton color="dark" />
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonHeader class="ion-no-border">
          <IonToolbar>
            <IonTitle
              style={{ marginLeft: "-17px", marginBottom: "25px" }}
              size="large"
            >
              <strong>Eventos locais</strong>
            </IonTitle>
          </IonToolbar>
        </IonHeader>
        <div>
          <Calendar
            className="custom-calendar"
            value={date}
            tileClassName={tileClassName}
            onClickDay={onCalendarClick}
          />

          {selectedDate && (
            <div className="main">
              {events
                .filter(
                  (event) =>
                    event.date.toDateString() === selectedDate.toDateString()
                )
                .map((event, index) => (
                  <EventCard
                    key={index}
                    id={event.id}
                    title={event.title}
                    date={event.date}
                    img={event.img}
                    local={event.local}
                    horario={event.horario}
                    isSelected={selectedEvents.includes(event.id)}
                    handleCheckboxChange={handleCheckboxChange}
                  />
                ))}
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Calendario;
