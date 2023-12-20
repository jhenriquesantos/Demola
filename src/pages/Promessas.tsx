import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonButtons,
  IonMenuButton,
  IonIcon,
  IonToolbar,
  IonTitle,
  IonHeader,
  IonCard,
  IonCardContent,
} from '@ionic/react';
import { checkmark, close, ellipsisHorizontal } from 'ionicons/icons';

const Promessas: React.FC = () => {
  const [promises, setPromises] = useState([
    { id: 1, data: 'até 18/12/2023', estado: 'Concluida', text: 'Construção de Novas Escolas', descricao: 'Compromisso de construir uma escola primária em uma determinada área onde a demanda por vagas escolares é alta.', completed: true },
    { id: 2, data: 'até 8/02/2024', estado: 'Por resolver', text: 'Bolsas de Estudo e Apoio aos Estudantes', descricao: 'Promessa de criar programas de bolsas de estudo para estudantes de baixa renda e fornecer suporte financeiro adicional para materiais escolares e uniformes.', completed: false },
    { id: 3, data: 'até 8/12/2023', estado: 'Em execução', text: 'Acesso à Educação Especial', descricao: 'Promessa de investir em recursos e estrutura para garantir que alunos com necessidades especiais tenham acesso adequado à educação inclusiva.', completed: false },
    { id: 4, data: 'até 18/11/2023', estado: 'Concluida', text: 'Transporte Escolar Eficiente', descricao: 'Compromisso de otimizar o sistema de transporte escolar, garantindo que os alunos tenham meios eficientes e seguros para chegar às escolas.', completed: true },
    // Adicione mais promessas conforme necessário
  ]);

  const [selectedPromise, setSelectedPromise] = useState<number | null>(null);

  const handleToggleCompletion = (id: number) => {
    // Não faz nada se o botão for clicado
  };

  const handlePromiseClick = (id: number) => {
    setSelectedPromise(id === selectedPromise ? null : id);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Lista de compromissos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonList>
          {promises.map((promise) => (
            <IonItem key={promise.id} onClick={() => handlePromiseClick(promise.id)}>
              <IonLabel>{promise.text}</IonLabel>
              {promise.completed ? (
                <IonButton disabled color="success">
                  <IonIcon icon={checkmark} />
                </IonButton>
              ) : promise.estado === 'Em execução' ? (
                <IonButton disabled color="warning">
                  <IonIcon icon={ellipsisHorizontal} />
                </IonButton>
              ) : (
                <IonButton disabled color="danger">
                  <IonIcon icon={close} />
                </IonButton>
              )}
            </IonItem>
          ))}
        </IonList>

        {selectedPromise !== null && (
          <IonCard>
            <IonCardContent>
              <IonLabel>{promises[selectedPromise - 1].descricao}</IonLabel>
              <p style={{ marginTop: '18px' }}>
                <strong>Estado:</strong> {promises[selectedPromise - 1].estado}
              </p>
              <p style={{ marginTop: '5px' }}>
                <strong>Limite:</strong> {promises[selectedPromise - 1].data}
              </p>
            </IonCardContent>
          </IonCard>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Promessas;
