import React, { useState, useEffect } from 'react';
import { Plugins } from '@capacitor/core';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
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
  IonAlert,
  IonImg,
} from '@ionic/react';
import 'leaflet/dist/leaflet.css';

const { Geolocation } = Plugins;

const Reports: React.FC = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [descricaoProblema, setDescricaoProblema] = useState('');
  const [localizacao, setLocalizacao] = useState<[number, number] | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([41.6932, -8.8329]); // Default to Viana do Castelo
  const [mapZoom, setMapZoom] = useState(13);
  const [imagem, setImagem] = useState<File | null>(null);
  const [showAlert, setShowAlert] = useState(false);
  const [userPosition, setUserPosition] = useState<[number, number] | null>(null);

 

  const handleMapClick = (e: any) => {
    setLocalizacao([e.latlng.lat, e.latlng.lng]);
  };

  const handleNomeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNome(e.target.value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleDescricaoProblemaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescricaoProblema(e.target.value);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setImagem(files[0]);
    }
  };

  const submitReport = () => {
    // Lógica de envio ou manipulação de dados
    // ...

    // Exibir alerta de sucesso
    setShowAlert(true);
  };

  
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Relatórios</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonLabel>Nome</IonLabel>
        <IonInput type="text" value={nome} /*onChange={handleNomeChange}*/></IonInput>

        <IonLabel>Email</IonLabel>
        <IonInput type="email" value={email} /*onChange={handleEmailChange}*/></IonInput>

        <IonLabel>Descrição do Problema</IonLabel>
        <IonTextarea value={descricaoProblema} /*onChange={handleDescricaoProblemaChange}*/></IonTextarea>
        <IonLabel>Imagem:</IonLabel>
        <IonItem>
            <label htmlFor="file-upload" className="custom-file-upload">
            Escolher Imagem
            <input id="file-upload" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />
          </label>
        </IonItem>

        <IonItem>
          {imagem && <IonImg src={URL.createObjectURL(imagem)} alt="Imagem do Relatório" />} {/* Display the image if a file is selected */}
        </IonItem>

        <IonLabel>Localização</IonLabel>
        <MapContainer
      center={userPosition || mapCenter}
      zoom={mapZoom}
      style={{ height: '300px', width: '100%' }}
     // onClick={handleMapClick}
    
           // onClick={handleMapClick}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          {localizacao && <Marker position={localizacao}><Popup>Localização selecionada</Popup></Marker>}
        </MapContainer>

        <IonButton expand="full" onClick={submitReport}>
          Enviar Relatório
        </IonButton>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={'Registro Efetuado com Sucesso'}
          message={'O relatório foi enviado com sucesso.'}
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
};

export default Reports;
