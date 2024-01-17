import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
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
} from '@ionic/react';
import 'leaflet/dist/leaflet.css';
import './css/Reports.css';
import L from 'leaflet'; // Import Leaflet library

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
            setNome('');
            setEmail('');
            setDescricaoProblema('');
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
                <IonTitle>Relatórios</IonTitle>
              </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding ">


              <IonLabel>Nome:</IonLabel>
              <IonInput className="inputWithBorders" legacy type="text" value={nome} onIonChange={(e)=>
                setNome(e.detail.value!)} />



                <IonLabel>Email:</IonLabel>
                <IonInput className="inputWithBorders" legacy type="email" value={email} onIonChange={(e)=>
                  setEmail(e.detail.value!)} />




                  <IonLabel>Descrição do Problema:</IonLabel>
                  <IonTextarea className="inputWithBorders" value={descricaoProblema} onIonChange={(e)=>
                    setDescricaoProblema(e.detail.value!)}
                    rows={4}
                    />



                    <IonLabel>Imagem:</IonLabel>
                    <label htmlFor="file-upload" className="custom-file-upload"
                      style={{ marginTop: '10px', backgroundColor: 'rgb(148, 27, 12)', color: 'white', padding: '10px', borderRadius: '5px', cursor: 'pointer' }}>
                      Escolher Imagem
                      <input id="file-upload" type="file" accept="image/*" style={{ display: 'none' }}
                        onChange={handleFileChange} />
                    </label>


                    <IonItem className="custom-form-item" lines="none" style={{ marginTop: '5px' }}>
                      {imagem &&
                      <IonImg src={URL.createObjectURL(imagem)} alt="Imagem do Relatório" />}{' '}
                      {/* Display the image if a file is selected */}
                    </IonItem>

                    <IonLabel position="floating">Localizacão:</IonLabel>


                    <IonItem>
                      <MapContainer center={userPosition || mapCenter} zoom={mapZoom}
                        style={{ height: '300px', width: '100%' }}>
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
                        <MapEventsHandler />
                        {localizacao && (
                        <Marker position={localizacao} icon={L.divIcon({ className: 'custom-marker' , html: '📍' })}>
                          <Popup>Localização selecionada</Popup>
                        </Marker>
                        )}
                      </MapContainer>
                    </IonItem>

                    <IonButton expand="full" onClick={submitReport} className="custom-button">
                      Enviar Relatório
                    </IonButton>

                    <IonAlert isOpen={showAlert} onDidDismiss={()=> setShowAlert(false)}
                      header={'Registro Efetuado com Sucesso'}
                      message={'O relatório foi enviado com sucesso.'}
                      buttons={['OK']}
                      />
            </IonContent>
          </IonPage>
          );
          };

          export default Reports;