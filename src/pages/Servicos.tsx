import React, { useEffect, useState } from "react";
import "./css/servicos.css";
import "./css/toolbar.css";
import axios from "axios";
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonList,
  IonItem,
  IonRow,
  IonCol,
  IonGrid,
  IonThumbnail,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonIcon,
} from "@ionic/react";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import { car, medical, sunny } from "ionicons/icons";
import { motion } from "framer-motion";
import sun from "../assets/sun.png";

const Servicos: React.FC = () => {
  const [activeSegment, setActiveSegment] = useState("weather"); // Initialize the active segment
  const [weather, setWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any>(null);

  const parkingData = [
    { name: "Campo da Agonia", spaces: 150, occupied: 20 },
    { name: "Estação Shopping", spaces: 70, occupied: 70 },
    { name: "Avenida", spaces: 80, occupied: 5 },
    { name: "Gil Eannes", spaces: 160, occupied: 30 },
    { name: "1º de Maio", spaces: 45, occupied: 15 },
    { name: "Antigo Mercado", spaces: 75, occupied: 15 },
    { name: "Afonso III", spaces: 95, occupied: 15 },
  ];

  const getStatus = (park: { spaces: number; occupied: number }) =>
    park.spaces - park.occupied > 0 ? "Livre" : "Ocupado";

  const getStatusColor = (status: string) =>
    status === "Livre" ? "green" : "red";

  //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  // Função para obter a URL do ícone do tempo com base no código fornecido pelo OpenWeatherMap
  const getWeatherIconUrl = (iconCode: string) => {
    return `https://openweathermap.org/img/wn/${iconCode}.png`;
  };

  // Função para traduzir descrições de condições meteorológicas
  const translateWeatherDescription = (description: string): string => {
    const translationMap: { [key: string]: string } = {
      clear: "Céu Limpo",
      "clear sky": "Céu Limpo",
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
      "scattered clouds": "Nuvens dispersas",
      "few clouds": "Poucas nuvens",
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

        setWeather(currentWeather.data);
        setForecast(forecastData.data);
      } catch (error) {
        console.error("Error fetching weather data:", error);
      }
    };

    fetchWeatherData();
  }, []);

  // Obter previsão do tempo para os próximos 5 dias (40 itens é o máximo)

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
        <IonHeader class="ion-no-border">
          <IonToolbar>
            <IonButtons slot="start">
              <IonMenuButton color="dark" />
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonSegment
          value={activeSegment}
          onIonChange={(e) => {
            const x = e.detail.value?.toString() || "weather";
            setActiveSegment(x);
          }}
          className="custom-segment"
        >
          <IonSegmentButton value="weather">
            <IonLabel>Meteorologia</IonLabel>
            <IonIcon icon={sunny}></IonIcon>
          </IonSegmentButton>
          <IonSegmentButton value="parking">
            <IonLabel>Estacionamento</IonLabel>
            <IonIcon icon={car}></IonIcon>
          </IonSegmentButton>
          <IonSegmentButton value="medic">
            <IonLabel>Urgências</IonLabel>
            <IonIcon icon={medical}></IonIcon>
          </IonSegmentButton>
        </IonSegment>

        <IonContent>
          {activeSegment === "parking" && (
            <motion.div
              className="motion"
              initial={{ y: -280, scale: 0.6 }}
              animate={{
                y: 0,
                scale: 1,
              }}
              transition={{
                type: "spring",
                stiffness: 760,
                damping: 40,
              }}
            >
              <IonCard className="maincard">
                <IonCardHeader>
                  <IonCardSubtitle style={{ marginLeft: "  -12px" }}>
                    Viana do Castelo
                  </IonCardSubtitle>
                </IonCardHeader>
                <IonCard className="subcard">
                  <IonCardTitle style={{ marginBottom: "  15px" }}>
                    Localização
                  </IonCardTitle>

                  <div className="ion-align-items-center">
                    <Zoom>
                      <img
                        src={"assets/localizacao.jpeg"}
                        className="member-photo"
                        alt="Imagem"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </Zoom>

                    <IonCardTitle
                      style={{ marginTop: "20px", marginBottom: "-0px" }}
                    >
                      Tarifas
                    </IonCardTitle>
                    <Zoom>
                      <img
                        src={"assets/tarifas.jpg"}
                        className="member-photo"
                        alt="Imagem"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </Zoom>

                    {parkingData.map((park, index) => (
                      <IonCard
                        key={index + 1}
                        style={{ marginRight: "2px", marginLeft: "2px" }}
                      >
                        <IonCardHeader>
                          <IonCardTitle>{park.name}</IonCardTitle>
                          <IonCardSubtitle>{`Lugares: ${park.spaces}`}</IonCardSubtitle>
                        </IonCardHeader>

                        <IonCardContent>
                          {`Lugares Disponíveis: ${
                            park.spaces - park.occupied
                          }`}
                          <br />
                          {`Status: ${getStatus(park)}`}
                          <div
                            style={{
                              width: "20px",
                              height: "20px",
                              borderRadius: "50%",
                              backgroundColor: getStatusColor(getStatus(park)),
                              marginLeft: "auto",
                              marginTop: "10px",
                            }}
                          ></div>
                        </IonCardContent>
                      </IonCard>
                    ))}
                  </div>
                </IonCard>
              </IonCard>
            </motion.div>
          )}

          {activeSegment === "medic" && (
            <motion.div
              className="motion"
              initial={{ scale: 0.6 }}
              animate={{
                scale: 1,
              }}
              transition={{
                type: "spring",
                stiffness: 760,
                damping: 40,
              }}
            >
              <IonCard className="maincard">
                <IonCardHeader>
                  <IonCardSubtitle style={{ marginLeft: "  -10px" }}>
                    Viana do Castelo
                  </IonCardSubtitle>

                  <IonCardTitle>Hospital Santa Luzia</IonCardTitle>
                </IonCardHeader>

                <IonCardContent>
                  <div className="ion-align-items-center">
                    <h1 style={{ marginBottom: "20px" }}>Urgência Geral</h1>
                    <Zoom>
                      <img
                        src={"assets/urgencia.png"}
                        className="member-photo"
                        alt="Imagem"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </Zoom>

                    <h1 style={{ marginTop: "20px", marginBottom: "20px" }}>
                      Urgência de Pediatria
                    </h1>
                    <Zoom>
                      <img
                        src={"assets/urgencia2.png"}
                        className="member-photo"
                        alt="Imagem"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </Zoom>

                    <p style={{ marginTop: "20px", marginBottom: "20px" }}>
                      Os tempos apresentados acima referem-se ao tempo médio de
                      espera para atendimento nas últimas duas horas e o número
                      apresentado ilustra o número de pessoas que se encontram
                      actualmente a aguardar atendimento, após triagem.
                    </p>
                  </div>
                </IonCardContent>
              </IonCard>
            </motion.div>
          )}

          {activeSegment === "weather" && (
            <motion.div
              initial={{ scale: 0.6 }}
              animate={{
                scale: 1,
              }}
              transition={{
                type: "spring",
                stiffness: 760,
                damping: 40,
              }}
            >
              <IonCard className="maincard">
                <IonGrid>
                  <IonRow>
                    <IonCol size="12">
                      {/* Primeiro card */}
                      <IonCard
                        style={{
                          margin: "0",
                          width: "100%",
                          marginTop: "0px",
                        }}
                      >
                        <IonRow>
                          <IonCol size="9">
                            <IonCardHeader>
                              <IonCardTitle>
                                Previsão Meteorológica
                              </IonCardTitle>
                            </IonCardHeader>
                          </IonCol>
                          <IonCol size="3">
                            <img src={sun} className="suncss" alt="Imagem" />
                          </IonCol>
                        </IonRow>

                        <IonCardContent>
                          {weather && (
                            <IonList lines="none" className="transparent-card">
                              <IonItem className="transparent-card">
                                <IonLabel>Temperatura:</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>
                                        {Math.round(weather.main.temp)}°C
                                      </IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>

                              <IonItem>
                                <IonLabel>Humidade:</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>
                                        {weather.main.humidity}%
                                      </IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>
                              <IonItem>
                                <IonLabel>Condição:</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>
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
                    </IonCol>
                  </IonRow>
                  <IonRow>
                    <IonCol size="12">
                      <IonCard
                        style={{
                          margin: "0",
                          width: "100%",
                          marginTop: "20px",
                        }}
                      >
                        <IonCardHeader>
                          <IonCardTitle>Próximos dias</IonCardTitle>
                        </IonCardHeader>
                        <IonCardContent>
                          <IonList lines="none" className="bg-transparent">
                            {dailyTemperatures &&
                              Object.keys(dailyTemperatures).map(
                                (dateKey, index) => {
                                  const { min, max } =
                                    dailyTemperatures[dateKey];

                                  return (
                                    <IonItem
                                      key={dateKey}
                                      style={{ margin: "0", padding: "0" }}
                                    >
                                      <IonLabel>{dateKey}</IonLabel>
                                      <IonLabel className="ion-text-right">
                                        {Math.round(min)}°C - {Math.round(max)}
                                        °C
                                      </IonLabel>
                                      <IonThumbnail slot="start">
                                        <img
                                          alt="Weather Icon"
                                          src={getWeatherIconUrl(
                                            dailyIcons[dateKey]
                                          )}
                                        />
                                      </IonThumbnail>
                                    </IonItem>
                                  );
                                }
                              )}
                          </IonList>
                        </IonCardContent>
                      </IonCard>
                    </IonCol>
                  </IonRow>
                </IonGrid>
              </IonCard>
            </motion.div>
          )}
        </IonContent>
      </IonPage>
    );
  } else {
    return null;
  }
};
export default Servicos;
