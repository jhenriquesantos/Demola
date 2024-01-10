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
    { id: 1, data: 'até 18/12/2023', estado: 'Concluida', text: 'Educação de Qualidade', descricao: 'Aumentar em 25% as vagas nas creches de todo o concelho, para garantir o acesso à educação pré-escolar e apoiar as famílias com filhos pequenos.', completed: true },
    { id: 2, data: 'até 8/02/2024', estado: 'Por resolver', text: 'Habitação Acessível e Urbana', descricao: 'Lançar um programa de habitação a custos controlados para a classe média e jovens, para facilitar o acesso à habitação própria e promover a reabilitação urbana.', completed: false },
    { id: 3, data: 'até 8/12/2023', estado: 'Em execução', text: 'Desenvolvimento Territorial Equitativo', descricao: 'Reforçar as condições de vida nas freguesias do concelho, para fixar a população em todo o território e não apenas nas zonas urbanas, através de investimentos em infraestruturas, equipamentos e serviços públicos.', completed: false },
    { id: 4, data: 'até 18/11/2023', estado: 'Concluida', text: 'Visão Estratégica para o Desenvolvimento', descricao: 'Apostar no desporto, lazer, ambiente, sustentabilidade, cultura, património, inovação, digitalização, coesão social, territorial, educação e juventude, como áreas estratégicas para o desenvolvimento do concelho e a qualidade de vida dos cidadãos.', completed: true },
    { id: 5, data: 'até 05/11/2023', estado: 'Concluida', text: 'Continuidade Responsável', descricao: 'Continuar o trabalho iniciado pelo atual presidente da câmara, José Maria Costa, que não pode concorrer novamente por ter atingido o limite de três mandatos consecutivos. da me titulos para cada um destes pontos', completed: true },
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
