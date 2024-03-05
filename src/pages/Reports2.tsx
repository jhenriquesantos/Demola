import React, { useEffect, useState,useRef } from "react";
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
IonLabel,IonList,IonSelect,IonSelectOption,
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
import { thumbsUp, thumbsDown,informationCircleOutline,informationCircle } from "ionicons/icons"; 
import axios from 'axios';
import { useMapEvent } from 'react-leaflet';
import Modal from "react-modal";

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
const [freguesiasSelecionadas, setFreguesiasSelecionadas] = useState<string[]>([]);
const [tiposOcorrenciasSelecionados, setTiposOcorrenciasSelecionados] = useState<string[]>([]);

const handleFreguesiasChange = (event: CustomEvent) => {
    const selectedFreguesias = event.detail.value as string[];
    setFreguesiasSelecionadas(selectedFreguesias);
};
const handleTiposOcorrenciasChange = (event: CustomEvent) => {
  const selectedTipos = event.detail.value as string[];
  setTiposOcorrenciasSelecionados(selectedTipos);
};
useEffect(() => {
  const fetchRelatorios = async () => {
      const firestore = getFirestore(app);
      const relatoriosCollectionRef = collection(firestore, "Ocorrencias");

      try {
          const querySnapshot = await getDocs(relatoriosCollectionRef);
          const relatoriosData: (Relatorio | null)[] = querySnapshot.docs.map(doc => {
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
                      codigoPostal: data.Localizacao.codigoPostal || "",
                      freguesia: data.Localizacao.freguesia || "",
                      streetName: data.Localizacao.streetName || "",
                      latitude: data.Localizacao.latitude || "",
                      longitude: data.Localizacao.longitude || "",
                  },
                  estado: data.Estado || "",
                  likes: data.likes || 0,
                  dislikes: data.dislikes || 0,
                  likeClicked: false,
                  dislikeClicked: false,
                  tipoOcorrencia: data.TipoOcorrencia || "", // Adicionando tipo de ocorrência ao objeto Relatorio
              };
          });

          let relatoriosFiltrados: Relatorio[] = relatoriosData.filter(relatorio => relatorio !== null) as Relatorio[];

          // Filtrar por freguesias selecionadas
          if (freguesiasSelecionadas.length > 0) {
              relatoriosFiltrados = relatoriosFiltrados.filter(relatorio => freguesiasSelecionadas.includes(relatorio.localizacao.freguesia));
          }

          // Filtrar por tipos de ocorrências selecionados
          if (tiposOcorrenciasSelecionados.length > 0) {
              relatoriosFiltrados = relatoriosFiltrados.filter(relatorio => tiposOcorrenciasSelecionados.includes(relatorio.problema));
          }
         
          relatoriosFiltrados.sort((a, b) => b.likes - a.likes);

          setRelatorios(relatoriosFiltrados);
      } catch (error) {
          console.error('Erro ao obter relatórios:', error);
      }
  };

  fetchRelatorios();
}, [freguesiasSelecionadas, tiposOcorrenciasSelecionados]);

  const db = getFirestore(app);
  const [relatorioSelecionado, setRelatorioSelecionado] =  useState<Relatorio | null>(null);
    const [showAlertErroEliminar, setShowAlertErroEliminar] = useState(false);
    const [searchText, setSearchText] = useState<string>("");
      const dataAtual = new Date().toISOString();

      const handleClickRelatorio = (relatorio: Relatorio) => {
      setRelatorioSelecionado(relatorio);
      };
      const [atualizarDadosUsuario, setAtualizarDadosUsuario] = useState(false);

      const fetchUserData = async () => {
        const auth = getAuth();
        const user = auth.currentUser;
    
        if (user) {
            const userEmail = user.email;
            const db = getFirestore(app);
            const userCollectionRef = collection(db, "Utilizadores");
            const userEmailQuery = query(userCollectionRef, where("email", "==", userEmail));
            const userQuerySnapshot = await getDocs(userEmailQuery);
    
            if (!userQuerySnapshot.empty) {
                const userData = userQuerySnapshot.docs[0].data();
                const userLikesOcorrencias = userData.likesOcorrencias || [];
                const userDislikesOcorrencias = userData.dislikesOcorrencias || [];
    
                setRelatorios((prevRelatorios) =>
                    (prevRelatorios ?? []).map((relatorio) => ({
                        ...relatorio,
                        likeClicked: userLikesOcorrencias.includes(relatorio.id),
                        dislikeClicked: userDislikesOcorrencias.includes(relatorio.id),
                    }))
                );
            }
        }
    };
    
    const handleAtualizarDadosUsuario = () => {
        setAtualizarDadosUsuario(prevState => !prevState);
    };
    
    useEffect(() => {
      fetchUserData();
  }, [atualizarDadosUsuario, tiposOcorrenciasSelecionados,freguesiasSelecionadas]);

          const handleLike = async (relatorio: Relatorio) => {
            try {
                const relatorioDocRef = doc(db, 'Ocorrencias', relatorio.id);
        
                // Se o like já foi clicado, remova o like
                if (relatorio.likeClicked) {
                    await updateDoc(relatorioDocRef, {
                        likes: relatorio.likes - 1, // Remover o like
                    });
        
                    // Atualize o estado local para refletir a mudança
                    setRelatorios((prevRelatorios) =>
                        (prevRelatorios ?? []).map((r) =>
                            r.id === relatorio.id ? {
                                ...r,
                                likes: r.likes - 1,
                                likeClicked: false,
                            } : r
                        )
                    );
        
                    // Atualiza a lista de likesOcorrencias no Firestore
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
                            likesOcorrencias: arrayRemove(relatorio.id), // Remover o ID da ocorrência da lista de likes
                        });
                    }
        
                    return; // Encerra a função aqui
                }
        
                // Se o dislike está clicado, remova o dislike
                if (relatorio.dislikeClicked) {
                    await updateDoc(relatorioDocRef, {
                        dislikes: relatorio.dislikes - 1, // Remover o dislike
                    });
        
                    // Atualize o estado local para refletir a mudança
                    setRelatorios((prevRelatorios) =>
                        (prevRelatorios ?? []).map((r) =>
                            r.id === relatorio.id ? {
                                ...r,
                                dislikes: r.dislikes - 1,
                                dislikeClicked: false,
                            } : r
                        )
                    );
        
                    // Atualiza a lista de dislikesOcorrencias no Firestore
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
                            dislikesOcorrencias: arrayRemove(relatorio.id), // Remover o ID da ocorrência da lista de dislikes
                        });
                    }
                } else {
                    // Caso contrário, adicione o like
                    await updateDoc(relatorioDocRef, {
                        likes: relatorio.likes + 1,
                        dislikes: relatorio.dislikeClicked ? relatorio.dislikes - 1 : relatorio.dislikes,
                    });
        
                    // Atualize o estado local para refletir a mudança
                    setRelatorios((prevRelatorios) =>
                        (prevRelatorios ?? []).map((r) =>
                            r.id === relatorio.id ? {
                                ...r,
                                likes: r.likes + 1,
                                dislikes: relatorio.dislikeClicked ? r.dislikes - 1 : r.dislikes,
                                likeClicked: true,
                                dislikeClicked: false,
                            } : r
                        )
                    );
        
                    // Verifique se o dislike está clicado e, se estiver, remova-o
                    if (relatorio.dislikeClicked) {
                        await updateDoc(relatorioDocRef, {
                            dislikes: relatorio.dislikes - 1,
                        });
                    }
        
                    // Atualiza a lista de likesOcorrencias no Firestore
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
                            likesOcorrencias: arrayUnion(relatorio.id), // Adicionar o ID da ocorrência à lista de likes
                            dislikesOcorrencias: arrayRemove(relatorio.id), // Remover o ID da ocorrência da lista de dislikes
                        });
                    }
                }
            } catch (error) {
                console.error('Erro ao atualizar likes:', error);
            }
        };
        
        const handleDislike = async (relatorio: Relatorio) => {
            try {
                const relatorioDocRef = doc(db, 'Ocorrencias', relatorio.id);
        
                // Se o dislike já foi clicado, remova o dislike
                if (relatorio.dislikeClicked) {
                    await updateDoc(relatorioDocRef, {
                        dislikes: relatorio.dislikes - 1, // Remover o dislike
                    });
        
                    // Atualize o estado local para refletir a mudança
                    setRelatorios((prevRelatorios) =>
                        (prevRelatorios ?? []).map((r) =>
                            r.id === relatorio.id ? {
                                ...r,
                                dislikes: r.dislikes - 1,
                                dislikeClicked: false,
                            } : r
                        )
                    );
        
                    // Atualiza a lista de dislikesOcorrencias no Firestore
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
                            dislikesOcorrencias: arrayRemove(relatorio.id), // Remover o ID da ocorrência da lista de dislikes
                        });
                    }
        
                    return; // Encerra a função aqui
                }
        
                // Se o like está clicado, remova o like
                if (relatorio.likeClicked) {
                    await updateDoc(relatorioDocRef, {
                        likes: relatorio.likes - 1, // Remover o like
                    });
        
                    // Atualize o estado local para refletir a mudança
                    setRelatorios((prevRelatorios) =>
                        (prevRelatorios ?? []).map((r) =>
                            r.id === relatorio.id ? {
                                ...r,
                                likes: r.likes - 1,
                                likeClicked: false,
                            } : r
                        )
                    );
        
                    // Atualiza a lista de likesOcorrencias no Firestore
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
                            likesOcorrencias: arrayRemove(relatorio.id), // Remover o ID da ocorrência da lista de likes
                        });
                    }
                } else {
                    // Caso contrário, adicione o dislike
                    await updateDoc(relatorioDocRef, {
                        dislikes: relatorio.dislikes + 1,
                        likes: relatorio.likeClicked ? relatorio.likes - 1 : relatorio.likes,
                    });
        
                    // Atualize o estado local para refletir a mudança
                    setRelatorios((prevRelatorios) =>
                        (prevRelatorios ?? []).map((r) =>
                            r.id === relatorio.id ? {
                                ...r,
                                dislikes: r.dislikes + 1,
                                likes: relatorio.likeClicked ? r.likes - 1 : r.likes,
                                dislikeClicked: true,
                                likeClicked: false,
                            } : r
                        )
                    );
        
                    // Verifique se o like está clicado e, se estiver, remova-o
                    if (relatorio.likeClicked) {
                        await updateDoc(relatorioDocRef, {
                            likes: relatorio.likes - 1,
                        });
                    }
        
                    // Atualiza a lista de dislikesOcorrencias no Firestore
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
                            dislikesOcorrencias: arrayUnion(relatorio.id), // Adicionar o ID da ocorrência à lista de dislikes
                            likesOcorrencias: arrayRemove(relatorio.id), // Remover o ID da ocorrência da lista de likes
                        });
                    }
                }
            } catch (error) {
                console.error('Erro ao atualizar dislikes:', error);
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
                    const [localizacaoMarcada, setLocalizacaoMarcada] = useState<null | { lat: number, lng: number }>
                      (null);

                      const [mapZoom, setMapZoom] = useState(13);
                      const [imagem, setImagem] = useState<File | null>(null);
                        const [showAlert, setShowAlert] = useState(false);

                        const [activeSegment, setActiveSegment] = useState("lista"); // Initialize the active segment
                        useEffect(() => {
                        console.log("updated");
                        }, [localizacao]);


                        const [details, setDetails] = useState<{ streetName: string; freguesia: string;
                          codigoPostal:string }>({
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

                                      return null;
                                      };
                                      const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
                                        const files = event.target.files;
                                        if (files && files.length > 0) {
                                        setImagem(files[0]);
                                        }
                                        };
                                        ///////////////////////////mapaRelatoriodetalhes

                                        const handleOpenMaps = () => {
                                        if (relatorioSelecionado && relatorioSelecionado.localizacao &&
                                        relatorioSelecionado.localizacao.latitude &&
                                        relatorioSelecionado.localizacao.longitude) {
                                        const { latitude, longitude } = relatorioSelecionado.localizacao;
                                        const url =
                                        `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
                                        window.open(url, '_blank');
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
                                              const querySnapshot = await getDocs(query(usersCollectionRef,
                                              where("email",
                                              "==", userEmail)));

                                              if (!querySnapshot.empty) {
                                              // User with the given email was found in the Utilizadores table
                                              const userData = querySnapshot.docs[0].data();
                                              const userNameFromFirestore = userData?.nome || null;
                                              const userEmailFromFirestore = userData?.email || null;
                                              const userNIFFromFirestore = userData?.nif || null;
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
                                              
                                                if (!userName || typeof userName !== 'string') {
                                                  console.error('userName é inválido');
                                                  return;
                                              }
                                              if (!userEmail || typeof userEmail !== 'string') {
                                                console.error('userEmail é inválido');
                                                return;
                                            }
                                            if (!userNIF || typeof userNIF !== 'string') {
                                              console.error('userNIF é inválido');
                                              return;
                                          }
                                          
                                              // Remover espaços extras do início e do final do userName
                                              const trimmedUserName = userName.trim();
                                              const trimmeduserEmail = userEmail.trim();
                                              const trimmeduserNIF = userNIF.trim();

                                                if (!userName || !userEmail || !userNIF || !tiposOcurrenciasSelecionada ||
                                                !titulo || !descricaoProblema || !imagem || !details.streetName ||
                                                !details.freguesia || !codigoPostal || !freguesiaSelecionada) {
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
                                                Nome: trimmedUserName,
                                                Email: trimmeduserEmail,
                                                Nif: trimmeduserNIF,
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


                                              ///////////////////modalInformationOcorrencias
                                              const [modalIsOpen, setModalIsOpen] = useState(false);

                                              const openModal = () => {
                                              setModalIsOpen(true);
                                              };

                                              const customStyles = {

                                              content: {
                                              border: 'none', // Remover a borda
                                              padding: '0', // Remover o preenchimento interno
                                              boxShadow: 'none !important', 
                                              },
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
                                                      <IonInput style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '8px' }} type="text" value={"  " + userName} readonly />
                                                  </div>

                                                    <div className="form-group">
                                                      <h5>Email:</h5>
                                                      <IonInput  style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '8px' }}  type="text" value={"  " + userEmail} readonly />

                                                    </div>
                                                    <div className="form-group">
                                                      <h5>NIF:</h5>
                                                      <IonInput  style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '8px' }}  type="text" value={"  " + userNIF} readonly />
                                                      <div className="form-group">
                                                        <h5 style={{ display: 'flex', alignItems: 'center' }}>
                                                          Selecione o tipo de ocorrência:
                                                          <button onClick={openModal}
                                                            style={{ marginLeft: '5px', display: 'flex', alignItems: 'center', cursor: 'pointer', padding: 0, border: 'none', backgroundColor: 'transparent' }}>
                                                            <IonIcon icon={informationCircle}
                                                              style={{ marginRight: '5px', color: 'black',fontSize: '18px' }} />

                                                          </button>
                                                        </h5>
                                                        <Modal isOpen={modalIsOpen} onRequestClose={()=>
                                                          setModalIsOpen(false)}
                                                          style={customStyles}
                                                          >
                                                          <div className="motion2">
                                                            <IonCard className="maincard">
                                                              <IonCardTitle style={{ textAlign: "center", top: 15 }}>
                                                                Tipos de Ocorrências
                                                              </IonCardTitle>
                                                              <IonCardContent>

                                                                <p style={{marginTop:'40px'}}>
                                                                  <strong>Problemas de infraestrutura: </strong>Buracos
                                                                  nas estradas, problemas de iluminação pública, sinais
                                                                  de trânsito danificados, calçadas danificadas, etc.
                                                                </p>
                                                                <p style={{marginTop:'20px'}}>
                                                                  <strong>Questões ambientais: </strong> Poluição do ar,
                                                                  poluição da água, desmatamento, descarte inadequado de
                                                                  resíduos sólidos, etc.
                                                                </p>
                                                                <p style={{marginTop:'20px'}}>
                                                                  <strong>Segurança: </strong> Crimes, vandalismo, áreas
                                                                  perigosas, acidentes de trânsito frequentes, falta de
                                                                  segurança em parques ou áreas públicas, etc.
                                                                </p>
                                                                <p style={{marginTop:'20px'}}>
                                                                  <strong>Serviços públicos: </strong>Problemas com
                                                                  serviços de transporte público, falta de acesso a
                                                                  serviços de saúde, educação, assistência social, etc.
                                                                </p>
                                                                <p style={{marginTop:'20px'}}>
                                                                  <strong>Questões sociais: </strong>Abandono de
                                                                  animais, mendicância, pessoas em situação de rua,
                                                                  necessidades específicas da comunidade, etc.
                                                                </p>
                                                                <p style={{marginTop:'20px'}}>
                                                                  <strong>Eventos especiais: </strong> Relatar eventos
                                                                  especiais, como festivais, eventos esportivos,
                                                                  reuniões comunitárias, etc.
                                                                </p>
                                                                <p style={{marginTop:'20px'}}>
                                                                  <strong>Reclamações sobre estabelecimentos comerciais:
                                                                  </strong> Relatar problemas com restaurantes, lojas,
                                                                  bares, etc.
                                                                </p>
                                                                <p style={{marginTop:'20px'}}>
                                                                  <strong>Problemas relacionados com o clima:
                                                                  </strong>Inundações, deslizamentos de terra, condições
                                                                  climáticas extremas, etc.
                                                                </p>
                                                                <p style={{marginTop:'20px'}}>
                                                                  <strong>Outras questões: </strong>Qualquer outra
                                                                  preocupação ou problema relevante para a comunidade
                                                                  local que os utilizadores desejem relatar.
                                                                </p>

                                                              </IonCardContent>
                                                              <IonButton className="buttone" onClick={()=>
                                                                setModalIsOpen(false)}>
                                                                Retroceder
                                                              </IonButton>
                                                            </IonCard>
                                                          </div>
                                                        </Modal>


                                                        <select
                                                  style={{
                                                    color: 'black',
                                                    fontSize: '16px',
                                                    backgroundColor: 'white',
                                                    marginTop: '10px',
                                                    borderColor: '#ccc',
                                                    borderWidth: '1px', // Definindo a largura da borda
                                                    borderStyle: 'solid', // Definindo o estilo da borda como sólido
                                                    borderRadius: '4px', // Definindo a curvatura dos cantos
                                                    padding: '8px', // Adicionando preenchimento interno para melhorar a aparência
                                                    width: '100%' // Definindo a largura do select
                                                  }}
                                                  value={tiposOcurrenciasSelecionada}
                                                  onChange={handletiposOcurrenciasChange}
                                                >
                                                  <option value="">Selecione o tipo de ocorrência</option>
                                                  {tiposOcurrencias && tiposOcurrencias.map((tipo: string, index: number) => (
                                                    <option key={index} value={tipo}>{tipo}</option>
                                                  ))}
                                                </select>
                                                      </div>
                                                    </div>
                                                    <div className="form-group">
                                                    <h5>Título:</h5>
                                                    <IonInput placeholder="  Insira um título" type="text" value={titulo} onIonChange={(e) => setTitulo(e.detail.value!)} 
                                                              style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '8px' }} />
                                                  </div>

                                                    <div className="form-group">
                                                      <h5>Descrição do problema:</h5>
                                                      <IonTextarea placeholder="Insira uma descrição" style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '8px' }} value={descricaoProblema} onIonChange={(e)=>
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
                                                          style={{ color: 'black', fontSize: '16px', backgroundColor: 'white', marginTop:'10px' }}>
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
                                                    <IonSearchbar style={{marginBottom:'21px' }} value={searchText} onIonInput={handleSearchTextChange}
                                                      placeholder="Procurar ocorrência" />
                                                <label htmlFor="freguesia" style={{marginLeft:'17px'}}>Filtrar por freguesia ou problema</label>
                                                <IonList>
                                                  <IonItem>
                                                      <IonSelect aria-label="Freguesias" placeholder="Selecione as freguesias" multiple={true} value={freguesiasSelecionadas} onIonChange={handleFreguesiasChange}>
                                                          {freguesias.sort((a, b) => a.localeCompare(b)).map((freguesia, index) => (
                                                              <IonSelectOption key={index} value={freguesia}>{freguesia}</IonSelectOption>
                                                          ))}
                                                      </IonSelect>
                                                  </IonItem>
                                              </IonList>
                                              <IonList>
                                              <IonItem>
                                                  <IonSelect placeholder="Selecione o problema" value={tiposOcorrenciasSelecionados} onIonChange={handleTiposOcorrenciasChange}>
                                                      <IonSelectOption value="">Nenhum</IonSelectOption> {/* Opção para desselecionar */}
                                                      {tiposOcurrencias.map((tipo, index) => (
                                                          <IonSelectOption key={index} value={tipo}>{tipo}</IonSelectOption>
                                                      ))}
                                                  </IonSelect>
                                              </IonItem>
                                          </IonList>
                                            <h1 style={{marginLeft:'13px'}}>Lista de ocorrências</h1>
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
                                                          <button onClick={handleOpenMaps} style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", textDecoration: "underline" }}>Abrir no Google Maps</button>


                                                          <p style={{ marginTop: "5px" }}>
                                                            <strong>Estado: </strong> {relatorioSelecionado.estado}
                                                          </p>
                                                          <p>
                                                            <IonIcon style={{ marginTop: "18px" }} icon={thumbsUp} />{""}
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
                                                          <p style={{ marginTop: "10px" }}><strong>Tipo: </strong>{relatorio.problema}</p>
                                                          <p><strong>Freguesia: </strong>{relatorio.localizacao.freguesia}</p>
                                                          <p>
                                                          <IonIcon style={{ marginTop: "18px" }} icon={thumbsUp} />
                                                          <span style={{ marginLeft: "5px" }}>{relatorio.likes}</span>
                                                            <IonIcon style={{ marginTop: "18px", marginLeft: "15px" }}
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
                                                        <IonButton color={relatorio.dislikeClicked ? "danger" : "light"
                                                          } onClick={(e)=> {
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