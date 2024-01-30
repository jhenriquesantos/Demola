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
import "./css/inqueritos.css";
import questions from "../assets/undraw_questions_re_1fy7.svg";

// Define seus inquéritos e suas perguntas aqui
const inqueritos = [
  {
    id: 1,
    nome: "Ginásio ao Ar Livre",
    perguntas: [
      "Utilizaria um ginásio ao ar livre caso existisse um perto de si?",
      "Que tipo de exercício prefere?",
    ],
    respostas1: ["Sim", "Não"],
    respostas2: ["Cardio", "Força"],
  },
  {
    id: 2,
    nome: "Rastreios Gratuitos",
    perguntas: [
      "Participaria de rastreios gratuitos?",
      "Em que tipo de rastreio estaria interessado?",
    ],
    respostas1: ["Sim", "Não"],
    respostas2: ["Rastreio visual", "Rastreio auditivo"],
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
        <IonHeader class="ion-no-border">
          <IonToolbar color="primary">
            <IonButtons slot="start">
              <IonBackButton defaultHref="/" />
            </IonButtons>
            <IonTitle>{inqueritos[inqueritoSelecionado].nome}</IonTitle>
          </IonToolbar>
        </IonHeader >
        <IonContent className="ion-padding">
          <IonList>
            {inqueritos[inqueritoSelecionado].perguntas.map(
              (pergunta, perguntaIndex) => (
                <IonItem key={perguntaIndex}>
                  <IonLabel
                    style={{
                      width: "50%",
                      whiteSpace: "normal",
                      lineHeight: 1.4,
                    }}
                  >
                    {pergunta}
                  </IonLabel>
                  <IonRadioGroup
                    style={{ width: "50%", whiteSpace: "normal" }}
                    value={respostas[perguntaIndex]}
                    onIonChange={(e) =>
                      handleRespostaChange(perguntaIndex, e.detail.value)
                    }
                  >
                    {perguntaIndex == 0 &&
                      inqueritos[inqueritoSelecionado].respostas1.map(
                        (resposta, respostaID) => (
                          <IonItem key={respostaID}>
                            <IonLabel style={{ whiteSpace: "normal" }}>
                              {resposta}
                            </IonLabel>
                            <IonRadio slot="start" value={resposta} />
                          </IonItem>
                        )
                      )}
                    {perguntaIndex == 1 &&
                      inqueritos[inqueritoSelecionado].respostas2.map(
                        (resposta, respostaID) => (
                          <IonItem key={respostaID}>
                            <IonLabel style={{ whiteSpace: "normal" }}>
                              {resposta}
                            </IonLabel>
                            <IonRadio slot="start" value={resposta} />
                          </IonItem>
                        )
                      )}
                  </IonRadioGroup>
                </IonItem>
              )
            )}
          </IonList>
          <IonButton className="buttone" onClick={handleSubmit}>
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
      <div className="ion-padding">
        <img src={questions} className="image" />
        <p className="title">
          Inquéritos concebidos para possibilitar que o cidadão expresse a sua
          opinião sobre algum aspeto do município.
        </p>
      </div>
      <IonContent>
        <IonList className="lista">
          {inqueritos.map((inquerito, index) => (
            <IonItem key={index}>
              <IonLabel
                style={{
                  fontSize: 19,
                }}
              >
                {inquerito.nome}
              </IonLabel>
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
