import React, { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonButtons,
  IonBackButton,
  IonMenuButton,
  IonAlert,
  IonRadioGroup,
  IonRadio,
} from "@ionic/react";

// Define seus inquéritos e suas perguntas aqui
const inqueritos = [
  {
    id: 1,
    nome: "Inquérito 1",
    perguntas: ["Qual é a sua cor favorita?", "Qual é o seu animal favorito?"],
  },
  {
    id: 2,
    nome: "Inquérito 2",
    perguntas: [
      "Qual é o seu filme favorito?",
      "Onde você prefere passar as férias?",
    ],
  },
];

const Inqueritos: React.FC = () => {
  const [inqueritoSelecionado, setInqueritoSelecionado] = useState<
    number | null
  >(null);
  const [respostas, setRespostas] = useState<string[]>([]);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);

  const handleRespostaChange = (perguntaIndex: number, resposta: string) => {
    const novasRespostas = [...respostas];
    novasRespostas[perguntaIndex] = resposta;
    setRespostas(novasRespostas);
  };

  const handleSubmit = () => {
    // Lógica para processar as respostas do inquérito
    console.log("Respostas do inquérito:", respostas);

    // Exibir o alerta de envio bem-sucedido
    setMostrarAlerta(true);
  };

  const handleAlertaFechar = () => {
    // Redirecionar ou realizar outras ações após fechar o alerta
    setMostrarAlerta(false);

    // Limpar as respostas e resetar o inquérito selecionado
    setRespostas([]);
    setInqueritoSelecionado(null);
  };

  const selecionarInquerito = (inqueritoIndex: number) => {
    setInqueritoSelecionado(inqueritoIndex);
    setRespostas(
      new Array(inqueritos[inqueritoIndex].perguntas.length).fill("")
    );
  };

  if (inqueritoSelecionado !== null) {
    // Exibir perguntas do inquérito selecionado
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar color="primary">
            <IonButtons slot="start">
              <IonBackButton defaultHref="/" />
            </IonButtons>
            <IonTitle>{inqueritos[inqueritoSelecionado].nome}</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <IonList>
            {inqueritos[inqueritoSelecionado].perguntas.map(
              (pergunta, perguntaIndex) => (
                <IonItem key={perguntaIndex}>
                  <IonLabel>{pergunta}</IonLabel>
                  <IonRadioGroup
                    value={respostas[perguntaIndex]}
                    onIonChange={(e) =>
                      handleRespostaChange(perguntaIndex, e.detail.value)
                    }
                  >
                    <IonItem>
                      <IonLabel>Opção 1</IonLabel>
                      <IonRadio slot="start" value="Opção 1" />
                    </IonItem>
                    <IonItem>
                      <IonLabel>Opção 2</IonLabel>
                      <IonRadio slot="start" value="Opção 2" />
                    </IonItem>
                    {/* Adicione mais opções conforme necessário */}
                  </IonRadioGroup>
                </IonItem>
              )
            )}
          </IonList>
          <IonButton expand="full" onClick={handleSubmit}>
            Enviar Respostas
          </IonButton>
          {/* Alerta de envio bem-sucedido */}
          <IonAlert
            isOpen={mostrarAlerta}
            onDidDismiss={handleAlertaFechar}
            header={"Sucesso!"}
            message={"As respostas foram enviadas com sucesso."}
            buttons={["OK"]}
          />
        </IonContent>
      </IonPage>
    );
  }

  // Exibir lista de inquéritos
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Lista de inquéritos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonList>
          {inqueritos.map((inquerito, index) => (
            <IonItem key={index}>
              <IonLabel>{inquerito.nome}</IonLabel>
              <IonButton onClick={() => selecionarInquerito(index)}>
                Responder
              </IonButton>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Inqueritos;
