import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./css/calendario.css";
import "./css/toolbar.css";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonButtons,
  IonMenuButton,
} from "@ionic/react";
import CalendarImg from "../assets/undraw_booking_re_gw4j.svg";
import Reuniao from "../assets/undraw_conversation_re_c26v.svg";
import Limpeza from "../assets/undraw_clean_up_re_504g.svg";
import Evento from "../assets/undraw_amusement_park_17oe.svg";

const Calendario: React.FC = () => {
  const [date, setDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [events, setEvents] = useState([
    {
      date: new Date(2023, 10, 30),
      title: "Reunião Comunitária",
      img: Reuniao,
    },
    {
      date: new Date(2023, 10, 25),
      title: "Projeto de Limpeza Voluntária",
      img: Limpeza,
    },
    {
      date: new Date(2023, 11, 4),
      title: "Evento Cultural na Praça",
      img: Evento,
    },
  ]);

  const tileClassName = ({
    date,
    view,
  }: {
    date: Date;
    view: string;
  }): string | null => {
    const formattedDate = `${date.getFullYear()}-${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;
    const eventForDay = events.find((event) => {
      const eventDate = `${event.date.getFullYear()}-${(
        event.date.getMonth() + 1
      )
        .toString()
        .padStart(2, "0")}-${event.date.getDate().toString().padStart(2, "0")}`;
      return eventDate === formattedDate;
    });

    if (eventForDay) {
      return "event-marker";
    }

    return "";
  };

  const onChange = (newDate: Date) => {
    setDate(newDate);
  };

  const onCalendarClick = (value: Date) => {
    setSelectedDate(value);
  };

  return (
    <IonPage >
    <IonHeader class="ion-no-border">
     <IonToolbar>
       <IonButtons  slot="start">
         <IonMenuButton color="dark" />
       </IonButtons>

     </IonToolbar>
   </IonHeader>

   <IonContent fullscreen className="ion-padding ">
   <IonHeader class="ion-no-border" >
       <IonToolbar>
         <IonTitle style={{ marginBottom: '20px' }}  size="large">Eventos Locais</IonTitle>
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
              <section className="summary">
                <h3>
                  {selectedDate.toLocaleString("pt-PT", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </h3>
                <p>
                  {events
                    .filter(
                      (event) =>
                        event.date.toDateString() ===
                        (selectedDate?.toDateString() || date.toDateString())
                    )
                    .map((event, index) => (
                      <div key={index} className="event-item">
                        <strong>{event.title}</strong>
                      </div>
                    ))}
                </p>
              </section>
              {/* Render the image outside of the section */}
              {events
                .filter(
                  (event) =>
                    event.date.toDateString() ===
                    (selectedDate?.toDateString() || date.toDateString())
                )
                .map((event, index) => (
                  <img
                    key={index}
                    src={event.img}
                    className="image"
                    alt="Event"
                  ></img>
                ))}
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Calendario;
