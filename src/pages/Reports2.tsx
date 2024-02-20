import React, { useEffect, useState } from "react";
import {
MapContainer,
TileLayer,
Marker,
Popup,
useMapEvents,
} from "react-leaflet";
import {
  getFirestore,
  collection,
  doc,
  getDoc,addDoc,
 
  query,
  getDocs,
  where,
} from "firebase/firestore";
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import { useLocation, useHistory, } from "react-router-dom";

import "./css/toolbar.css";
import app from './firebaseConfig';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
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
IonItem,IonDatetime ,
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
import axios from 'axios';
import {  useMapEvent } from 'react-leaflet';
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

  const db = getFirestore(app);
  const [relatorioSelecionado, setRelatorioSelecionado] =
  useState<Relatorio | null>(null);
    const [showAlertErroEliminar, setShowAlertErroEliminar] = useState(false);
    const [searchText, setSearchText] = useState<string>("");
    const dataAtual = new Date().toISOString(); 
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
      const [streetName, setStreetName] = useState<string | null>(null);
      const [freguesia, setFreguesia] = useState<string | null>(null);
      const [codigoPostal, setcodigoPostal] = useState<string | null>(null);
      const handleSearchTextChange = (e: CustomEvent) => {
      setSearchText(e.detail.value || "");
      };
      const getStreetDetails = async (latitude: number, longitude: number) => {
        try {
            const response = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`);
            if (response.data && response.data.address) {
                const streetDetails = {
                    streetName: response.data.address.road || 'Nome da rua não disponível',
                    freguesia: response.data.address.suburb || 'Freguesia não disponível',
                    codigoPostal: response.data.address.postcode || 'Código postal não disponível',
                };
                return streetDetails;
            }
            return {
                streetName: 'Nome da rua não disponível',
                freguesia: 'Freguesia não disponível',
                codigoPostal: 'Código postal não disponível',
            };
        } catch (error) {
            console.error('Erro ao obter detalhes da rua:', error);
            return {
                streetName: 'Nome da rua não disponível',
                freguesia: 'Freguesia não disponível',
                codigoPostal: 'Código postal não disponível',
            };
        }
    };
      const filteredRelatorios = relatorios.filter(
      (relatorio) =>
      relatorio.titulo.toLowerCase().includes(searchText.toLowerCase()) ||
      relatorio.descricao.toLowerCase().includes(searchText.toLowerCase())
      );
      const [nome, setNome] = useState("");
      const [email, setEmail] = useState("");
      const [titulo, setTitulo] = useState("");
      
      const [descricaoProblema, setDescricaoProblema] = useState("");
      const [localizacao, setLocalizacao] = useState<[number, number] | null>(null);
        const [mapCenter, setMapCenter] = useState<[number, number]>([
          41.6932, -8.8329,
          ]); // Default to Viana do Castelo
          const [localizacaoMarcada, setLocalizacaoMarcada] = useState<null | { lat: number, lng: number }>(null);

          const [mapZoom, setMapZoom] = useState(13);
          const [imagem, setImagem] = useState<File | null>(null);
            const [showAlert, setShowAlert] = useState(false);
            
              const [activeSegment, setActiveSegment] = useState("lista"); // Initialize the active segment
              useEffect(() => {
              console.log("updated");
              }, [localizacao]);

           
              const [details, setDetails] = useState<{ streetName: string; freguesia: string; codigoPostal:string }>({
                streetName: "",
                freguesia: "",
                codigoPostal:"",
              });

              //////////////////////FreguesiaS

             
                const [freguesias, setFreguesias] = useState<string[]>([]); // Estado para armazenar as freguesias
                const [freguesiaSelecionada, setFreguesiaSelecionada] = useState<string>(""); // Estado para armazenar a freguesia selecionada
              
                useEffect(() => {
                  const fetchFreguesias = async () => {
                    const firestore = getFirestore(app);
                    const freguesiasCollectionRef = collection(firestore, "Freguesias"); // Supondo que "Freguesias" é o nome da coleção no Firestore
              
                    try {
                      const querySnapshot = await getDocs(freguesiasCollectionRef);
                      const freguesiasData = querySnapshot.docs.map(doc => doc.data().nome); // Supondo que o nome da freguesia está armazenado em um campo "nome"
                      setFreguesias(freguesiasData);
                    } catch (error) {
                      console.error('Erro ao obter freguesias:', error);
                    }
                  };
              
                  fetchFreguesias();
                }, []);
              
                const handleFreguesiaChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
                  setFreguesiaSelecionada(event.target.value);
                };
              


              /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
              const handleMapClick = async (e: L.LeafletMouseEvent) => {
                const latlng = e.latlng;
                setLocalizacaoMarcada({ lat: latlng.lat, lng: latlng.lng });
            
                // Obtém o nome da rua e freguesia
                const details = await getStreetDetails(latlng.lat, latlng.lng);
                setDetails(details);  // Armazena os detalhes no estado
                setStreetName(details.streetName);
                //setFreguesia(details.freguesia);
                setcodigoPostal(details.codigoPostal);
              };
              
                
              
                const MapEvents = () => {
                  useMapEvent('click', handleMapClick);
                  return null;
                };

                const MapEventsHandler: React.FC = () => {
                useMapEvents({
                click: (e) => handleMapClick(e),
                });

                return null; // Return null since we don't need to render anything for this component
                };
                const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
                  const files = event.target.files;
                  if (files && files.length > 0) {
                    setImagem(files[0]);
                  }
                };

                ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
                const [userName, setUserName] = useState<string | null>(null);
                const [userEmail, setuserEmail] = useState<string | null>(null);
                const [userNIF, setuserNIF] = useState<string | null>(null);
                const auth = getAuth(); // Initialize Firebase auth

                useEffect(() => {
                  const firestore = getFirestore(app);

                  const unsubscribe = onAuthStateChanged(auth, async (user) => {
                    if (user) {
                      const userEmail = user.email;
                  

                      // Use the email to query the Utilizadores table to get the user's name
                      const usersCollectionRef = collection(firestore, "Utilizadores");
                      const querySnapshot = await getDocs(query(usersCollectionRef, where("email", "==", userEmail)));

                      if (!querySnapshot.empty) {
                        // User with the given email was found in the Utilizadores table
                        const userData = querySnapshot.docs[0].data();
                        const userNameFromFirestore = userData?.nome || null; 
                        const userEmailFromFirestore = userData?.email || null;
                        const userNIFFromFirestore = userData?.nif || null;// Ensure nome exists in userData
                        setUserName(userNameFromFirestore);
                        setuserEmail(userEmailFromFirestore);
                        setuserNIF(userNIFFromFirestore);
                      }
                    }
                  });

                  return () => unsubscribe();
                }, [auth]);

                const submitReport = async () => {
                  setNome("");
                  setEmail("");
                  setDescricaoProblema("");
                  setLocalizacao(null);
                  setImagem(null);
                  setLocalizacaoMarcada(null);
                  setStreetName("");
                  setFreguesia("");
                  setTitulo("");
                  setcodigoPostal("");
                
                  if (imagem) {
                    const storage = getStorage(app);
                    const storageRef = ref(storage, `Ocorrencias/${imagem.name}`);
                    await uploadBytes(storageRef, imagem);
                    const imageUrl = await getDownloadURL(storageRef);
                
                    try {
                      const docRef = await addDoc(collection(db, 'Ocorrencias'), {
                        Nome: userName,
                        Email: userEmail,
                        Nif: userNIF,
                        Titulo: titulo,
                        Problema: descricaoProblema,
                        Imagem: imageUrl,
                        Localizacao: { ...details, freguesia: freguesiaSelecionada },
                        Data: dataAtual,
                       
                      
                      });
                
                      console.log('Relatório gravado com sucesso:', docRef.id);
                      setShowAlert(true); // Mova esta chamada para dentro do bloco try para evitar chamadas duplicadas
                
                      // Limpar detalhes após o relatório ser enviado com sucesso
                      setDetails({ streetName: "", freguesia: "" , codigoPostal:""});
                    } catch (error) {
                      console.error('Erro ao gravar relatório:', error);
                      setShowAlertErroEliminar(true); // Mostrar alerta de erro em caso de falha
                    }
                  } else {
                    console.error('A imagem é nula. Não foi possível enviar o relatório.');
                    setShowAlertErroEliminar(true); // Mostrar alerta de erro em caso de falha
                  }
                };
                
                
              

                return (
                  
                <IonPage>
                 <IonHeader class="ion-no-border">
                  <IonToolbar>
                    <IonButtons  slot="start">
                      <IonMenuButton color="dark" />
                    </IonButtons>

                  </IonToolbar>
                </IonHeader>
                  <IonSegment value={activeSegment} onIonChange={(e)=> {
                    const x = e.detail.value?.toString() || "criar";
                    setActiveSegment(x);
                    }}
                    className="custom-segment" 
                    >
                
                    <IonSegmentButton value="lista">
                      <IonLabel>Listagem ocorrências</IonLabel>
                      <IonIcon icon={list}></IonIcon>
                    </IonSegmentButton>
                    <IonSegmentButton value="criar">
                      <IonLabel>Criar ocorrências</IonLabel>
                      <IonIcon icon={document}></IonIcon>
                    </IonSegmentButton>
                  </IonSegment>


                  <IonContent className="ion-padding">
                    {activeSegment === "criar" && (
                    <motion.div>
                    <div className="form-group">
                        <h5>Nome:</h5>
                        <IonInput type="text" value={userName} readonly />
                       
                      </div>
  
                      <div className="form-group">
                        <h5>Email:</h5>
                        <IonInput type="text" value={userEmail} readonly />
                       
                      </div>
                      <div className="form-group">
                        <h5>NIF:</h5>
                        <IonInput type="text" value={userNIF} readonly />
                       
                      </div>
                      <div className="form-group">
                      <h5>Título:</h5>
                      <IonInput  type="text" value={titulo} onIonChange={(e) => setTitulo(e.detail.value!)} />
                      </div>
                      <div className="form-group">
                      <h5>Descrição do problema:</h5>
                      <IonTextarea value={descricaoProblema} onIonChange={(e) => setDescricaoProblema(e.detail.value!)} rows={4} />
                      </div>

                      <div className="form-group">
                        <label htmlFor="file-upload" className="custom-file-upload" style={{
              marginTop: "10px",
              backgroundColor: "rgb(233, 177, 66)",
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

                      <h4>Localização:</h4>
                      <div>
                      <MapContainer center={mapCenter} zoom={mapZoom} style={{ height: '300px', width: '100%' }}>
                  <MapEvents />
                  <TileLayer
                    url="https://tile.thunderforest.com/neighbourhood/{z}/{x}/{y}.png?apikey=bd982e34e2c240d88e3968a804df3380"
                  
                  />
                  {/* Seus outros componentes do mapa */}
                  {localizacaoMarcada && (
                    <Marker position={localizacaoMarcada} icon={L.divIcon({ className: 'custom-marker', html: '📍' })}>
                     
                    </Marker>
                  )}
                </MapContainer>

                {localizacaoMarcada && (
                  <div>
                    <h4>Localização Marcada</h4>
                    <p>Latitude: {localizacaoMarcada.lat.toFixed(6)} Longitude: {localizacaoMarcada.lng.toFixed(6)} </p>
                    <p>Código Postal: {codigoPostal || 'Ainda não escolheu o código postal'}</p>
                    <p>Rua: {streetName || 'Ainda não escolheu a rua'}</p>
                    <label htmlFor="freguesiaSelect">Selecione a freguesia:</label>
                    <select 
                      id="freguesiaSelect" 
                      value={freguesiaSelecionada} 
                      onChange={handleFreguesiaChange}
                      style={{ color: 'black', fontSize: '16px', backgroundColor: 'white', marginTop:'10px' }} // Definindo a cor de fundo como branco
                    >
                      <option value="">Selecione...</option>
                      {freguesias
                        .sort((a, b) => a.localeCompare(b)) // Ordenando as freguesias em ordem alfabética
                        .map((freguesia, index) => (
                          <option key={index} value={freguesia}>{freguesia}</option>
                        ))
                      }
                    </select>
                                </div>
                    )}
                  </div>

                      <IonButton expand="full" onClick={submitReport} className="custom-button">
                        Enviar Relatório
                      </IonButton>
                    </motion.div>
                    )}

                    {activeSegment === "lista" && (<motion.div>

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
                        header={"Aviso"}
                        message={"O relatório foi enviado com sucesso."}
                        buttons={["OK"]}
                        />
                  </IonContent>
                </IonPage>

                );
                };

                export default Reports2;