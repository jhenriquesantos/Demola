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
  IonIcon,
} from "@ionic/react";
import "./css/inqueritos.css";
import questions from "../assets/undraw_questions_re_1fy7.svg";
import {
  airplane,
  business,
  businessOutline,
  clipboardOutline,
} from "ionicons/icons";

// Define seus inquéritos e suas perguntas aqui
const inqueritos = [
  {
    id: 1,
    nome: "Plano de Desenvolvimento Urbano",
    icon: businessOutline,
    perguntas: [
      "Qual é a sua prioridade para o desenvolvimento urbano da cidade nos próximos cinco anos?",
    ],
    respostas1: [
      "Expansão de áreas residenciais",
      "Preservação de espaços verdes",
      "Melhorias na infraestrutura",
    ],
    respostas2: [],
  },
  {
    id: 2,
    nome: "Orçamento Participativo",
    icon: clipboardOutline,
    perguntas: [
      "Se você pudesse alocar uma parte do orçamento municipal, escolha a opção que melhor representa sua preferência?",
    ],
    respostas1: ["Educação", "Saúde", "Infraestrutura", "Cultura"],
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
          <IonToolbar>
            <IonButtons slot="start">
              <IonBackButton defaultHref="/Inqueritos" />
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent className="ion-padding">
          <IonHeader class="ion-no-border">
            <IonToolbar>
              <IonTitle
                style={{
                  marginLeft: "-12px",
                  marginBottom: "20px",
                  whiteSpace: "normal",
                  lineHeight: 1.4,
                  display: "block",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
                size="large"
              >
                <strong>{inqueritos[inqueritoSelecionado].nome}</strong>
              </IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonList>
            {inqueritos[inqueritoSelecionado].perguntas.map(
              (pergunta, perguntaIndex) => (
                <div key={perguntaIndex}>
                  <IonLabel
                    style={{
                      width: "50%",
                      whiteSpace: "normal",
                      lineHeight: 1.4,
                      fontSize: "20px",
                    }}
                  >
                    {pergunta}
                  </IonLabel>
                  <div style={{ marginTop: "1.5rem" }}>
                    <IonRadioGroup
                      style={{
                        width: "50%",
                        whiteSpace: "normal",
                      }}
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
                      {perguntaIndex === 1 &&
                        inqueritos[inqueritoSelecionado].respostas2.length >
                          0 &&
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
                  </div>
                </div>
              )
            )}
          </IonList>
          <IonButton
            className="buttone"
            style={{ marginTop: "20px" }}
            onClick={handleSubmit}
          >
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
            <IonTitle style={{ marginLeft: "-12px" }} size="large">
              <strong>Lista de inquéritos</strong>
            </IonTitle>
          </IonToolbar>
          <div className="ion-padding">
            <img src={questions} className="image" />
            <p className="title">
              Inquéritos concebidos para possibilitar que o cidadão expresse a
              sua opinião sobre algum aspeto do município.
            </p>
          </div>
        </IonHeader>

        <IonList className="lista" style={{ marginTop: "20px" }}>
          {inqueritos.map((inquerito, index) => (
            <IonItem key={index}>
              <IonLabel
                style={{
                  fontSize: 20,
                  marginBottom: "20px",
                  whiteSpace: "normal",
                  lineHeight: 1.4,
                  display: "block",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
                onClick={() => selecionarInquerito(index)}
              >
                {inquerito.nome}
              </IonLabel>
              <IonIcon
                aria-hidden="true"
                style={{ padding: "20px", marginRight: "-1rem" }}
                icon={inquerito.icon}
                slot="end"
              ></IonIcon>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Inqueritos;
