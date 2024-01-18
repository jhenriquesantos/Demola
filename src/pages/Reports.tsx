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
  IonInput,
  IonTextarea,
  IonButton,
  IonLabel,
  IonItem,
  IonImg,
  IonAlert,
  IonChip,
} from "@ionic/react";
import "leaflet/dist/leaflet.css";
import "./css/Reports.css";
import L from "leaflet"; // Import Leaflet library

const Reports: React.FC = () => {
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
    // Process the report submission logic here

    // Reset form fields and state variables
    setNome("");
    setEmail("");
    setDescricaoProblema("");
    setLocalizacao(null);
    setImagem(null);

    // Show the success alert
    setShowAlert(true);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Criar Ocorrência</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="form-group">
          <IonChip outline={true} className="campos">
            Nome
          </IonChip>
          <IonInput
            className="inputWithBorders"
            legacy
            type="text"
            value={nome}
            onIonChange={(e) => setNome(e.detail.value!)}
          />
        </div>

        <div className="form-group">
          <IonChip outline={true} className="campos">
            Email
          </IonChip>
          <IonInput
            className="inputWithBorders"
            legacy
            type="email"
            value={email}
            onIonChange={(e) => setEmail(e.detail.value!)}
          />
        </div>

        <div className="form-group">
          <IonChip outline={true} className="campos">
            Descrição do Problema
          </IonChip>
          <IonTextarea
            className="inputWithBorders"
            value={descricaoProblema}
            onIonChange={(e) => setDescricaoProblema(e.detail.value!)}
            rows={4}
          />
        </div>

        <div className="form-group">
          <label
            htmlFor="file-upload"
            className="custom-file-upload"
            style={{
              marginTop: "10px",
              backgroundColor: "rgb(148, 27, 12)",
              color: "white",
              padding: "10px",
              borderRadius: "5px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Escolher Imagem
            <input
              id="file-upload"
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
          </label>
        </div>

        <div className="form-group">
          <IonItem className="custom-form-item" lines="none">
            {imagem && (
              <IonImg
                src={URL.createObjectURL(imagem)}
                alt="Imagem do Relatório"
              />
            )}
          </IonItem>
        </div>

        <IonChip outline={true} className="campos">
          Localizacão
        </IonChip>

        <div>
          <MapContainer
            center={userPosition || mapCenter}
            zoom={mapZoom}
            style={{ height: "300px", width: "100%" }}
          >
            <TileLayer
              url="https://tile.thunderforest.com/landscape/{z}/{x}/{y}.png?apikey=2a5363446e19499299b9865b6141de34"
              attribution='&copy; <a href="https://www.thunderforest.com/">Thunderforest</a> contributors'
            />
            {/* Your other map components */}
            {localizacao && (
              <Marker
                position={localizacao}
                icon={L.divIcon({ className: "custom-marker", html: "📍" })}
              >
                <Popup>Localização selecionada</Popup>
              </Marker>
            )}
          </MapContainer>
        </div>

        <IonButton
          expand="full"
          onClick={submitReport}
          className="custom-button"
        >
          Enviar Relatório
        </IonButton>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={"Registro Efetuado com Sucesso"}
          message={"O relatório foi enviado com sucesso."}
          buttons={["OK"]}
        />
      </IonContent>
    </IonPage>
  );
};

export default Reports;
