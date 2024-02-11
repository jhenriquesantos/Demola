import React, { useState,useRef,useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Zoom from "react-medium-image-zoom";
import "./css/index.css";
import "./css/toolbar.css";
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';
import { query, orderBy, limit } from 'firebase/firestore';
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
IonToolbar,IonThumbnail,
IonCardHeader,
IonCardTitle,
IonCardSubtitle,
IonCard,IonBackButton,
IonCardContent,
IonText,
IonRow,
IonCol,
IonIcon,
} from "@ionic/react";
import { heart,heartOutline,share,shareOutline,bookmark,bookmarkOutline,chevronDown,chevronUp,person,home,search } from
'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { getFirestore, collection, getDocs,where, doc,getDoc } from 'firebase/firestore';
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";

const UserProfile: React.FC = () => {
const [userName, setUserName] = useState<string | null>(null);
    const [userEmail, setuserEmail] = useState<string | null>(null);
        const [userNIF, setuserNIF] = useState<string | null>(null);
            const [userFoto, setuserFoto] = useState<string | null>(null);
            const [isNewsExpanded, setIsNewsExpanded] = useState(false);
const [isEventsExpanded, setIsEventsExpanded] = useState(false);
                const auth = getAuth(); // Initialize Firebase auth
                const [savedNews, setSavedNews] = useState<any[]>([]);
                const [savedEvents, setEvents] = useState<any[]>([]);
                    const [isExpanded, setIsExpanded] = useState(false);
                    // Função para buscar e definir as notícias guardadas
                    const sliderSettings = {
                    dots: true,
                    infinite: true,
                    speed: 500,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: true, // Adicione esta linha para mostrar as setas


                    /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////INFROMACAO noticias guardaDAS
                    };
                    useEffect(() => {
                    const fetchSavedNews = async () => {
                    const user = auth.currentUser; // Obtenha o usuário atualmente autenticado

                    if (user) {
                    const userEmail = user.email; // Obtenha o email do usuário

                    try {
                    const firestore = getFirestore(app); // Obtenha a instância do Firestore

                    // Consulte o Firestore para encontrar o usuário com base no email
                    const usersCollectionRef = collection(firestore, "Utilizadores");
                    const querySnapshot = await getDocs(query(usersCollectionRef, where("email", "==", userEmail)));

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

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////Informacao eventos
                        useEffect(() => {
                            const fetchSavedEvents = async () => {
                            const user = auth.currentUser; // Obtenha o usuário atualmente autenticado
                        
                            if (user) {
                                const userEmail = user.email; // Obtenha o email do usuário
                        
                                try {
                                const firestore = getFirestore(app); // Obtenha a instância do Firestore
                        
                                // Consulte o Firestore para encontrar o usuário com base no email
                                const usersCollectionRef = collection(firestore, "Utilizadores");
                                const querySnapshot = await getDocs(query(usersCollectionRef, where("email", "==", userEmail)));
                        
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
                                        eventosData.push(eventSnapshot.data());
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
                        

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////INFROMACAO PERFIL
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
                                        <div
                                            style={{  borderRadius: '100%', overflow: 'hidden', width: '120px', height: '120px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                            <img src={userFoto || 'placeholder-image-url' } alt="User Thumbnail"
                                                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'cover' }} />
                                        </div>
                                    </IonRow>

                                    <IonRow className="ion-justify-content-center" style={{ marginTop: '15px' }}>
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
                                            onClick={() => setIsNewsExpanded(!isNewsExpanded)}>
                                            <IonCardTitle style={{ marginBottom: '20px' }}>Notícias guardadas</IonCardTitle>
                                            <div style={{ marginLeft: 'auto' }}>
                                                <IonIcon icon={isNewsExpanded ? chevronUp : chevronDown} />
                                            </div>
                                        </IonRow>
                                            {isNewsExpanded  && savedNews.map((news, index) => (
                                            <IonCard key={index}>
                                                <IonCardHeader>
                                                    <IonCardTitle>{news.titulo}</IonCardTitle>
                                                </IonCardHeader>
                                                <IonCardContent>
                                                    {Array.isArray(news.imagem) && news.imagem.length > 1 ? (
                                                    <Slider {...sliderSettings}>
                                                        {news.imagem.map((image: string, imageIndex: number) => (
                                                        <Zoom key={imageIndex}>
                                                            <div className="slider-card">
                                                                <img src={image} alt={news.title}
                                                                    style={{ width: "100%", height: "100%" }} />
                                                            </div>
                                                        </Zoom>
                                                        ))}
                                                    </Slider>
                                                    ) : (
                                                    <div className="single-image">
                                                        {/* Render a single image without the Slider */}
                                                        <Zoom>
                                                            <div className="slider-card">
                                                                <img src={news.imagem[0]} alt={news.title}
                                                                    style={{ width: "100%", height: "100%" }} />
                                                            </div>
                                                        </Zoom>
                                                    </div>
                                                    )}
                                                </IonCardContent>
                                            </IonCard>
                                            ))}

                                            <IonRow
                                                style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #ccc',marginTop: '20px' }}>
                                                <IonCardTitle style={{ marginBottom:'20px' }}>Ocurrências realizadas
                                                </IonCardTitle>
                                                <div style={{ marginLeft: 'auto' }}>
                                                    <IonIcon icon={chevronDown} />
                                                </div>
                                            </IonRow>
                                            <IonRow
                                            style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #ccc', marginTop: '20px' }}
                                            onClick={() => setIsEventsExpanded(!isEventsExpanded)}>
                                            <IonCardTitle style={{ marginBottom: '20px' }}>Eventos guardados</IonCardTitle>
                                            <div style={{ marginLeft: 'auto' }}>
                                                <IonIcon icon={isEventsExpanded ? chevronUp : chevronDown} />
                                            </div>
                                        </IonRow>
                                             {isEventsExpanded && (
                                                <IonList>
                                                    {savedEvents.map((event, index) => (
                                                        <IonItem key={index}>
                                                            <IonLabel>
                                                                <h2>{event.Nome}</h2>
                                                                {/* Adicione outros detalhes do evento aqui */}
                                                            </IonLabel>
                                                        </IonItem>
                                                    ))}
                                                </IonList>
                                            )}

                                        </IonCardHeader>
                                    </IonCard>


                                </IonCardContent>
                            </IonCard>

                        </IonContent>

                    </IonPage>
                    );
                    };

                    export default UserProfile;