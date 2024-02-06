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
import { getFirestore, collection, getDocs,where } from 'firebase/firestore';
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";

const UserProfile: React.FC = () => {
const [userName, setUserName] = useState<string | null>(null);
    const [userEmail, setuserEmail] = useState<string | null>(null);
        const [userNIF, setuserNIF] = useState<string | null>(null);
            const [userFoto, setuserFoto] = useState<string | null>(null);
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
                                            style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #ccc',marginTop: '20px' }}>
                                            <IonCardTitle style={{ marginBottom:'20px' }}>Notícias guardadas</IonCardTitle>
                                            <div style={{ marginLeft: 'auto' }}>
                                                <IonIcon icon={chevronDown} />
                                            </div>
                                        </IonRow>
                                        <IonRow  style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #ccc',marginTop: '20px' }}>
                                        <IonCardTitle style={{ marginBottom:'20px' }}>Ocurrências realizadas</IonCardTitle>
                                            <div style={{ marginLeft: 'auto' }}>
                                                <IonIcon icon={chevronDown} />
                                            </div>
                                        </IonRow>
                                        <IonRow
                                            style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #ccc',marginTop: '20px' }}>
                                            <IonCardTitle style={{ marginBottom:'20px' }}>Eventos</IonCardTitle>
                                            <div style={{ marginLeft: 'auto' }}>
                                                <IonIcon icon={chevronDown} />
                                            </div>
                                        </IonRow>
                                    </IonCardHeader>
                                </IonCard>


                            </IonCardContent>
                        </IonCard>
                    </IonContent>

                </IonPage>
                );
                };

                export default UserProfile;