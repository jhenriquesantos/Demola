import React, { useEffect, useState } from "react";
import {
IonButtons,
IonContent,
IonHeader,
IonMenuButton,
IonPage,IonCardContent,IonCard,IonCardHeader,IonCardSubtitle,IonCardTitle,IonItem,IonLabel,IonList,IonTitle,
IonToolbar,
IonGrid,
IonCol,
IonRow,
} from "@ionic/react";
import { IonSelect, IonSelectOption } from "@ionic/react";
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend,
RadialLinearScale,
ArcElement,
} from "chart.js";
import { Bar, PolarArea } from "react-chartjs-2";
import axios from "axios";
import { checkmarkCircleOutline, informationCircleOutline, alertCircleOutline, warningOutline, removeCircleOutline } from 'ionicons/icons';
ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
RadialLinearScale,
ArcElement,
Title,
Tooltip,
Legend
);

export const options = {
responsive: true,
plugins: {
legend: {
position: "bottom" as const,
},
title: {
display: true,
},
},
};

const categorias = [
{ id: 0, name: "Qualidade do ar" },
{ id: 1, name: "Tempo de espera das urgências" },
{ id: 2, name: "Taxa de emprego" },
];

const apiKey = "ae4359ce9df41d580707ef79da2296aa"; // Substitua pela sua chave de API

const citiesCoordinates = [
{ latitude: 41.6932, longitude: -8.8329 }, // Viana do Castelo
{ latitude: 41.15, longitude: -8.61024 }, //Porto
{ latitude: 38.7071, longitude: -9.13549 }, //Lisboa
{ latitude: 41.5518, longitude: -8.4229 }, //Braga
{ latitude: 37.13694, longitude: -8.53389 }, //Algarve
];

const Comparar: React.FC = () => {
const [selectedCat, setSelectedCat] = useState(categorias[0].id);
const [airPollutionData, setAirPollutionData] = useState<number[]>([]);
  const [vianaDoCasteloAqi, setVianaDoCasteloAqi] = useState<number | null>(null);
    const [Vianaco, setVianaco] = useState<number | null>(null);
      const [VianaNo, setVianaNo] = useState<number | null>(null);
        const [VianaNO2, setVianaNO2] = useState<number | null>(null);
          const [VianaSO2, setVianaSO2] = useState<number | null>(null);
            const [VianaO3, setVianaO3] = useState<number | null>(null);
              const [VianaNh3, setVianaNh3] = useState<number | null>(null);
                const getAirPollutionData = async (latitude: number, longitude: number, cityName: string) => {
                try {
                const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/air_pollution?lat=${latitude}&lon=${longitude}&appid=${apiKey}`
                );

                // Extraindo os dados de qualidade do ar da resposta da API
                const airQualityIndex = response.data.list[0].main.aqi;
                const Vianaco = response.data.list[0].components.co;
                const VianaNo = response.data.list[0].components.no;
                const VianaNO2 = response.data.list[0].components.no2;
                const VianaSO2= response.data.list[0].components.so2;
                const VianaO3= response.data.list[0].components.o3;
                const VianaNh3= response.data.list[0].components.nh3;
                // Adicionando o AQI à lista geral de dados
                setAirPollutionData((prevData) => [...prevData, airQualityIndex]);

                // Armazenando o AQI específico de Viana do Castelo
                if (cityName === "Viana do Castelo") {
                setVianaDoCasteloAqi(airQualityIndex);
                setVianaco(Vianaco);
                setVianaNo(VianaNo);
                setVianaNO2(VianaNO2);
                setVianaSO2(VianaSO2);
                setVianaO3(VianaO3);
                setVianaNh3(VianaNh3);
                }
                } catch (error) {
                console.error('Erro ao obter dados de poluição do ar:', error);
                }
                };

                useEffect(() => {
                // Chamar a função para cada cidade ao montar o componente
                citiesCoordinates.forEach((coordinates, index) => {
                const cityName = labels[index];
                getAirPollutionData(coordinates.latitude, coordinates.longitude, cityName);
                });
                }, []);

                const labels = ["Viana do Castelo", "Porto", "Lisboa", "Braga", "Algarve"];

                const getAqiDescription = (aqi: number): string => {
                  if (aqi === 1) {
                    return "Bom";
                  } else if (aqi === 2) {
                    return "Regular";
                  } else if (aqi === 3) {
                    return "Moderado";
                  } else if (aqi === 4) {
                    return "Mau";
                  } else if (aqi === 5) {
                    return "Muito mau";
                  } else {
                    return "";
                  }
                };
                // Certifique-se de que airPollutionData tem exatamente 5 valores
                const data = {
                labels,
                datasets: [
                {
                label: categorias[selectedCat].name,
                data: airPollutionData.slice(0, 5), // Ajustado para obter apenas os primeiros 5 valores
                backgroundColor: [
                "rgba(255, 99, 132, 0.5)",
                "rgba(54, 162, 235, 0.5)",
                "rgba(75, 192, 192, 0.5)",
                "rgba(153, 102, 255, 0.5)",
                "rgba(255, 159, 64, 0.5)",
                ],
                },
                ],
                };
                return(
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
                        <IonTitle style={{marginLeft:'-12px' }} size="large"><strong>Estastísticas</strong></IonTitle>
                      </IonToolbar>
                    </IonHeader>
                    <IonGrid>
                      <IonRow style={{ marginTop: '20px' }}>
                        <IonSelect label={"Categoria"} labelPlacement="floating" fill="outline" value={selectedCat}
                          onIonChange={(e)=> setSelectedCat(e.detail.value)}
                          >
                          {categorias.map((cat) => (
                          <IonSelectOption key={cat.id} value={cat.id}>
                            {cat.name}
                          </IonSelectOption>
                          ))}
                        </IonSelect>
                      </IonRow>
                    </IonGrid>
                    <PolarArea options={options} data={data}></PolarArea>
                    <IonRow>
                      <IonCol size="12">

                        <IonCard style={{ margin: '0', width: '100%', marginTop: '20px' }}>
                          <IonCardHeader>
                            <IonCardTitle>Viana do Castelo</IonCardTitle>
                          </IonCardHeader>
                          <IonCardContent>

                            <IonList lines='none'>
                              <IonItem>
                              <IonLabel style={{ whiteSpace: 'normal' }}>Qualidade do ar</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                    <IonLabel>{vianaDoCasteloAqi !== null ? getAqiDescription(vianaDoCasteloAqi) : ""}</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>

                              <IonItem>
                              <IonLabel style={{ whiteSpace: 'normal' }}>Concentração de CO, μg/m3</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>{Vianaco}</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>
                              <IonItem>
                              <IonLabel style={{ whiteSpace: 'normal' }}>Concentração de NO (monóxido de nitrogênio), μg/m3</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>{VianaNo}</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>
                              <IonItem>
                              <IonLabel style={{ whiteSpace: 'normal' }}>Concentração de NO2 (dióxido de nitrogênio), μg/m3</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>{VianaNO2}</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>
                              <IonItem>
                              <IonLabel style={{ whiteSpace: 'normal' }}>Concentração de O3 (Ozônio), μg/m3</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>{VianaO3}</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>
                              <IonItem>
                              <IonLabel style={{ whiteSpace: 'normal' }}>Concentração de SO2 (dióxido de enxofre), μg/m3</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>{VianaSO2}</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>
                              <IonItem>
                                <IonLabel style={{ whiteSpace: 'normal' }}>Concentração de NH3 (Amônia), μg/m3</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol style={{ width: '100%' }}>
                                      <IonLabel>{VianaNh3}</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>
                            </IonList>

                          </IonCardContent>
                        </IonCard>
                      </IonCol>
                    </IonRow>
                    <IonRow>
                      <IonCol size="12">

                        <IonCard style={{ margin: '0', width: '100%', marginTop: '20px' }}>
                          <IonCardHeader>
                            <IonCardTitle>Qualidade do ar</IonCardTitle>
                          </IonCardHeader>
                          <IonCardContent>

                            <IonList lines='none'>
                              <IonItem>
                                <IonLabel>Bom</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>1</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>

                              <IonItem>
                                <IonLabel>Regular</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>2</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>
                              <IonItem>
                                <IonLabel>Moderado</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>3</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>
                              <IonItem>
                                <IonLabel>Mau</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>4</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>
                              <IonItem>
                                <IonLabel>Muito mau</IonLabel>
                                <IonGrid className="ion-text-end">
                                  <IonRow>
                                    <IonCol>
                                      <IonLabel>5</IonLabel>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonItem>
                            </IonList>

                          </IonCardContent>
                        </IonCard>
                      </IonCol>
                    </IonRow>
                  </IonContent>
                </IonPage>
                );
                };

                export default Comparar;