import React, { useState } from "react";
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
} from "@ionic/react";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

const Servicos: React.FC = () => {
  const [showDetails, setShowDetails] = useState<number | null>(null);
  const parkingData = [
    { name: "Campo da Agonia", spaces: 150, occupied: 20 },
    { name: "Estação Shopping", spaces: 70, occupied: 70 },
    { name: "Avenida", spaces: 80, occupied: 5 },
    { name: "Gil Eannes", spaces: 160, occupied: 30 },
    { name: "1º de Maio", spaces: 45, occupied: 15 },
    { name: "Antigo Mercado", spaces: 75, occupied: 15 },
    { name: "Afonso III", spaces: 95, occupied: 15 },
  ];

  const toggleDetails = (cardIndex: number) => {
    setShowDetails((prevIndex) => (prevIndex === cardIndex ? null : cardIndex));
  };

  const getStatus = (park: { spaces: number; occupied: number }) =>
    park.spaces - park.occupied > 0 ? "Livre" : "Ocupado";

  const getStatusColor = (status: string) =>
    status === "Livre" ? "green" : "red";

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Serviços</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Parque de Estacionamento</IonCardTitle>
            <IonCardSubtitle>Viana do Castelo</IonCardSubtitle>
          </IonCardHeader>

          <IonCardContent onClick={() => toggleDetails(1)}>
            {showDetails === 1 ? "Ver Menos" : "Ver Mais"}
            {showDetails === 1 && (
              <div className="ion-align-items-center">
                <IonCard key={0}>
                  <IonCardHeader>
                    <IonCardTitle>Localização</IonCardTitle>
                  </IonCardHeader>
                  <IonCardContent>
                    <Zoom>
                      <img
                        src={"assets/localizacao.jpeg"}
                        className="member-photo"
                        alt="Imagem"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </Zoom>

                    <IonCardTitle style={{ marginTop: "20px" }}>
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
                  </IonCardContent>
                </IonCard>

                {parkingData.map((park, index) => (
                  <IonCard key={index + 1}>
                    <IonCardHeader>
                      <IonCardTitle>{park.name}</IonCardTitle>
                      <IonCardSubtitle>{`Lugares: ${park.spaces}`}</IonCardSubtitle>
                    </IonCardHeader>

                    <IonCardContent>
                      {`Lugares Disponíveis: ${park.spaces - park.occupied}`}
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
            )}
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Hospital Santa Luzia</IonCardTitle>
            <IonCardSubtitle>Viana do Castelo</IonCardSubtitle>
          </IonCardHeader>

          <IonCardContent onClick={() => toggleDetails(2)}>
            {showDetails === 2 ? "Ver Menos" : "Ver Mais"}
            {showDetails === 2 && (
              <div className="ion-align-items-center">
                <h1 style={{ marginTop: "20px", marginBottom: "20px" }}>
                  Urgência Geral
                </h1>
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
            )}
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Servicos;
