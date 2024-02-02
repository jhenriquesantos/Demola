import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./css/calendario.css";
import "./css/toolbar.css";
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import Zoom from "react-medium-image-zoom";
import {
IonPage,
IonHeader,
IonToolbar,IonCard,
IonTitle,IonCardTitle,IonCardContent,
IonContent,IonCardHeader,
IonButton,IonCardSubtitle,
IonButtons,
IonMenuButton,
} from "@ionic/react";

import app from './firebaseConfig';
interface EventCardProps {
title: string;
date: Date;
img: string;
local: string;
horario: string;
}

const EventCard: React.FC<EventCardProps> = ({ title, date, img, local, horario }) => (
<IonCard>
  <IonCardHeader>
    <IonCardTitle >{title}</IonCardTitle>
    <IonCardSubtitle style={{ marginLeft: '-0px' }}>
      {date.toLocaleString("pt-PT", { day: "2-digit", month: "long", year: "numeric" })}
    </IonCardSubtitle>
  </IonCardHeader>
  <IonCardContent>
    <Zoom>
      <img src={img} alt="Event" style={{ maxWidth: '100%', height: 'auto' }} />
      <div style={{ marginTop: '10px' }}>
        <strong>Local: </strong>{local}
      </div>
      <div style={{ marginTop: '10px' }}>
        <strong>Horário: </strong>{horario}
      </div>
      <div style={{ marginTop: '10px' }}>
      <strong>Quero participar:</strong> <input type="checkbox" style={{ width: '15px', height: '15px' }} />
      </div>
    </Zoom>
  </IonCardContent>
</IonCard>


  );
  const Calendario: React.FC = () => {
  const [date, setDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [events, setEvents] = useState<Array<{ date: Date; title: string; img: string; local:string; horario:string }>
      >([]);

      const fetchEventos = async () => {
      try {
      const db = getFirestore(app);
      const eventosCollection = collection(db, 'Eventos');
      const eventosSnapshot = await getDocs(eventosCollection);

      const eventosData = eventosSnapshot.docs.map(doc => {
      const dateArray = doc.data().Data.split(",");
      const eventDate = new Date(Number(dateArray[0]), Number(dateArray[1]) - 1, Number(dateArray[2]));

      return {
      date: eventDate,
      title: doc.data().Nome || "",
      img: doc.data().Imagem || "",
      local: doc.data().Local || "",
      horario: doc.data().Horario || "",
      };
      });

      console.log('Eventos do Firestore:', eventosData);
      setEvents(eventosData);
      } catch (error) {
      console.error("Erro ao buscar eventos:", error);
      }
      };

      useEffect(() => {
      fetchEventos();
      }, []);

      const tileClassName = ({ date }: { date: Date }): string | null => {
      const formattedDate = date.toDateString();
      const eventForDay = events.find((event) => event.date.toDateString() === formattedDate);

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
              <IonTitle style={{ marginBottom: '20px' }} size="large">Eventos Locais</IonTitle>
            </IonToolbar>
          </IonHeader>

          <div>
            <Calendar className="custom-calendar" value={date} tileClassName={tileClassName}
              onClickDay={onCalendarClick} />

            {selectedDate && (
            <div className="main">
              {/* Substituí a seção pelo componente EventCard */}
              {events
              .filter(
              (event) =>
              event.date.toDateString() === selectedDate.toDateString()
              )
              .map((event, index) => (
              <EventCard key={index} title={event.title} date={event.date} img={event.img} local={event.local}
                horario={event.horario} />
              ))}
            </div>
            )}


          </div>
        </IonContent>
      </IonPage>
      );
      };

      export default Calendario;