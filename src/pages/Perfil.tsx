import React, { useState, useEffect } from 'react';
import {
IonContent,
IonHeader,
IonPage,
IonTitle,
IonToolbar,
IonThumbnail,
IonLabel,
IonText,
IonList,
IonItem,
IonIcon,
IonButtons,
IonMenuButton,
} from '@ionic/react';
import { getFirestore, collection, getDocs, where, query } from 'firebase/firestore';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import app from './firebaseConfig';

const Perfil: React.FC = () => {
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
                    <IonHeader>
                        <IonToolbar>
                            <IonButtons slot="start">
                                <IonMenuButton />
                            </IonButtons>
                            <IonTitle>Perfil</IonTitle>
                        </IonToolbar>
                    </IonHeader>

                    <IonContent className="ion-padding">
                        <IonList>
                            <IonItem>
                                <IonThumbnail slot="start">
                                    <img src={userFoto || 'placeholder-image-url' } alt="User Thumbnail" />
                                </IonThumbnail>
                                <IonLabel>
                                    <IonText>
                                        <h2>{userName || 'Nome do Usuário'}</h2>
                                    </IonText>
                                </IonLabel>
                            </IonItem>
                            {/* Add additional parameters below */}
                            <IonItem>
                                <IonIcon slot="start" name="mail" />
                                <IonLabel>{userEmail}</IonLabel>
                            </IonItem>
                            <IonItem>
                                <IonIcon slot="start" name="location" />
                                <IonLabel>Localização: Algum lugar</IonLabel>
                            </IonItem>
                            {/* Add more parameters as needed */}
                        </IonList>
                    </IonContent>
                </IonPage>
                );
                };

                export default Perfil;