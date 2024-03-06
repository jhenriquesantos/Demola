import React, { useEffect, useState } from "react";
import {
  IonContent,
  IonPage,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonButtons,
  IonMenuButton,
  IonIcon,
  IonToolbar,
  IonRow,
  IonTitle,
  IonHeader,
  IonCard,
  IonCardContent,
  IonCardTitle,
  IonCardHeader,
} from "@ionic/react";
import { checkmark, close, ellipsisHorizontal } from "ionicons/icons";
import speaker from "../assets/undraw_candidate_ubwv.svg";
import "./css/promessas.css";
import "./css/toolbar.css";
import app from "./firebaseConfig";
import { getFirestore, collection, getDocs } from "firebase/firestore";

const Promessas: React.FC = () => {
  const [promises, setPromises] = useState<
    Array<{
      id: string;
      data: string;
      titulo: string;
      descricao: string;
      estado: string;
      completo: string;
      color: string;
    }>
  >([]);

  const [selectedPromise, setSelectedPromise] = useState<string | null>(null);

  const fetchPromises = async () => {
    try {
      const db = getFirestore(app);
      const promisesCollection = collection(db, "Compromissos");
      const promisesSnapshot = await getDocs(promisesCollection);

      const promisesData = promisesSnapshot.docs.map((doc) => {
        // Determine color based on the value of completo
        const color = doc.data().completo === "true" ? "success" : "danger";
        const estado =
          doc.data().completo === "true" ? "Concluído" : "Por resolver";

        return {
          id: doc.id,
          data: doc.data().data || "",
          titulo: doc.data().titulo || "",
          descricao: doc.data().descricao || "",
          estado: estado,
          completo: doc.data().completo || "",
          color: color,
        };
      });

      console.log("Promises from Firestore:", promisesData);
      setPromises(promisesData);
    } catch (error) {
      console.error("Error fetching promises:", error);
    }
  };

  useEffect(() => {
    fetchPromises();
  }, []); // Ensure this effect runs only once on component mount

  const handlePromiseClick = (id: string) => {
    setSelectedPromise((prevSelectedPromise) =>
      prevSelectedPromise === id ? null : id
    );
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

      <IonContent fullscreen className="ion-padding">
        <IonHeader class="ion-no-border">
          <IonToolbar>
            <IonTitle style={{ marginLeft: "-12px" }} size="large">
              <strong>Compromissos</strong>
            </IonTitle>
          </IonToolbar>
          <div className="ion-padding">
            <img src={speaker} className="image" />
            <p className="title">
              Compromissos feitos pelo candidato no início do mandato
            </p>
          </div>
        </IonHeader>

        <IonList style={{ marginTop: "20px" }}>
          {promises.map((promise) => (
            <React.Fragment key={promise.id}>
              <IonItem onClick={() => handlePromiseClick(promise.id)}>
                <IonLabel>{promise.titulo}</IonLabel>
                {promise.completo === "true" ? (
                  <IonButton disabled color="success">
                    <IonIcon icon={checkmark} />
                  </IonButton>
                ) : promise.estado === "Em execução" ? (
                  <IonButton disabled color="warning">
                    <IonIcon icon={ellipsisHorizontal} />
                  </IonButton>
                ) : (
                  <IonButton disabled color="danger">
                    <IonIcon icon={close} />
                  </IonButton>
                )}
              </IonItem>

              {selectedPromise === promise.id && (
                <IonCard>
                  <IonCardHeader>
                    <IonCardTitle>{promise.titulo}</IonCardTitle>
                  </IonCardHeader>
                  <IonCardContent>
                    {promise.descricao}
                    <IonRow style={{ marginTop: "5px" }}>
                      <strong style={{ marginRight: "5px" }}>Estado:</strong>
                      {promise.estado}
                    </IonRow>

                    <IonRow style={{ marginTop: "5px" }}>
                      <strong style={{ marginRight: "5px" }}>
                        Resolver até{" "}
                      </strong>{" "}
                      {promise.data}
                    </IonRow>
                  </IonCardContent>
                </IonCard>
              )}
            </React.Fragment>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Promessas;
