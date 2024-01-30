import React, { useEffect, useState } from "react";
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
  IonCardTitle,
  IonCardHeader,
} from "@ionic/react";
import { color, motion } from "framer-motion";
import { checkmark, close, ellipsisHorizontal } from "ionicons/icons";
import speaker from "../assets/undraw_candidate_ubwv.svg";
import "./css/promessas.css";
import "./css/toolbar.css";

const Promessas: React.FC = () => {
  const [promises, setPromises] = useState([
    {
      id: 0,
      data: "até 18/12/2023",
      estado: "Concluida",
      text: "Educação de Qualidade",
      descricao:
        "Aumentar em 25% as vagas nas creches de todo o concelho, para garantir o acesso à educação pré-escolar e apoiar as famílias com filhos pequenos.",
      completed: true,
      color: "",
    },
    {
      id: 1,
      data: "até 8/02/2024",
      estado: "Por resolver",
      text: "Habitação Acessível e Urbana",
      descricao:
        "Lançar um programa de habitação a custos controlados para a classe média e jovens, para facilitar o acesso à habitação própria e promover a reabilitação urbana.",
      completed: false,
      color: "",
    },
    {
      id: 2,
      data: "até 8/12/2023",
      estado: "Em execução",
      text: "Desenvolvimento Territorial Equitativo",
      descricao:
        "Reforçar as condições de vida nas freguesias do concelho, para fixar a população em todo o território e não apenas nas zonas urbanas, através de investimentos em infraestruturas, equipamentos e serviços públicos.",
      completed: false,
      color: "",
    },
    {
      id: 3,
      data: "até 18/11/2023",
      estado: "Concluida",
      text: "Visão Estratégica para o Desenvolvimento",
      descricao:
        "Apostar no desporto, lazer, ambiente, sustentabilidade, cultura, património, inovação, digitalização, coesão social, territorial, educação e juventude, como áreas estratégicas para o desenvolvimento do concelho e a qualidade de vida dos cidadãos.",
      completed: true,
      color: "",
    },
    {
      id: 4,
      data: "até 05/11/2023",
      estado: "Concluida",
      text: "Continuidade Responsável",
      descricao:
        "Continuar o trabalho iniciado pelo atual presidente da câmara, José Maria Costa, que não pode concorrer novamente por ter atingido o limite de três mandatos consecutivos. da me titulos para cada um destes pontos",
      completed: true,
      color: "",
    },
    // Adicione mais promessas conforme necessário
  ]);

  const [selectedPromise, setSelectedPromise] = useState<number | null>(null);

  const handleToggleCompletion = (id: number) => {
    // Não faz nada se o botão for clicado
  };

  const handlePromiseClick = (id: number) => {
    setSelectedPromise(id === selectedPromise ? null : id);
  };

  useEffect(() => {
    console.log(promises);
  }, [selectedPromise]);

  return (
  
      <IonPage >
    <IonHeader class="ion-no-border">
     <IonToolbar>
       <IonButtons  slot="start">
         <IonMenuButton color="dark" />
       </IonButtons>

     </IonToolbar>
   </IonHeader>
  
   <IonContent fullscreen className="ion-padding">
   <IonHeader class="ion-no-border" >
       <IonToolbar>
         <IonTitle style={{ marginBottom: '10px' }}  size="large">Compromissos</IonTitle>
       </IonToolbar>
       <div className="ion-padding">
          <img src={speaker} className="image" />
          <p className="title">
            Compromissos feitos pelo candidato no início do mandato
          </p>
        </div>
   </IonHeader>

        <IonList style={{ marginTop: '20px' }}>
          {promises
            .slice(0, selectedPromise !== null ? selectedPromise + 1 : 1) // Render items up to the selectedPromise index or 1 if no promise is selected
            .map((promise) => (
              <IonItem
                key={promise.id}
                onClick={() => handlePromiseClick(promise.id)}
              >
                <IonLabel>{promise.text}</IonLabel>
                {promise.completed
                  ? ((promise.color = "success"),
                    (
                      <IonButton disabled color={promise.color}>
                        <IonIcon icon={checkmark} />
                      </IonButton>
                    ))
                  : promise.estado === "Em execução"
                  ? ((promise.color = "warning"),
                    (
                      <IonButton disabled color={promise.color}>
                        <IonIcon icon={ellipsisHorizontal} />
                      </IonButton>
                    ))
                  : ((promise.color = "danger"),
                    (
                      <IonButton disabled color={promise.color}>
                        <IonIcon icon={close} />
                      </IonButton>
                    ))}
              </IonItem>
            ))}

          {selectedPromise !== null && (
            <motion.div
              className="motion"
              initial={{ scale: 0.3 }}
              animate={{
                scale: 1,
                rotate: 0,
              }}
            >
              <IonCard color={promises[selectedPromise].color} className="card">
                <IonCardContent>
                  <IonLabel>{promises[selectedPromise].descricao}</IonLabel>

                  <p style={{ marginTop: "18px" }}>
                    <strong>Estado:</strong> {promises[selectedPromise].estado}
                  </p>
                  <p style={{ marginTop: "5px" }}>
                    <strong>Limite:</strong> {promises[selectedPromise].data}
                  </p>
                </IonCardContent>
              </IonCard>
            </motion.div>
          )}

          {promises
            .slice(selectedPromise !== null ? selectedPromise + 1 : 1) // Start rendering items after the selectedPromise index or 1 if no promise is selected
            .map((promise) => (
              <IonItem
                key={promise.id}
                onClick={() => handlePromiseClick(promise.id)}
              >
                <IonLabel>{promise.text}</IonLabel>
                {promise.completed ? (
                  <IonButton disabled color="success">
                    <IonIcon icon={checkmark} />
                  </IonButton>
                ) : promise.estado === "Em execução" ? (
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
      </IonContent>
    </IonPage>
  );
};

export default Promessas;
