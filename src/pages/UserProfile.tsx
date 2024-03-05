import React, { useState,useRef,useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Zoom from "react-medium-image-zoom";
import "./css/index.css";
import "./css/toolbar.css";
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';
import { query, orderBy, limit,deleteDoc } from 'firebase/firestore';
import "./css/Profile.css";
import "./css/toolbar.css";
import app from './firebaseConfig';
import {
IonButtons,IonFooter,
IonContent,IonSearchbar,
IonHeader,
IonMenuButton,
IonPage,IonList,IonItem,IonLabel,
IonTitle,
IonToolbar,IonThumbnail,IonGrid,
IonCardHeader,
IonCardTitle,IonAlert,
IonCardSubtitle,
IonCard,IonBackButton,
IonCardContent,
IonText,
IonRow, IonRefresher,
IonRefresherContent,
IonCol,IonImg,IonButton,
IonIcon,
} from "@ionic/react";
import { FaCamera } from 'react-icons/fa';

import {
heart,thumbsUp,thumbsDown,shareOutline,bookmark,bookmarkOutline,chevronDown,chevronUp,person,home,search,trash,notificationsOff,
notifications } from
'ionicons/icons';
import { useLocation, useHistory } from "react-router-dom";
import { getFirestore, collection, getDocs,where, doc,getDoc,setDoc,updateDoc,arrayRemove, } from 'firebase/firestore';
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL, StorageReference,getStorage } from 'firebase/storage';


interface Ocorrencia  {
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
const UserProfile: React.FC = () => {
const [userName, setUserName] = useState<string | null>(null);

    const [userEmail, setuserEmail] = useState<string | null>(null);
        const [userNIF, setuserNIF] = useState<string | null>(null);
            const [userFoto, setuserFoto] = useState<string | null>(null);
            const [relatorioSelecionado, setRelatorioSelecionado] =  useState<Ocorrencia | null>(null);
                const [isNewsExpanded, setIsNewsExpanded] = useState(false);
                const [isOcorrenciasExpanded, setisOcorrenciasExpanded] = useState(false);
                const [isEventsExpanded, setIsEventsExpanded] = useState(false);
                const auth = getAuth(); // Initialize Firebase auth
                const [savedNews, setSavedNews] = useState<any[]>([]);
                    const [savedEvents, setEvents] = useState<any[]>([]);
                        const [notificationOn, setNotificationOn] = useState(true);
                        const [isExpanded, setIsExpanded] = useState(false);

                        // Função para buscar e definir as notícias guardadas
                        const sliderSettings = {
                        dots: true,
                        infinite: true,
                        speed: 500,
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        arrows: true, // Adicione esta linha para mostrar as setas

                    };
                        /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////INFROMACAONoticiaGuardaDAS
                     
                                    
                    useEffect(() => {
                            const fetchSavedNews = async () => {
                            const user = auth.currentUser; // Obtenha o usuário atualmente autenticado

                            if (user) {
                            const userEmail = user.email; // Obtenha o email do usuário

                            try {
                            const firestore = getFirestore(app); // Obtenha a instância do Firestore

                            // Consulte o Firestore para encontrar o usuário com base no email
                            const usersCollectionRef = collection(firestore, "Utilizadores");
                            const querySnapshot = await getDocs(query(usersCollectionRef, where("email", "==",
                            userEmail)));

                            if (!querySnapshot.empty) {
                            // Se o usuário for encontrado, obtenha os dados do primeiro documento
                            const userData = querySnapshot.docs[0].data();
                            const newsIds = userData.noticiasGuardadas || []; // IDs das notícias guardadas pelo usuário

                            // Array para armazenar as notícias completas
                            const newsData = [];

                            // Busque as informações de cada notícia guardada
                            for (const newsId of newsIds) {
                            const newsRef = doc(firestore, "Noticias", newsId);
                            const newsSnapshot = await getDoc(newsRef);

                            if (newsSnapshot.exists()) {
                            newsData.push(newsSnapshot.data());
                            } else {
                            console.log(`Notícia com ID ${newsId} não encontrada.`);
                            }
                            }

                            // Defina as notícias completas no estado
                            setSavedNews(newsData);
                            } else {
                            console.log("Usuário não encontrado com o email fornecido.");
                            }
                            } catch (error) {
                            console.error("Erro ao buscar notícias guardadas:", error);
                            }
                            }
                            };

                            fetchSavedNews(); // Chame a função para buscar as notícias quando o componente montar
                            }, [auth]);

                            const handleRemoveFromSavedNews = async (index: number) => {
                                try {
                                    const user = auth.currentUser;
                                    if (user) {
                                        const userEmail = user.email;
                                        const firestore = getFirestore(app); // Obtenha a instância do Firestore
                            
                                        // Consulte o Firestore para encontrar o usuário com base no email
                                        const usersCollectionRef = collection(firestore, "Utilizadores");
                                        const querySnapshot = await getDocs(query(usersCollectionRef, where("email", "==", userEmail)));
                            
                                        if (!querySnapshot.empty) {
                                            // Se o usuário for encontrado, obtenha o ID do documento
                                            const userDocRef = querySnapshot.docs[0].ref;
                            
                                            // Remova o ID da notícia do array de notícias guardadas no documento do usuário
                                            const userDocSnapshot = await getDoc(userDocRef);
                                            if (userDocSnapshot.exists()) {
                                                const userData = userDocSnapshot.data();
                                                const savedNewsIds = userData.noticiasGuardadas || [];
                                                const updatedSavedNewsIds = savedNewsIds.filter((id: string, idx: number) => idx !== index);
                                                await updateDoc(userDocRef, { noticiasGuardadas: updatedSavedNewsIds });
                                                handleNoticias();
                                                
                                                console.log(`Notícia na posição ${index} removida da lista de notícias guardadas.`);
                                            } else {
                                                console.log("Documento do usuário não encontrado.");
                                            }
                            
                                            // Atualize o estado para refletir a remoção da notícia da lista de notícias guardadas
                                            setSavedNews(savedNews.filter((_, idx) => idx !== index));
                                        } else {
                                            console.log("Usuário não encontrado com o email fornecido.");
                                        }
                                    }
                                } catch (error) {
                                    console.error("Erro ao remover notícia das notícias guardadas:", error);
                                }
                            };
                            ///////////////////////////////////////////////////////////InformacaoOcorrencias
                          
                            const [userOcorrencias, setUserOcorrencias] = useState<Ocorrencia[]>([]);
                            useEffect(() => {
                                console.log("Iniciando busca por ocorrências do usuário...");
                                
                                const fetchUserOcorrencias = async (): Promise<void> => {
                                    const user = auth.currentUser;
                                    if (user) {
                                        const userEmail = user.email;
                                        try {
                                            const firestore = getFirestore();
                                            const ocorrenciasCollectionRef = collection(firestore, "Ocorrencias");
                                            const ocorrenciasQuerySnapshot = await getDocs(query(ocorrenciasCollectionRef, where("Email", "==", userEmail)));
                                            const userOcorrencias: Ocorrencia[] = []; // Definindo explicitamente o tipo aqui
                                            ocorrenciasQuerySnapshot.forEach((doc) => {
                                                const ocorrenciaData = doc.data(); // Obtendo os dados do documento
                                                const localizacao = ocorrenciaData.Localizacao || {}; // Verificando se 'Localizacao' está definido
                                
                                                userOcorrencias.push({
                                                    id: doc.id,
                                                    titulo: ocorrenciaData.Titulo || "",
                                                    problema: ocorrenciaData.Problema || "",
                                                    descricao: ocorrenciaData.Descricao || "",
                                                    imagem: ocorrenciaData.Imagem || "",
                                                    data: ocorrenciaData.Data || "",
                                                    localizacao: {
                                                        codigoPostal: localizacao.codigoPostal || "",
                                                        freguesia: localizacao.freguesia || "",
                                                        streetName: localizacao.streetName || "",
                                                        latitude: localizacao.latitude || "",
                                                        longitude: localizacao.longitude || "",
                                                    },
                                                    estado: ocorrenciaData.Estado || "",
                                                    likes: ocorrenciaData.likes || 0,
                                                    dislikes: ocorrenciaData.dislikes || 0,
                                                    likeClicked: false,
                                                    dislikeClicked: false,
                                                });
                                            });
                                            setUserOcorrencias(userOcorrencias);
                                            console.log("Ocorrências do usuário:", userOcorrencias);
                                        } catch (error) {
                                            console.error("Erro ao consultar ocorrências do usuário:", error);
                                        }
                                    } else {
                                        console.log("Usuário não autenticado.");
                                    }
                                };
                                    
                            
                                
                                
                                fetchUserOcorrencias();
                            }, [auth]);
                            
                            
                            /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////InformacaoEventos
                            useEffect(() => {
                            const fetchSavedEvents = async () => {
                            const user = auth.currentUser; // Obtenha o usuário atualmente autenticado

                            if (user) {
                            const userEmail = user.email; // Obtenha o email do usuário

                            try {
                            const firestore = getFirestore(app); // Obtenha a instância do Firestore

                            // Consulte o Firestore para encontrar o usuário com base no email
                            const usersCollectionRef = collection(firestore, "Utilizadores");
                            const querySnapshot = await getDocs(query(usersCollectionRef, where("email", "==",
                            userEmail)));

                            if (!querySnapshot.empty) {
                            // Se o usuário for encontrado, obtenha os dados do primeiro documento
                            const userData = querySnapshot.docs[0].data();
                            const eventosIds = userData.EventosGuardados || []; // IDs dos eventos guardados pelo usuário
                            const eventosData = [];

                            // Busque as informações de cada evento guardado
                            for (const eventId of eventosIds) {
                            const eventRef = doc(firestore, "Eventos", eventId);
                            const eventSnapshot = await getDoc(eventRef);

                            if (eventSnapshot.exists()) {
                            // Adicione a propriedade 'id' ao objeto de evento com o ID do evento
                            const eventData = { id: eventId, ...eventSnapshot.data() };
                            eventosData.push(eventData);
                            } else {
                            console.log(`Evento com ID ${eventId} não encontrado.`);
                            }
                            }

                            // Defina os eventos completos no estado
                            setEvents(eventosData);
                            } else {
                            console.log("Usuário não encontrado com o email fornecido.");
                            }
                            } catch (error) {
                            console.error("Erro ao buscar eventos guardados:", error);
                            }
                            }
                            };

                            fetchSavedEvents(); // Chame a função para buscar os eventos quando o componente montar
                            }, [auth]);
                            const handleDeleteEvent = async (eventId: string) => {
                            console.log("Evento a ser deletado:", eventId);
                            try {
                            const firestore = getFirestore(app);

                            // Remova o ID do evento do array EventosGuardados no documento do usuário
                            const user = auth.currentUser;
                            if (user) {
                            const userEmail = user.email;
                            const userDocRef = doc(collection(firestore, "Utilizadores"), userEmail || "");
                            const userDocSnapshot = await getDoc(userDocRef);
                            if (userDocSnapshot.exists()) {
                            const userData = userDocSnapshot.data();
                            const eventosGuardados = userData.EventosGuardados || [];
                            const updatedEventosGuardados = eventosGuardados.filter((id: string) => id !== eventId);


                            // Atualize o campo EventosGuardados no documento do usuário com arrayRemove
                            await updateDoc(userDocRef, { EventosGuardados: arrayRemove(eventId) });

                            console.log(`Evento com ID ${eventId} removido do array EventosGuardados do usuário com
                            e-mail
                            ${userEmail}`);
                            }
                            }

                            // Atualize o estado de savedEvents removendo o evento correspondente
                            setEvents(savedEvents.filter(event => event.id !== eventId));
                            } catch (error) {
                            console.error("Erro ao deletar evento:", error);
                            }
                            };
                            /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////INFROMACAOPERFIL
                            useEffect(() => {
                            const firestore = getFirestore(app);

                            const unsubscribe = onAuthStateChanged(auth, async (user) => {
                            if (user) {
                            const userEmail = user.email;



                            // Use the email to query the Utilizadores table to get the user's name
                            const usersCollectionRef = collection(firestore, "Utilizadores");
                            const querySnapshot = await getDocs(query(usersCollectionRef, where("email", "==",
                            userEmail)));

                            if (!querySnapshot.empty) {
                            // User with the given email was found in the Utilizadores table
                            const userData = querySnapshot.docs[0].data();
                            const userNameFromFirestore = userData?.nome || null;
                            const userFotoFromFirestore = userData?.imagem || null;
                            const userEmailFromFirestore = userData?.email || null;
                            const userNIFFromFirestore = userData?.nif || null;// Ensure nome exists in userData
                            setUserName(userNameFromFirestore);
                            setuserEmail(userEmailFromFirestore);
                            setuserNIF(userNIFFromFirestore);
                            setuserFoto(userFotoFromFirestore);
                            }
                            }
                            });
                            
                            return () => unsubscribe();
                            }, [auth]);


                            const toggleNotification = () => {
                            setNotificationOn(!notificationOn);
                            };


                            ////////////////logout

                            const history = useHistory();

                            const [showAlert, setShowAlert] = useState(false);
                            const [showAlertPerfil, setShowAlertPerfil] = useState(false);
                            const [showAlertNoticias, setShowAlertNoticias] = useState(false);
                            
                            const handleLogout = async () => {
                            setShowAlert(true);
                            };
                            const handleNoticias = async () => {
                                setShowAlertNoticias(true);
                            };
                            const handleConfirmLogout = async () => {
                            setShowAlert(false);
                            try {
                            await signOut(auth);
                            // Redirecionar para a página de login após o logout
                            history.push('/Login');
                            console.log("Logout realizado com sucesso.");
                            } catch (error) {
                            // Verificar o tipo de erro
                            if (error instanceof Error) {
                            console.error("Erro durante o logout:", error.message);
                            } else {
                            console.error("Erro desconhecido durante o logout.");
                            }
                            }
                            };

                            const handleCancelLogout = () => {
                            setShowAlert(false);
                            console.log("Continuando na página.");
                            };
                            ////////////////////fotoperfil

                             const storage = getStorage();
                        const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>, userEmail: string) => {
                            const imageFile = event.target.files?.[0];
                            if (!imageFile) return;
                        
                            const storageRef: StorageReference = ref(storage, `Utilizadores/${imageFile.name}`);
                        
                            try {
                                await uploadBytes(storageRef, imageFile);
                                const imageUrl: string = await getDownloadURL(storageRef);
                                setuserFoto(imageUrl);
                            
                                const firestore = getFirestore(app);
                            
                                // Buscar o documento do usuário com base no e-mail
                                const usersCollectionRef = collection(firestore, "Utilizadores");
                                const querySnapshot = await getDocs(query(usersCollectionRef, where("email", "==", userEmail)));
                            
                                if (!querySnapshot.empty) {
                                    // Se o usuário for encontrado, atualizar o documento com a nova imagem
                                    const userDoc = querySnapshot.docs[0];
                                    const userId = userDoc.id;
                                    const userDocRef = doc(usersCollectionRef, userId);
                                    await updateDoc(userDocRef, { imagem: imageUrl });
                            
                                    setShowAlertPerfil(true); // Defina o estado para mostrar o alerta
                                    console.log("Imagem do perfil atualizada com sucesso.");
                                } else {
                                    console.log("Usuário não encontrado com o e-mail fornecido:", userEmail);
                                }
                            } catch (error) {
                                console.error("Erro ao atualizar a imagem do perfil:", error);
                            }
                            
                        };

                            return (
                            <IonPage>
                                <IonHeader class="ion-no-border">
                                    <IonToolbar>
                                        <IonButtons slot="start">
                                            <IonBackButton defaultHref="/Index" color="dark" />
                                        </IonButtons>
                                    </IonToolbar>
                                </IonHeader>

                                <IonContent fullscreen className="ion-padding" style={{ backgroundColor: '#ab9037' }}>


                                    <IonCard style={{ margin: '0px', borderRadius: '30px' }}>
                                        <IonCardContent>
                                            <IonRow className="ion-justify-content-center" style={{ marginTop: '5px' }}>
                                                <IonLabel style={{ marginTop: '10px' }}>
                                                    <IonText>
                                                        <h1 style={{ margin: '0' }}><strong>Perfil</strong></h1>
                                                    </IonText>
                                                </IonLabel>
                                            </IonRow>

                                            <IonRow className="ion-justify-content-center"
                                                style={{ display: 'flex', alignItems: 'center', marginTop: '15px' }}>
                                                <div style={{  
                                                borderRadius: '100%', 
                                                overflow: 'hidden', 
                                                width: '120px', 
                                                height: '120px', 
                                                display: 'flex', 
                                                flexDirection: 'column', // Adicionamos flexDirection para colocar a imagem e o ícone na coluna
                                                justifyContent: 'center', 
                                                alignItems: 'center' 
                                            }}>
                                                    <img src={userFoto || 'placeholder-image-url' } alt="User Thumbnail"
                                                        style={{ 
                                                    maxWidth: '100%', 
                                                    maxHeight: '100%', 
                                                    objectFit: 'cover' 
                                                }} />

                                                </div>
                                                <label htmlFor="fileInput">
                                                    <FaCamera style={{ marginTop: '5px', cursor: 'pointer' }} />
                                                    <input id="fileInput" type="file" accept="image/*"
                                                        style={{ display: 'none' }} onChange={(event)=> userEmail &&
                                                    handleImageChange(event, userEmail)}
                                                    />
                                                </label>


                                            </IonRow>

                                            <IonRow className="ion-justify-content-center"
                                                style={{ marginTop: '15px' }}>
                                                <IonLabel>
                                                    <IonText>
                                                        <h2 style={{ margin: '0' }}>{userName}</h2>
                                                    </IonText>
                                                </IonLabel>
                                            </IonRow>

                                            <IonRow className="ion-justify-content-center" style={{ marginTop: '5px' }}>
                                                <IonLabel>
                                                    <IonText>
                                                        <h3 style={{ margin: '0' }}>{userNIF}</h3>
                                                    </IonText>
                                                </IonLabel>
                                            </IonRow>





                                            <IonCard style={{ marginTop: '50px' }}>
                                                <IonCardHeader>
                                                    <IonRow
                                                        style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #ccc', marginTop: '20px' }}
                                                        onClick={()=> setIsNewsExpanded(!isNewsExpanded)}>
                                                        <IonCardTitle style={{ marginBottom: '20px' }}>Notícias
                                                            guardadas
                                                        </IonCardTitle>
                                                        <div style={{ marginLeft: 'auto' }}>
                                                            <IonIcon icon={isNewsExpanded ? chevronUp : chevronDown} />
                                                        </div>
                                                    </IonRow>
                                                    {isNewsExpanded && savedNews.map((news, index) => (
                                                    <IonCard key={index}>
                                                        <IonCardHeader>
                                                            <IonCardTitle>{news.titulo}</IonCardTitle>
                                                        </IonCardHeader>
                                                        <IonCardContent style={{ marginBottom: '10px' }}>
                                                            {Array.isArray(news.imagem) && news.imagem.length > 1 ? (
                                                                <Slider {...sliderSettings}>
                                                                    {news.imagem.map((image: string, imageIndex: number) => (
                                                                        <Zoom key={imageIndex}>
                                                                            <div className="slider-card">
                                                                                <img src={image} alt={news.title} style={{ width: "100%", height: "100%" }} />
                                                                            </div>
                                                                        </Zoom>
                                                                    ))}
                                                                </Slider>
                                                            ) : (
                                                                <div className="single-image">
                                                                    {/* Render a single image without the Slider */}
                                                                    <Zoom>
                                                                        <div className="slider-card">
                                                                            <img src={news.imagem[0]} alt={news.title} style={{ width: "100%", height: "100%" }} />
                                                                        </div>
                                                                    </Zoom>
                                                                </div>
                                                            )}
                                                            <IonRow  style={{ display: 'flex', justifyContent: 'flex-end', position: 'relative', top: '12px', right: '8px', }}>
                                                            <div>
                                                            <IonButtons slot="end" className="bookmark-button" aria-label="Favorite" onClick={() => handleRemoveFromSavedNews(index)}>

                                                                <IonIcon icon={bookmark} style={{
                                                                    color: 'black',
                                                                    fontSize: '24px',
                                                                }} />
                                                            </IonButtons>
                                                        </div></IonRow>
                                                        </IonCardContent>
                                                    </IonCard>
                                                    ))}

                                                    <IonRow
                                                        style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #ccc',marginTop: '20px' }}  onClick={()=> setisOcorrenciasExpanded(!isOcorrenciasExpanded)}>
                                                        <IonCardTitle style={{ marginBottom:'20px' }}>Ocorrências
                                                            realizadas
                                                        </IonCardTitle>
                                                        <div style={{ marginLeft: 'auto' }}>
                                                        <IonIcon icon={isOcorrenciasExpanded ? chevronUp :
                                                                chevronDown} />
                                                        </div>
                                                    </IonRow>
                                                    {isOcorrenciasExpanded && (
                                                    <>
                                                        {!relatorioSelecionado && (
                                                            <IonList>
                                                                {userOcorrencias.map((ocorrencia, index) => (
                                                                    <IonItem key={ocorrencia.id} onClick={() => setRelatorioSelecionado(ocorrencia)}>
                                                                        <IonLabel>
                                                                            <h2>{ocorrencia.titulo}</h2>
                                                                            <p style={{ marginTop: "10px" }}><strong>Tipo: </strong>{ocorrencia.problema}</p>
                                                                            <p><strong>Freguesia: </strong>{ocorrencia.localizacao.freguesia}</p>
                                                                            {/* Adicione mais informações conforme necessário */}
                                                                        </IonLabel>
                                                                    </IonItem>
                                                                ))}
                                                            </IonList>
                                                        )}

                                                        {relatorioSelecionado && (
                                                            <>
                                                                {/* Renderizar detalhes do relatório */}
                                                                <IonCard>
                                                                    <IonCardHeader>
                                                                        <IonCardTitle>{relatorioSelecionado.titulo}</IonCardTitle>
                                                                        <IonCardSubtitle style={{ marginLeft: "0px" }}>
                                                                            {relatorioSelecionado.problema}
                                                                        </IonCardSubtitle>
                                                                    </IonCardHeader>
                                                                    <IonCardContent>
                                                                        <p>{relatorioSelecionado.descricao}</p>
                                                                        <IonImg style={{ marginTop: "18px" }} src={relatorioSelecionado.imagem} alt={`Imagem do ${relatorioSelecionado.titulo}`} />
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
                                                                            <IonIcon style={{ marginTop: "18px" }} icon={thumbsUp} />{""}
                                                                            {relatorioSelecionado.likes}{" "}
                                                                            <IonIcon style={{ marginTop: "18px", marginLeft: "8px" }} icon={thumbsDown} />{" "}
                                                                            {relatorioSelecionado.dislikes}
                                                                        </p>
                                                                    </IonCardContent>
                                                                </IonCard>

                                                                <IonButton className="ion-margin" onClick={() => setRelatorioSelecionado(null)}>
                                                                    Fechar detalhes
                                                                </IonButton>
                                                            </>
                                                        )}
                                                    </>
                                                )}

                                                       
                                                    <IonRow
                                                        style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #ccc', marginTop: '20px' }}
                                                        onClick={()=> setIsEventsExpanded(!isEventsExpanded)}>
                                                        <IonCardTitle style={{ marginBottom: '20px' }}>Eventos guardados
                                                        </IonCardTitle>
                                                        <div style={{ marginLeft: 'auto' }}>
                                                            <IonIcon icon={isEventsExpanded ? chevronUp :
                                                                chevronDown} />
                                                        </div>
                                                    </IonRow>
                                                   
                                                    {isEventsExpanded && (
                                                    <IonList>

                                                        {savedEvents.map((event, index) => (
                                                        <IonGrid key={index}>
                                                            <IonRow id={event.id}>
                                                                <IonCol size="8">
                                                                    <IonRow><strong>{event.Nome}</strong></IonRow>
                                                                    <IonRow>{event.Data} - {event.Horario}</IonRow>
                                                                </IonCol>

                                                                <IonCol size="1" onClick={toggleNotification}>
                                                                    <IonIcon icon={notificationOn ? notifications :
                                                                        notificationsOff} style={{ color: 'black' }}
                                                                        size="large" />
                                                                </IonCol>
                                                                <IonCol size="1">

                                                                </IonCol>
                                                                <IonCol size="1">
                                                                    <IonIcon style={{ color: 'red' }} size="large"
                                                                        icon={trash} onClick={()=> {
                                                                        console.log("ID do evento:", event.id);
                                                                        handleDeleteEvent(event.id);
                                                                        }}></IonIcon>
                                                                </IonCol>
                                                            </IonRow>

                                                        </IonGrid>
                                                        ))}
                                                    </IonList>
                                                    )}


                                                </IonCardHeader>
                                            </IonCard>

                                            <div>
                                                <h4 style={{ marginTop: '30px', marginLeft: '15px', marginBottom: '15px' }}
                                                    onClick={handleLogout}>
                                                    Terminar sessão
                                                </h4>
                                                <IonAlert isOpen={showAlert} onDidDismiss={()=> setShowAlert(false)}
                                                    header="Aviso"
                                                    message="Tem certeza que deseja terminar a sessão?"
                                                    buttons={[
                                                    {
                                                    text: 'Cancelar',
                                                    role: 'cancel',
                                                    handler: handleCancelLogout
                                                    },
                                                    {
                                                    text: 'OK',
                                                    handler: handleConfirmLogout
                                                    }
                                                    ]}
                                                    />
                                            </div>
                                        </IonCardContent>
                                    </IonCard>
                                    <IonAlert 
                                        isOpen={showAlertPerfil} 
                                        onDidDismiss={() => setShowAlertPerfil(false)}
                                        header="Aviso"
                                        message="A imagem foi alterada com sucesso."
                                        buttons={[
                                            {
                                                text: 'OK',
                                                handler: () => {
                                                    // Aqui você pode adicionar qualquer lógica adicional que desejar 
                                                    // após o usuário clicar em OK
                                                }
                                            }
                                        ]}/>
                                         <IonAlert 
                                        isOpen={showAlertNoticias} 
                                        onDidDismiss={() => setShowAlertNoticias(false)}
                                        header="Aviso"
                                        message="Notícia removida com sucesso"
                                        buttons={[
                                            {
                                                text: 'OK',
                                                handler: () => {
                                                    // Aqui você pode adicionar qualquer lógica adicional que desejar 
                                                    // após o usuário clicar em OK
                                                }
                                            }
                                        ]}/>
                                </IonContent>

                            </IonPage>
                            );
                            };

                            export default UserProfile;