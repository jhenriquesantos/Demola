import React, { useState } from 'react';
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
} from '@ionic/react';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

const Servicos: React.FC = () => {
  const [showDetails, setShowDetails] = useState<number | null>(null);
  const parkingData = [
    { name: 'Campo da Agonia', spaces: 150, occupied: 20 },
    { name: 'Estação Shopping', spaces: 70, occupied: 70 },
    { name: 'Avenida', spaces: 80, occupied: 5 },
    { name: 'Gil Eannes', spaces: 160, occupied: 30 },
    { name: '1º de Maio', spaces: 45, occupied: 15 },
    { name: 'Antigo Mercado', spaces: 75, occupied: 15 },
    { name: 'Afonso III', spaces: 95, occupied: 15 },
  ];

  const toggleDetails = (cardIndex: number) => {
    setShowDetails((prevIndex) => (prevIndex === cardIndex ? null : cardIndex));
  };

  const getStatus = (park: { spaces: number; occupied: number }) =>
    park.spaces - park.occupied > 0 ? 'Livre' : 'Ocupado';

  const getStatusColor = (status: string) => (status === 'Livre' ? 'green' : 'red');

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Serviços</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonCard >
          <IonCardHeader>
            <IonCardTitle>Parque de Estacionamento</IonCardTitle>
            <IonCardSubtitle>Viana do Castelo</IonCardSubtitle>
          </IonCardHeader>

          <IonCardContent onClick={() => toggleDetails(1)}>
            {showDetails === 1 ? 'Ver Menos' : 'Ver Mais'}
            {showDetails === 1 && (
              <div className="ion-align-items-center">
                <IonCard key={0} >
                  <IonCardHeader>
                    <IonCardTitle>Localização</IonCardTitle>
                  </IonCardHeader>
                  <IonCardContent>
                  <Zoom>
                    <img
                      src={'assets/localizacao.jpeg'}
                      className="member-photo"
                      alt="Imagem"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </Zoom>
                  <IonCardHeader>
                    <IonCardTitle>Tarifas</IonCardTitle>
                  </IonCardHeader>
                  <Zoom>
                    <img
                      src={'assets/tarifas.jpg'}
                      className="member-photo"
                      alt="Imagem"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </Zoom>
                  </IonCardContent>
                </IonCard>

                {parkingData.map((park, index) => (
                  <IonCard key={index + 1} >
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
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          backgroundColor: getStatusColor(getStatus(park)),
                          marginLeft: 'auto',
                          marginTop: '10px',
                        }}
                      ></div>
                    </IonCardContent>
                  </IonCard>
                ))}

             
              </div>
            )}
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Servicos;
