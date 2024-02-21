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
getDoc,addDoc,updateDoc,

query,
getDocs,
where,arrayUnion ,arrayRemove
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
import { useMapEvent } from 'react-leaflet';

interface Relatorio {
id: string;
titulo: string;
descricao: string;
imagem: string; // Caminho da imagem
data: string;
problema: string;

localizacao: {
codigoPostal: string;
freguesia: string;
streetName: string;
latitude: number; // Corrigido para ser do tipo number
longitude: number; // Corrigido para ser do tipo number
};
estado: string;
likes: number;
dislikes: number;
likeClicked: boolean; // Estado para controlar se o botão de like foi clicado
dislikeClicked: boolean; // Estado para controlar se o botão de dislike foi clicado
}
const Reports2: React.FC = () => {
//////////////////////Ocurrencias

const [relatorios, setRelatorios] = useState<Relatorio[] | null>(null);

  useEffect(() => {
  const fetchRelatorios = async () => {
  const firestore = getFirestore(app);
  const relatoriosCollectionRef = collection(firestore, "Ocorrencias");

  try {
  const querySnapshot = await getDocs(relatoriosCollectionRef);
  const relatoriosData: Relatorio[] = querySnapshot.docs.map(doc => {
  const data = doc.data();
  const formattedDate = data.Data ? new Date(data.Data).toLocaleString('pt-PT', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit'
  }) : "";
  return {
  id: doc.id,
  titulo: data.Titulo || "",
  problema: data.Problema || "",
  descricao: data.Descricao || "",
  imagem: data.Imagem || "",
  data: formattedDate,
  localizacao: {
  codigoPostal: data.Localizacao?.codigoPostal || "", // Acessando corretamente a propriedade codigoPostal
  freguesia: data.Localizacao?.freguesia || "", // Acessando corretamente a propriedade freguesia
  streetName: data.Localizacao?.streetName || "",
  latitude: data.Localizacao?.latitude || "",
  longitude: data.Localizacao?.longitude || "", // Acessando corretamente a propriedade streetName
  },
  estado: data.Estado || "",
  likes: data.likes || 0,
  dislikes: data.dislikes || 0,
  likeClicked: false,
  dislikeClicked: false
  };
  });
  setRelatorios(relatoriosData);
  } catch (error) {
  console.error('Erro ao obter relatórios:', error);
  }
  };

  fetchRelatorios();
  }, []);

  const db = getFirestore(app);
  const [relatorioSelecionado, setRelatorioSelecionado] =
  useState<Relatorio | null>(null);
    const [showAlertErroEliminar, setShowAlertErroEliminar] = useState(false);
    const [searchText, setSearchText] = useState<string>("");
      const dataAtual = new Date().toISOString();
      const handleClickRelatorio = (relatorio: Relatorio) => {
      setRelatorioSelecionado(relatorio);
      };
      const handleLike = async (relatorio: Relatorio) => {
      if (!relatorio.likeClicked) {
      try {
      const relatorioDocRef = doc(db, 'Ocorrencias', relatorio.id);

      // Atualize o número de likes no Firestore
      await updateDoc(relatorioDocRef, {
      likes: relatorio.likes + 1,
      dislikes: relatorio.dislikeClicked ? relatorio.dislikes - 1 : relatorio.dislikes,
      });

      // Atualize o estado local para refletir a mudança
      setRelatorios((prevRelatorios) =>
      (prevRelatorios ?? []).map((r) =>
      r.id === relatorio.id
      ? {
      ...r,
      likes: r.likes + 1,
      dislikes: r.dislikeClicked ? r.dislikes - 1 : r.dislikes,
      likeClicked: true,
      dislikeClicked: false,
      }
      : r
      )
      );

      const auth = getAuth();
      const user = auth.currentUser;

      if (user) {
      const userEmail = user.email; // Obter o email do usuário

      const db = getFirestore(app);

      // Atualiza a lista de likesOcorrencias no Firestore
      const userCollectionRef = collection(db, "Utilizadores");
      const userEmailQuery = query(userCollectionRef, where("email", "==", userEmail));
      const userQuerySnapshot = await getDocs(userEmailQuery);
      const userDocRef = userQuerySnapshot.docs[0].ref; // Obter a referência ao documento do usuário
      await updateDoc(userDocRef, { // Atualizar o documento do usuário
      likesOcorrencias: arrayUnion(relatorio.id),
      dislikesOcorrencias: arrayRemove(relatorio.id) // Remover o dislike, se existir
      });
      }
      } catch (error) {
      console.error('Erro ao atualizar likes:', error);
      }
      }
      };

      const handleDislike = async (relatorio: Relatorio) => {
      if (!relatorio.dislikeClicked) {
      try {
      const relatorioDocRef = doc(db, 'Ocorrencias', relatorio.id);

      // Atualize o número de dislikes no Firestore
      await updateDoc(relatorioDocRef, {
      dislikes: relatorio.dislikes + 1,
      likes: relatorio.likeClicked ? relatorio.likes - 1 : relatorio.likes,
      });

      // Atualize o estado local para refletir a mudança
      setRelatorios((prevRelatorios) =>
      (prevRelatorios ?? []).map((r) =>
      r.id === relatorio.id
      ? {
      ...r,
      dislikes: r.dislikes + 1,
      likes: r.likeClicked ? r.likes - 1 : r.likes,
      dislikeClicked: true,
      likeClicked: false,
      }
      : r
      )
      );

      const auth = getAuth();
      const user = auth.currentUser;

      if (user) {
      const userEmail = user.email; // Obter o email do usuário

      const db = getFirestore(app);

      // Atualiza a lista de dislikesOcorrencias no Firestore
      const userCollectionRef = collection(db, "Utilizadores");
      const userEmailQuery = query(userCollectionRef, where("email", "==", userEmail));
      const userQuerySnapshot = await getDocs(userEmailQuery);
      const userDocRef = userQuerySnapshot.docs[0].ref; // Obter a referência ao documento do usuário
      await updateDoc(userDocRef, { // Atualizar o documento do usuário
      dislikesOcorrencias: arrayUnion(relatorio.id),
      likesOcorrencias: arrayRemove(relatorio.id) // Remover o like, se existir
      });
      }
      } catch (error) {
      console.error('Erro ao atualizar dislikes:', error);
      }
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
            const response = await
            axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`);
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
            const filteredRelatorios = relatorios ? relatorios.filter(
            (relatorio) =>
            relatorio.titulo.toLowerCase().includes(searchText.toLowerCase()) ||
            relatorio.descricao.toLowerCase().includes(searchText.toLowerCase())
            ) : [];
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


                    const [details, setDetails] = useState<{ streetName: string; freguesia: string; codigoPostal:string
                      }>({
                      streetName: "",
                      freguesia: "",
                      codigoPostal:"",
                      });

                      //////////////////////TiposOcurrencias


                      const [tiposOcurrencias, settiposOcurrencias] = useState<string[]>([]);
                        const [tiposOcurrenciasSelecionada, settiposOcurrenciasSelecionada] = useState<string>("");

                          useEffect(() => {
                          const fetchtiposOcurrencias = async () => {
                          const firestore = getFirestore(app);
                          const tiposOcurrenciasCollectionRef = collection(firestore, "Tipos_Ocorrencias");

                          try {
                          const querySnapshot = await getDocs(tiposOcurrenciasCollectionRef);
                          let tiposOcurrenciasData = querySnapshot.docs.map(doc => doc.data().nome);
                          // Remover 'Outras questões' do array original
                          tiposOcurrenciasData = tiposOcurrenciasData.filter(tipo => tipo !== 'Outras questões');
                          // Ordenar alfabeticamente
                          tiposOcurrenciasData.sort();
                          // Adicionar 'Outras questões' no final do array
                          tiposOcurrenciasData.push('Outras questões');
                          settiposOcurrencias(tiposOcurrenciasData);
                          } catch (error) {
                          console.error('Erro ao obter tipos de ocorrências:', error);
                          }
                          };

                          fetchtiposOcurrencias();
                          }, []);

                          const handletiposOcurrenciasChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
                            settiposOcurrenciasSelecionada(event.target.value);
                            };

                            //////////////////////FreguesiaS


                            const [freguesias, setFreguesias] = useState<string[]>([]); // Estado para armazenar as
                              freguesias
                              const [freguesiaSelecionada, setFreguesiaSelecionada] = useState<string>(""); 

                                useEffect(() => {
                                const fetchFreguesias = async () => {
                                const firestore = getFirestore(app);
                                const freguesiasCollectionRef = collection(firestore, "Freguesias"); 

                                try {
                                const querySnapshot = await getDocs(freguesiasCollectionRef);
                                const freguesiasData = querySnapshot.docs.map(doc => doc.data().nome); 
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


                                  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////Mapa
                                  const handleMapClick = async (e: L.LeafletMouseEvent) => {
                                  const latlng = e.latlng;
                                  setLocalizacaoMarcada({ lat: latlng.lat, lng: latlng.lng });

                                  // Obtém o nome da rua e freguesia
                                  const details = await getStreetDetails(latlng.lat, latlng.lng);
                                  setDetails(details); // Armazena os detalhes no estado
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
                                    ///////////////////////////mapaRelatoriodetalhes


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
                                          const querySnapshot = await getDocs(query(usersCollectionRef, where("email",
                                          "==", userEmail)));

                                          if (!querySnapshot.empty) {
                                          // User with the given email was found in the Utilizadores table
                                          const userData = querySnapshot.docs[0].data();
                                          const userNameFromFirestore = userData?.nome || null;
                                          const userEmailFromFirestore = userData?.email || null;
                                          const userNIFFromFirestore = userData?.nif || null;// Ensure nome exists in
                                          userData
                                          setUserName(userNameFromFirestore);
                                          setuserEmail(userEmailFromFirestore);
                                          setuserNIF(userNIFFromFirestore);
                                          }
                                          }
                                          });

                                          return () => unsubscribe();
                                          }, [auth]);
                                          const [alertaCamposVazios, setAlertaCamposVazios] = useState(false);
                                          const submitReport = async () => {


                                          if (!userName || !userEmail || !userNIF || !tiposOcurrenciasSelecionada ||
                                          !titulo || !descricaoProblema || !imagem || !details.streetName ||
                                          !details.freguesia || !codigoPostal) {
                                          // Mostrar alerta se algum campo estiver vazio
                                          setAlertaCamposVazios(true);
                                          return; // Não envie o relatório se algum campo estiver vazio
                                          }

                                          // Enviar o relatório...
                                          const storage = getStorage(app);
                                          const storageRef = ref(storage, `Ocorrencias/${imagem.name}`);
                                          await uploadBytes(storageRef, imagem);
                                          const imageUrl = await getDownloadURL(storageRef);

                                          try {
                                          const docRef = await addDoc(collection(db, 'Ocorrencias'), {
                                          Nome: userName,
                                          Email: userEmail,
                                          Nif: userNIF,
                                          Problema: tiposOcurrenciasSelecionada,
                                          Titulo: titulo,
                                          Descricao: descricaoProblema,
                                          Imagem: imageUrl,
                                          Localizacao: { ...details, freguesia: freguesiaSelecionada, latitude:
                                          localizacaoMarcada ? localizacaoMarcada.lat : null, longitude:
                                          localizacaoMarcada ? localizacaoMarcada.lng : null,} ,
                                          Data: dataAtual,
                                          likes: 0,
                                          dislikes: 0,
                                          Estado: "Por resolver",
                                          });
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
                                          settiposOcurrenciasSelecionada("");
                                          console.log('Relatório gravado com sucesso:', docRef.id);
                                          setShowAlert(true);
                                          setDetails({ streetName: "", freguesia: "", codigoPostal: "" });
                                          } catch (error) {
                                          console.error('Erro ao gravar relatório:', error);
                                          setShowAlertErroEliminar(true);
                                          }
                                          };




                                          return (

                                          <IonPage>
                                            <IonHeader class="ion-no-border">
                                              <IonToolbar>
                                                <IonButtons slot="start">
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
                                                  <div className="form-group">
                                                    <h5>Selecione o Tipo de Ocorrência:</h5>
                                                    <select
                                                      style={{ color: 'black', fontSize: '16px', backgroundColor: 'white', marginTop:'10px' }}
                                                      value={tiposOcurrenciasSelecionada}
                                                      onChange={handletiposOcurrenciasChange}>
                                                      <option value="">Selecione o tipo de ocorrência</option>
                                                      {tiposOcurrencias && tiposOcurrencias.map((tipo: string, index:
                                                      number) => (
                                                      <option key={index} value={tipo}>{tipo}</option>
                                                      ))}
                                                    </select>
                                                  </div>
                                                </div>
                                                <div className="form-group">
                                                  <h5>Título:</h5>
                                                  <IonInput type="text" value={titulo} onIonChange={(e)=>
                                                    setTitulo(e.detail.value!)} />
                                                </div>
                                                <div className="form-group">
                                                  <h5>Descrição do problema:</h5>
                                                  <IonTextarea value={descricaoProblema} onIonChange={(e)=>
                                                    setDescricaoProblema(e.detail.value!)} rows={4} />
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
                                                    <input id="file-upload" type="file" accept="image/*"
                                                      style={{ display: "none" }} onChange={handleFileChange} />
                                                  </label>
                                                </div>

                                                <div className="form-group">
                                                  <IonItem className="custom-form-item" lines="none">
                                                    {imagem && (
                                                    <IonImg src={URL.createObjectURL(imagem)}
                                                      alt="Imagem do Relatório" />
                                                    )}
                                                  </IonItem>
                                                </div>

                                                <h4>Localização:</h4>
                                                <div>
                                                  <MapContainer center={mapCenter} zoom={mapZoom}
                                                    style={{ height: '300px', width: '100%' }}>
                                                    <MapEvents />
                                                    <TileLayer
                                                      url="https://tile.thunderforest.com/neighbourhood/{z}/{x}/{y}.png?apikey=bd982e34e2c240d88e3968a804df3380" />
                                                    {/* Seus outros componentes do mapa */}
                                                    {localizacaoMarcada && (
                                                    <Marker position={localizacaoMarcada} icon={L.divIcon({
                                                      className: 'custom-marker' , html: '📍' })}>

                                                    </Marker>
                                                    )}
                                                  </MapContainer>

                                                  {localizacaoMarcada && (
                                                  <div>
                                                    <h4>Localização Marcada</h4>
                                                    <p>Latitude: {localizacaoMarcada.lat.toFixed(6)} Longitude:
                                                      {localizacaoMarcada.lng.toFixed(6)} </p>
                                                    <p>Código Postal: {codigoPostal || 'Ainda não escolheu o código postal'}</p>
                                                    <p>Rua: {streetName || 'Ainda não escolheu a rua'}</p>
                                                    <label htmlFor="freguesiaSelect">Selecione a freguesia:</label>
                                                    <select id="freguesiaSelect" value={freguesiaSelecionada}
                                                      onChange={handleFreguesiaChange}
                                                      style={{ color: 'black', fontSize: '16px', backgroundColor: 'white', marginTop:'10px' }} >
                                                      <option value="">Selecione...</option>
                                                      {freguesias
                                                      .sort((a, b) => a.localeCompare(b)) 
                                                      .map((freguesia, index) => (
                                                      <option key={index} value={freguesia}>{freguesia}</option>
                                                      ))
                                                      }
                                                    </select>
                                                  </div>
                                                  )}
                                                </div>

                                                <IonButton expand="full" onClick={submitReport}
                                                  className="custom-button">
                                                  Enviar Relatório
                                                </IonButton>
                                              </motion.div>
                                              )}

                                              {activeSegment === "lista" && (
                                              <motion.div>
                                                <IonSearchbar value={searchText} onIonInput={handleSearchTextChange}
                                                  placeholder="Procurar" />

                                                {relatorioSelecionado && (
                                                <>
                                                  {/* Renderizar detalhes do relatório */}
                                                  <IonCard>
                                                    <IonCardHeader>
                                                      <IonCardTitle>{relatorioSelecionado.titulo}</IonCardTitle>
                                                      <IonCardSubtitle style={{ marginLeft: "0px" }}>
                                                        {relatorioSelecionado.problema}</IonCardSubtitle>
                                                    </IonCardHeader>
                                                    <IonCardContent>
                                                      <p>{relatorioSelecionado.descricao}</p>
                                                      <IonImg style={{ marginTop: "18px" }}
                                                        src={relatorioSelecionado.imagem} alt={`Imagem do
                                                        ${relatorioSelecionado.titulo}`} />
                                                      <p style={{ marginTop: "15px" }}>
                                                        <strong>Data:</strong> {relatorioSelecionado.data}
                                                      </p>
                                                      <p style={{ marginTop: "5px" }}>
                                                        <strong>Localização: </strong>
                                                        {relatorioSelecionado.localizacao.streetName + ", " +
                                                        relatorioSelecionado.localizacao.codigoPostal + ", " +
                                                        relatorioSelecionado.localizacao.freguesia}
                                                      </p>
                                                      <p style={{ marginTop: "5px" }}>
                                                        <strong>Estado: </strong> {relatorioSelecionado.estado}
                                                      </p>
                                                      <p>
                                                        <IonIcon style={{ marginTop: "18px" }} icon={thumbsUp} />{" "}
                                                        {relatorioSelecionado.likes}{" "}
                                                        <IonIcon style={{ marginTop: "18px", marginLeft: "8px" }}
                                                          icon={thumbsDown} />{" "}
                                                        {relatorioSelecionado.dislikes}
                                                      </p>


                                                    </IonCardContent>
                                                  </IonCard>

                                                  <IonButton className="ion-margin" onClick={()=>
                                                    setRelatorioSelecionado(null)}>
                                                    Fechar detalhes
                                                  </IonButton>
                                                </>
                                                )}

                                                {!relatorioSelecionado && (
                                                <IonList>
                                                  {filteredRelatorios.map((relatorio, index) => (
                                                  <IonItem key={relatorio.id} onClick={()=>
                                                    handleClickRelatorio(relatorio)}>
                                                    <IonLabel>
                                                      <h2>{relatorio.titulo}</h2>
                                                      <p>{relatorio.problema}</p>
                                                      <p>
                                                        <IonIcon style={{ marginTop: "18px" }} icon={thumbsUp} />{" "}
                                                        {relatorio.likes}{" "}
                                                        <IonIcon style={{ marginTop: "18px", marginLeft: "8px" }}
                                                          icon={thumbsDown} />{" "}
                                                        {relatorio.dislikes}
                                                      </p>
                                                    </IonLabel>

                                                    <IonButton color={relatorio.likeClicked ? "success" : "light" }
                                                      onClick={(e)=> {
                                                      e.stopPropagation();
                                                      handleLike(relatorio);
                                                      }}>
                                                      <IonIcon icon={thumbsUp} />
                                                    </IonButton>
                                                    <IonButton color={relatorio.dislikeClicked ? "danger" : "light" }
                                                      onClick={(e)=> {
                                                      e.stopPropagation();
                                                      handleDislike(relatorio);
                                                      }}>
                                                      <IonIcon icon={thumbsDown} />
                                                    </IonButton>
                                                  </IonItem>
                                                  ))}
                                                </IonList>
                                                )}
                                              </motion.div>
                                              )}
                                              <IonAlert isOpen={showAlertErroEliminar} onDidDismiss={()=>
                                                setShowAlertErroEliminar(false)}
                                                header={"Erro"}
                                                message={"Erro ao eliminar o relatório. Tente novamente mais tarde."}
                                                buttons={["OK"]}
                                                />

                                                <IonAlert isOpen={showAlert} onDidDismiss={()=> setShowAlert(false)}
                                                  header={"Aviso"}
                                                  message={"O relatório foi enviado com sucesso."}
                                                  buttons={["OK"]}
                                                  />
                                                  <IonAlert isOpen={alertaCamposVazios} onDidDismiss={()=>
                                                    setAlertaCamposVazios(false)}
                                                    header={'Campos Obrigatórios'}
                                                    message={'Todos os campos são obrigatórios. Por favor, preencha todos os campos antes de enviar o relatório.'}
                                                    buttons={['OK']}
                                                    />
                                            </IonContent>
                                          </IonPage>

                                          );
                                          };

                                          export default Reports2;