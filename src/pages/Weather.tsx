import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
} from '@ionic/react';

const Weather: React.FC = () => {
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const response = await axios.get(
          'https://api.openweathermap.org/data/2.5/weather',
          {
            params: {
              q: 'Viana do Castelo',
              appid: 'ae4359ce9df41d580707ef79da2296aa',
              units: 'metric',
            },
          }
        );
        setWeather(response.data);
      } catch (error) {
        console.error('Error fetching weather data:', error);
      }
    };

    fetchWeatherData();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Weather in Viana do Castelo</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        {weather && (
          <IonList>
            <IonItem>
              <IonLabel>Temperature:</IonLabel>
              {weather.main.temp}°C
            </IonItem>
            <IonItem>
              <IonLabel>Humidity:</IonLabel>
              {weather.main.humidity}%
            </IonItem>
            <IonItem>
              <IonLabel>Weather:</IonLabel>
              {weather.weather[0].description}
            </IonItem>
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Weather;
