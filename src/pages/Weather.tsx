import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonButtons,
  IonItem,
  IonGrid,
  IonCol,
  IonRow,
  IonListHeader,
  IonMenuButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonThumbnail,
  IonLabel,
} from "@ionic/react";
import "./css/weather.css";
import "./css/toolbar.css";
const Weather: React.FC = () => {
  const [weather, setWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any>(null);

  // Função para obter a URL do ícone do tempo com base no código fornecido pelo OpenWeatherMap
  const getWeatherIconUrl = (iconCode: string) => {
    return `https://openweathermap.org/img/wn/${iconCode}.png`;
  };

  // Função para traduzir descrições de condições meteorológicas
  const translateWeatherDescription = (description: string): string => {
    const translationMap: { [key: string]: string } = {
      clear: "Céu Limpo",
      clouds: "Nublado",
      drizzle: "Chuvisco",
      rain: "Chuva",
      thunderstorm: "Trovoada",
      snow: "Neve",
      mist: "Nevoeiro",
      smoke: "Fumo",
      haze: "Neblina",
      dust: "Poeira",
      fog: "Nevoeiro",
      sand: "Areia",
      ash: "Cinzas",
      squall: "Rajadas",
      tornado: "Tornado",
      "overcast clouds": "Nublado",
      "broken clouds": "Nublado",
    };
    return translationMap[description] || description;
  };

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        // Obter dados atuais
        const currentWeather = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          {
            params: {
              q: "Viana do Castelo",
              appid: "ae4359ce9df41d580707ef79da2296aa",
              units: "metric",
            },
          }
        );

        setWeather(currentWeather.data);

        // Obter previsão do tempo para os próximos 5 dias (40 itens é o máximo)
        const forecastData = await axios.get(
          "https://api.openweathermap.org/data/2.5/forecast",
          {
            params: {
              q: "Viana do Castelo",
              appid: "ae4359ce9df41d580707ef79da2296aa",
              units: "metric",
            },
          }
        );

        setForecast(forecastData.data);
      } catch (error) {
        console.error("Error fetching weather data:", error);
      }
    };

    fetchWeatherData();
  }, []);

  interface WeatherItem {
    dt: number;
    main: {
      temp_min: number;
      temp_max: number;
    };
    weather: {
      icon: string;
      description: string;
    }[];
  }

  interface DailyTemperatures {
    [key: string]: { min: number; max: number };
  }
  if (forecast && forecast.list) {
    const dailyTemperatures: DailyTemperatures = {};
    const dailyIcons: { [key: string]: string } = {}; // Mapa para armazenar os ícones diários

    forecast.list.forEach((item: WeatherItem) => {
      const dateKey = new Date(item.dt * 1000).toLocaleDateString("pt-PT", {
        weekday: "short",
      });

      if (!dailyTemperatures[dateKey]) {
        dailyTemperatures[dateKey] = {
          min: item.main.temp_min,
          max: item.main.temp_max,
        };
        dailyIcons[dateKey] = item.weather[0].icon;
      } else {
        dailyTemperatures[dateKey].min = Math.min(
          dailyTemperatures[dateKey].min,
          item.main.temp_min
        );
        dailyTemperatures[dateKey].max = Math.max(
          dailyTemperatures[dateKey].max,
          item.main.temp_max
        );
        // Verificar qual ícone ocorre mais vezes e armazenar esse ícone
        const currentIconCount = dailyIcons[dateKey];
        const newIconCount = item.weather[0].icon;
        dailyIcons[dateKey] =
          currentIconCount === newIconCount ? currentIconCount : newIconCount;
      }
    });
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonMenuButton color="light" />
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent fullscreen className="ion-padding weather">
          <IonCard
            className="black-transparent-bg"
            style={{ margin: "0", width: "100%", marginTop: "20px" }}
          >
            <IonCardHeader>
              <IonCardTitle color="light">Previsão Meteorológica</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              {weather && (
                <IonList className="bg-transparent" lines="none">
                  <IonItem color="none">
                    <IonLabel color="light">Temperatura:</IonLabel>
                    <IonGrid className="ion-text-end">
                      <IonRow>
                        <IonCol>
                          <IonLabel color="light">
                            {Math.round(weather.main.temp)}°C
                          </IonLabel>
                        </IonCol>
                      </IonRow>
                    </IonGrid>
                  </IonItem>

                  <IonItem color="none">
                    <IonLabel color="light">Humidade:</IonLabel>
                    <IonGrid className="ion-text-end">
                      <IonRow>
                        <IonCol>
                          <IonLabel color="light">
                            {weather.main.humidity}%
                          </IonLabel>
                        </IonCol>
                      </IonRow>
                    </IonGrid>
                  </IonItem>
                  <IonItem color="none">
                    <IonLabel color="light">Condição:</IonLabel>
                    <IonGrid className="ion-text-end">
                      <IonRow>
                        <IonCol>
                          <IonLabel color="light">
                            {translateWeatherDescription(
                              weather.weather[0].description
                            )}
                          </IonLabel>
                        </IonCol>
                      </IonRow>
                    </IonGrid>
                  </IonItem>
                </IonList>
              )}
            </IonCardContent>
          </IonCard>

          <IonCard
            className="black-transparent-bg"
            style={{ margin: "0", width: "100%", marginTop: "20px" }}
          >
            <IonCardHeader>
              <IonCardTitle color="light">Próximos dias</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonList lines="none" className="bg-transparent">
                {dailyTemperatures &&
                  Object.keys(dailyTemperatures).map((dateKey, index) => {
                    const { min, max } = dailyTemperatures[dateKey];

                    return (
                      <IonItem
                        color="none"
                        key={dateKey}
                        style={{ margin: "0", padding: "0" }}
                      >
                        <IonLabel color="light">{dateKey}</IonLabel>
                        <IonLabel color="light" className="ion-text-right">
                          {Math.round(min)}°C - {Math.round(max)}°C
                        </IonLabel>
                        <IonThumbnail slot="start">
                          <img
                            alt="Weather Icon"
                            src={getWeatherIconUrl(dailyIcons[dateKey])}
                          />
                        </IonThumbnail>
                      </IonItem>
                    );
                  })}
              </IonList>
            </IonCardContent>
          </IonCard>
        </IonContent>
      </IonPage>
    );
  }

  return null; // Retorna null se não houver dados disponíveis ainda
};

export default Weather;
