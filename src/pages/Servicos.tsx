import React, { useEffect, useState } from "react";
import "./css/servicos.css";
import "./css/toolbar.css";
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
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonIcon,
} from "@ionic/react";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import { car, medical } from "ionicons/icons";
import { motion } from "framer-motion";

const Servicos: React.FC = () => {
  const [activeSegment, setActiveSegment] = useState("parking"); // Initialize the active segment

  console.log(activeSegment);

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

  return (
    <IonPage>
                 <IonHeader>
                  <IonToolbar>
                    <IonButtons  slot="start">
                      <IonMenuButton color="dark" />
                    </IonButtons>

                  </IonToolbar>
                </IonHeader>

      <IonSegment
        value={activeSegment}
        onIonChange={(e) => {
          const x = e.detail.value?.toString() || "parking";
          setActiveSegment(x);
        }}
      >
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
      </IonContent>
    </IonPage>
  );
};

export default Servicos;
