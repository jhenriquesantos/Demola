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

const Index: React.FC = () => {
  const [showDetails, setShowDetails] = useState<number | null>(null);

  const toggleDetails = (cardIndex: number) => {
    setShowDetails((prevIndex) => (prevIndex === cardIndex ? null : cardIndex));
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Inicio Teste</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonCard color="primary">
          <IonCardHeader>
            <IonCardTitle>Infográficos</IonCardTitle>
            <IonCardSubtitle>Observatório Nacional</IonCardSubtitle>
          </IonCardHeader>

          <IonCardContent onClick={() => toggleDetails(1)}>
            {showDetails === 1 ? "Ver Menos" : "Ver Mais"}
            {showDetails === 1 && (
              <div className="ion-align-items-center">
                <img
                  src={"assets/info_2.png"}
                  className="member-photo"
                  alt="Imagem"
                />
                <img
                  src={"assets/info_1.png"}
                  className="member-photo"
                  alt="Imagem"
                />
              </div>
            )}
          </IonCardContent>
        </IonCard>

        <IonCard color="primary">
          <IonCardHeader>
            <IonCardTitle>Energias renováveis e sustentáveis</IonCardTitle>
            <IonCardSubtitle>
              Inovações para um Mundo Mais Limpo e Verde
            </IonCardSubtitle>
          </IonCardHeader>

          <IonCardContent onClick={() => toggleDetails(2)}>
            {showDetails === 2 ? "Ver Menos" : "Ver Mais"}
            {showDetails === 2 && (
              <div className="ion-align-items-center">
                <img
                  src={"assets/eolica.JPG"}
                  className="member-photo"
                  alt="Imagem"
                />
                <p>
                  A primeira unidade Windfloat Atlantic – que tem a maior
                  turbina eólica offshore do mundo numa plataforma flutuante –
                  já é visível ao largo da costa de Viana do Castelo. O parque
                  eólico flutuante que vai ser instalado a 20 km da costa de
                  Viana do Castelo contará com três aerogeradores, cada um com
                  uma potência de 8,4 megawatts e as plataformas serão dispostas
                  em linha, todas à mesma latitude e afastadas entre si cerca de
                  600m.
                </p>
              </div>
            )}
          </IonCardContent>
        </IonCard>
        <IonCard color="primary">
          <IonCardHeader>
            <IonCardTitle>Estaleiros</IonCardTitle>
            <IonCardSubtitle>Da fundação à possivel extinção</IonCardSubtitle>
          </IonCardHeader>

          <IonCardContent onClick={() => toggleDetails(3)}>
            {showDetails === 3 ? "Ver Menos" : "Ver Mais"}
            {showDetails === 3 && (
              <div className="ion-align-items-center">
                <img
                  src={"assets/estaleiros.jpg"}
                  className="member-photo"
                  alt="Imagem"
                />
                <p>
                  Com 69 anos de existência, os ENVC construiram 220 navios
                  militares,transporte de passageiros de mercadorias para todo o
                  mundo{" "}
                </p>
              </div>
            )}
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Index;
