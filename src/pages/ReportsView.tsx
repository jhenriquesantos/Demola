import React, { useState } from "react";
import {
  IonContent,
  IonButtons,
  IonHeader,
  IonSearchbar,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonMenuButton,
  IonIcon,
  IonAlert,
  IonImg,
} from "@ionic/react";
import { thumbsUp, thumbsDown } from "ionicons/icons"; // Importa os ícones do Ionicons

interface Relatorio {
  id: string;
  titulo: string;
  descricao: string;
  imagem: string; // Caminho da imagem
  data: string;
  localizacao: string;
  estado: string;
  likes: number;
  dislikes: number;
  likeClicked: boolean; // Estado para controlar se o botão de like foi clicado
  dislikeClicked: boolean; // Estado para controlar se o botão de dislike foi clicado
}

const ReportsView: React.FC = () => {
  const [relatorios, setRelatorios] = useState<Relatorio[]>([
    {
      id: "1",
      titulo: "Obras passeio",
      descricao:
        "Gostaria de relatar um problema com o passeio local. Ao transitar recentemente pela área, observei danos no passeio que podem representar um risco para pedestres. Algumas seções parecem estar danificadas, apresentando desníveis e irregularidades. Agradeço a atenção e espero que possam realizar as devidas verificações e manutenções para garantir a segurança de todos.",
      imagem: "assets/rua.jpg", // Caminho da imagem no diretório assets
      data: "2023-11-03",
      localizacao: "Rua Mateus Carvalhido",
      estado: "Por resolver",
      likes: 160,
      dislikes: 2,
      likeClicked: false,
      dislikeClicked: false,
    },
    {
      id: "2",
      titulo: "Iluminação",
      descricao:
        "Quero relatar uma questão na Avenida próxima à minha residência. Ao observar a área, identifiquei que a iluminação pública está insuficiente em alguns pontos, o que pode gerar preocupações de segurança durante a noite. Sugiro uma avaliação e possível melhoria na iluminação para garantir um ambiente mais seguro para todos os moradores e transeuntes.",
      imagem: "assets/iluminacao.jpg", // Caminho da imagem no diretório assets
      data: "2023-02-15",
      localizacao: "Avenida Principal",
      estado: "Por resolver",
      likes: 77,
      dislikes: 1,
      likeClicked: false,
      dislikeClicked: false,
    },
    // Adicione mais relatórios conforme necessário
  ]);

  const [relatorioSelecionado, setRelatorioSelecionado] =
    useState<Relatorio | null>(null);
  const [showAlertErroEliminar, setShowAlertErroEliminar] = useState(false);
  const [searchText, setSearchText] = useState<string>("");

  const handleClickRelatorio = (relatorio: Relatorio) => {
    setRelatorioSelecionado(relatorio);
  };

  const handleLike = (relatorio: Relatorio) => {
    if (!relatorio.likeClicked) {
      setRelatorios((prevRelatorios) =>
        prevRelatorios.map((r) =>
          r.id === relatorio.id
            ? {
                ...r,
                likes: r.likes + 1,
                likeClicked: true,
                dislikeClicked: false,
              }
            : r
        )
      );
    }
  };

  const handleDislike = (relatorio: Relatorio) => {
    if (!relatorio.dislikeClicked) {
      setRelatorios((prevRelatorios) =>
        prevRelatorios.map((r) =>
          r.id === relatorio.id
            ? {
                ...r,
                dislikes: r.dislikes + 1,
                dislikeClicked: true,
                likeClicked: false,
              }
            : r
        )
      );
    }
  };

  const handleSearchTextChange = (e: CustomEvent) => {
    setSearchText(e.detail.value || "");
  };

  const filteredRelatorios = relatorios.filter(
    (relatorio) =>
      relatorio.titulo.toLowerCase().includes(searchText.toLowerCase()) ||
      relatorio.descricao.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Lista de Ocorrências</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonSearchbar
          value={searchText}
          onIonInput={handleSearchTextChange}
          placeholder="Procurar"
        />

        {relatorioSelecionado && (
          <>
            {/* Renderizar detalhes do relatório */}
            <IonCard>
              <IonCardHeader>
                <IonCardTitle>{relatorioSelecionado.titulo}</IonCardTitle>
                <IonCardSubtitle>{relatorioSelecionado.data}</IonCardSubtitle>
              </IonCardHeader>
              <IonCardContent>
                <p>{relatorioSelecionado.descricao}</p>
                <IonImg
                  style={{ marginTop: "18px" }}
                  src={relatorioSelecionado.imagem}
                  alt={`Imagem do ${relatorioSelecionado.titulo}`}
                />
                <p style={{ marginTop: "18px" }}>
                  <strong>Localização:</strong>{" "}
                  {relatorioSelecionado.localizacao}
                </p>
                <p style={{ marginTop: "5px" }}>
                  <strong>Estado:</strong> {relatorioSelecionado.estado}
                </p>
                <p>
                  <IonIcon style={{ marginTop: "18px" }} icon={thumbsUp} />{" "}
                  {relatorioSelecionado.likes}{" "}
                  <IonIcon
                    style={{ marginTop: "18px", marginLeft: "8px" }}
                    icon={thumbsDown}
                  />{" "}
                  {relatorioSelecionado.dislikes}
                </p>
              </IonCardContent>
            </IonCard>

            <IonButton
              className="ion-margin"
              onClick={() => setRelatorioSelecionado(null)}
            >
              Fechar detalhes
            </IonButton>
          </>
        )}

        {!relatorioSelecionado && (
          <IonList>
            {filteredRelatorios.map((relatorio, index) => (
              <IonItem
                key={relatorio.id}
                onClick={() => handleClickRelatorio(relatorio)}
              >
                <IonLabel>
                  <h2>{relatorio.titulo}</h2>
                  <p>{relatorio.descricao}</p>
                  <p>
                    <IonIcon style={{ marginTop: "18px" }} icon={thumbsUp} />{" "}
                    {relatorio.likes}{" "}
                    <IonIcon
                      style={{ marginTop: "18px", marginLeft: "8px" }}
                      icon={thumbsDown}
                    />{" "}
                    {relatorio.dislikes}
                  </p>
                </IonLabel>

                <IonButton
                  color={relatorio.likeClicked ? "success" : "light"}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLike(relatorio);
                  }}
                >
                  <IonIcon icon={thumbsUp} />
                </IonButton>
                <IonButton
                  color={relatorio.dislikeClicked ? "danger" : "light"}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDislike(relatorio);
                  }}
                >
                  <IonIcon icon={thumbsDown} />
                </IonButton>
              </IonItem>
            ))}
          </IonList>
        )}

        <IonAlert
          isOpen={showAlertErroEliminar}
          onDidDismiss={() => setShowAlertErroEliminar(false)}
          header={"Erro"}
          message={"Erro ao eliminar o relatório. Tente novamente mais tarde."}
          buttons={["OK"]}
        />
      </IonContent>
    </IonPage>
  );
};

export default ReportsView;
