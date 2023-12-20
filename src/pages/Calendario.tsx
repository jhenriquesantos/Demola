import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './css/calendario.css';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonButtons,
  IonMenuButton,
} from '@ionic/react';

const Calendario: React.FC = () => {
  const [date, setDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [events, setEvents] = useState([
    { date: new Date(2023, 10, 30), title: 'Reunião Comunitária' },
    { date: new Date(2023, 10, 25), title: 'Projeto de Limpeza Voluntária' },
    { date: new Date(2023, 11, 4), title: 'Evento Cultural na Praça' },
  ]);

  const tileClassName = ({ date, view }: { date: Date; view: string }): string | null => {
    const formattedDate = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
    const eventForDay = events.find((event) => {
      const eventDate = `${event.date.getFullYear()}-${(event.date.getMonth() + 1).toString().padStart(2, '0')}-${event.date.getDate().toString().padStart(2, '0')}`;
      return eventDate === formattedDate;
    });

    if (eventForDay) {
      return 'event-marker';
    }

    return '';
  };

  const onChange = (newDate: Date) => {
    setDate(newDate);
  };

  const onCalendarClick = (value: Date) => {
    setSelectedDate(value);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Eventos Locais</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="ion-padding">
          <h1 className="ion-margin">Calendário de Eventos Locais</h1>

          <Calendar
            className="custom-calendar"
            value={date}
            tileClassName={tileClassName}
            onClickDay={onCalendarClick}
          />

          {selectedDate && (
            <h2 className="ion-margin-top">Eventos em {selectedDate.toDateString()}</h2>
          )}

          {events
            .filter((event) => event.date.toDateString() === (selectedDate?.toDateString() || date.toDateString()))
            .map((event, index) => (
              <div key={index} className="event-item">
                <strong>{event.title}</strong>
              </div>
            ))}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Calendario;
