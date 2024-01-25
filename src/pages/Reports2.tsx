import React, { useEffect, useState } from "react";
import {
MapContainer,
TileLayer,
Marker,
Popup,
useMapEvents,
} from "react-leaflet";
import {
IonButtons,
IonContent,
IonHeader,
IonMenuButton,
IonPage,
IonTitle,
IonToolbar,
IonInput,IonSearchbar, IonCard,IonCardContent,IonCardHeader,IonCardSubtitle,IonCardTitle,
IonTextarea,
IonButton,
IonLabel,IonList,
IonItem,
IonImg,
IonAlert,
IonChip,IonSegment,IonSegmentButton,IonIcon
} from "@ionic/react";
import "leaflet/dist/leaflet.css";
import "./css/Reports.css";
import { car, document, list } from "ionicons/icons";
import L from "leaflet"; // Import Leaflet library
import { motion } from "framer-motion";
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

const Reports2: React.FC = () => {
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
      const [nome, setNome] = useState("");
      const [email, setEmail] = useState("");
      const [descricaoProblema, setDescricaoProblema] = useState("");
      const [localizacao, setLocalizacao] = useState<[number, number] | null>(null);
        const [mapCenter, setMapCenter] = useState<[number, number]>([
          41.6932, -8.8329,
          ]); // Default to Viana do Castelo
          const [mapZoom, setMapZoom] = useState(13);
          const [imagem, setImagem] = useState<File | null>(null);
            const [showAlert, setShowAlert] = useState(false);
            const [userPosition, setUserPosition] = useState<[number, number] | null>(
              null
              );
              const [activeSegment, setActiveSegment] = useState("parking"); // Initialize the active segment
              useEffect(() => {
              console.log("updated");
              }, [localizacao]);

              const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                const files = e.target.files;
                if (files && files.length > 0) {
                setImagem(files[0]);
                }
                };
                const handleMapClick = (e: any) => {
                setLocalizacao([e.latlng.lat, e.latlng.lng]);
                };

                const MapEventsHandler: React.FC = () => {
                useMapEvents({
                click: (e) => handleMapClick(e),
                });

                return null; // Return null since we don't need to render anything for this component
                };

                const submitReport = () => {

                setNome("");
                setEmail("");
                setDescricaoProblema("");
                setLocalizacao(null);
                setImagem(null);

                setShowAlert(true);
                };

                return (
                <IonPage>
                  <IonHeader>
                    <IonToolbar color="primary">
                      <IonButtons slot="start">
                        <IonMenuButton />
                      </IonButtons>
                      <IonTitle>Ocorrências</IonTitle>
                    </IonToolbar>
                  </IonHeader>
                  <IonSegment value={activeSegment} onIonChange={(e)=> {
                    const x = e.detail.value?.toString() || "parking";
                    setActiveSegment(x);
                    }}
                    >
                    <IonSegmentButton value="parking">
                      <IonLabel>Criar ocorrências</IonLabel>
                      <IonIcon icon={document}></IonIcon>
                    </IonSegmentButton>
                    <IonSegmentButton value="medic">
                      <IonLabel>Listagem ocorrências</IonLabel>
                      <IonIcon icon={list}></IonIcon>
                    </IonSegmentButton>
                  </IonSegment>


                  <IonContent className="ion-padding">
                    {activeSegment === "parking" && (
                    <motion.div>
                      <div className="form-group">
                        <IonChip outline={true} className="campos">
                          Nome
                        </IonChip>
                        <IonInput className="inputWithBorders" legacy type="text" value={nome} onIonChange={(e)=>
                          setNome(e.detail.value!)}
                          />
                      </div>

                      <div className="form-group">
                        <IonChip outline={true} className="campos">
                          Email
                        </IonChip>
                        <IonInput className="inputWithBorders" legacy type="email" value={email} onIonChange={(e)=>
                          setEmail(e.detail.value!)}
                          />
                      </div>

                      <div className="form-group">
                        <IonChip outline={true} className="campos">
                          Descrição do Problema
                        </IonChip>
                        <IonTextarea className="inputWithBorders" value={descricaoProblema} onIonChange={(e)=>
                          setDescricaoProblema(e.detail.value!)}
                          rows={4}
                          />
                      </div>

                      <div className="form-group">
                        <label htmlFor="file-upload" className="custom-file-upload" style={{
              marginTop: "10px",
              backgroundColor: "rgb(148, 27, 12)",
              color: "white",
              padding: "10px",
              borderRadius: "5px",
              fontWeight: 600,
              cursor: "pointer",
            }}>
                          Escolher Imagem
                          <input id="file-upload" type="file" accept="image/*" style={{ display: "none" }}
                            onChange={handleFileChange} />
                        </label>
                      </div>

                      <div className="form-group">
                        <IonItem className="custom-form-item" lines="none">
                          {imagem && (
                          <IonImg src={URL.createObjectURL(imagem)} alt="Imagem do Relatório" />
                          )}
                        </IonItem>
                      </div>

                      <IonChip outline={true} className="campos">
                        Localizacão
                      </IonChip>

                      <div>
                        <MapContainer center={userPosition || mapCenter} zoom={mapZoom}
                          style={{ height: "300px", width: "100%" }}>
                          <TileLayer
                            url="https://tile.thunderforest.com/landscape/{z}/{x}/{y}.png?apikey=2a5363446e19499299b9865b6141de34"
                            attribution='&copy; <a href="https://www.thunderforest.com/">Thunderforest</a> contributors' />
                          {/* Your other map components */}
                          {localizacao && (
                          <Marker position={localizacao} icon={L.divIcon({ className: "custom-marker" , html: "📍" })}>
                            <Popup>Localização selecionada</Popup>
                          </Marker>
                          )}
                        </MapContainer>
                      </div>

                      <IonButton expand="full" onClick={submitReport} className="custom-button">
                        Enviar Relatório
                      </IonButton>
                    </motion.div>
                    )}

                    {activeSegment === "medic" && (<motion.div>

                      <IonSearchbar value={searchText} onIonInput={handleSearchTextChange} placeholder="Procurar" />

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
                            <IonImg style={{ marginTop: "18px" }} src={relatorioSelecionado.imagem} alt={`Imagem do
                              ${relatorioSelecionado.titulo}`} />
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
                              <IonIcon style={{ marginTop: "18px", marginLeft: "8px" }} icon={thumbsDown} />{" "}
                              {relatorioSelecionado.dislikes}
                            </p>
                          </IonCardContent>
                        </IonCard>

                        <IonButton className="ion-margin" onClick={()=> setRelatorioSelecionado(null)}
                          >
                          Fechar detalhes
                        </IonButton>
                      </>
                      )}

                      {!relatorioSelecionado && (
                      <IonList>
                        {filteredRelatorios.map((relatorio, index) => (
                        <IonItem key={relatorio.id} onClick={()=> handleClickRelatorio(relatorio)}
                          >
                          <IonLabel>
                            <h2>{relatorio.titulo}</h2>
                            <p>{relatorio.descricao}</p>
                            <p>
                              <IonIcon style={{ marginTop: "18px" }} icon={thumbsUp} />{" "}
                              {relatorio.likes}{" "}
                              <IonIcon style={{ marginTop: "18px", marginLeft: "8px" }} icon={thumbsDown} />{" "}
                              {relatorio.dislikes}
                            </p>
                          </IonLabel>

                          <IonButton color={relatorio.likeClicked ? "success" : "light" } onClick={(e)=> {
                            e.stopPropagation();
                            handleLike(relatorio);
                            }}
                            >
                            <IonIcon icon={thumbsUp} />
                          </IonButton>
                          <IonButton color={relatorio.dislikeClicked ? "danger" : "light" } onClick={(e)=> {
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




                    </motion.div>
                    )}
                    <IonAlert isOpen={showAlertErroEliminar} onDidDismiss={()=> setShowAlertErroEliminar(false)}
                      header={"Erro"}
                      message={"Erro ao eliminar o relatório. Tente novamente mais tarde."}
                      buttons={["OK"]}
                      />

                      <IonAlert isOpen={showAlert} onDidDismiss={()=> setShowAlert(false)}
                        header={"Registro Efetuado com Sucesso"}
                        message={"O relatório foi enviado com sucesso."}
                        buttons={["OK"]}
                        />
                  </IonContent>
                </IonPage>

                );
                };

                export default Reports2;