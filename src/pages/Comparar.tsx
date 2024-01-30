import React, { useEffect, useState } from "react";
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
  IonGrid,
  IonCol,
  IonRow,
} from "@ionic/react";
import { useParams } from "react-router";
import ExploreContainer from "../components/ExploreContainer";


import { IonSelect, IonSelectOption } from "@ionic/react";
import Zoom from "react-medium-image-zoom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  RadialLinearScale,
  ArcElement,
} from "chart.js";

import { Bar, PolarArea } from "react-chartjs-2";
import { log } from "console";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  RadialLinearScale,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "bottom" as const,
    },
    title: {
      display: true,
    
    },
  },
};

const municipio = [
  {
    id: 0,
    nome: "Viana do Castelo",
    QA: 36,
    TU: 25,
    TE: 85, // Hardcoded TE value ranging from 70 to 95
  },
  {
    id: 1,
    nome: "Bragança",
    QA: 22,
    TU: 10,
    TE: 75, // Hardcoded TE value ranging from 70 to 95
  },
  {
    id: 2,
    nome: "Braga",
    QA: 38,
    TU: 30,
    TE: 80, // Hardcoded TE value ranging from 70 to 95
  },
  {
    id: 3,
    nome: "Porto",
    QA: 38,
    TU: 45,
    TE: 70, // Hardcoded TE value ranging from 70 to 95
  },
  {
    id: 4,
    nome: "Lisboa",
    QA: 38,
    TU: 55,
    TE: 95, // Hardcoded TE value ranging from 70 to 95
  },
  {
    id: 5,
    nome: "Algarve",
    QA: 26,
    TU: 55,
    TE: 75, // Hardcoded TE value ranging from 70 to 95
  },
];

const categorias = [
  { id: 0, name: "Qualidade do ar" },
  { id: 1, name: "Tempo de espera das urgências" },
  { id: 2, name: "Taxa de emprego" },
];

const Comparar: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState(categorias[0].id);

  const labels = [
    "Viana do Castelo",
    "Bragança",
    "Braga",
    "Porto",
    "Lisboa",
    "Algarve",
  ];

  const data = {
    labels,
    datasets: [
      {
        label: categorias[0].name,
        data: municipio.map((municipio) => {
          switch (selectedCat) {
            case 0:
              return municipio.QA;
            case 1:
              return municipio.TU;
            case 2:
              return municipio.TE;
            default:
              return 0;
          }
        }),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
      },
    ],
  };

  return (
    <IonPage >
    <IonHeader class="ion-no-border">
     <IonToolbar>
       <IonButtons  slot="start">
         <IonMenuButton color="dark" />
       </IonButtons>

     </IonToolbar>
   </IonHeader>

   <IonContent fullscreen className="ion-padding ">
   <IonHeader class="ion-no-border" >
       <IonToolbar>
         <IonTitle size="large">Estatísticas</IonTitle>
       </IonToolbar>
   </IonHeader>
        <IonGrid>
        <IonRow style={{ marginTop: '20px' }}>

            <IonSelect
              label={"Categoria"}
              labelPlacement="floating"
              fill="outline"
              value={selectedCat}
              onIonChange={(e) => setSelectedCat(e.detail.value)}
            >
              {categorias.map((cat) => (
                <IonSelectOption key={cat.id} value={cat.id}>
                  {cat.name}
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonRow>
        </IonGrid>
        <PolarArea options={options} data={data}></PolarArea>

       
              {/* Renderizar as imagens apenas quando a opção "Qualidade do Ar" estiver selecionada */}
        {selectedCat === 0 && (
          <>
            <img
              src={"assets/ar.png"}
              className="member-photo"
              style={{ marginTop: '20px' }}
              alt="Imagem"
              onClick={(e) => e.stopPropagation()}
            />
            <img
              src={"assets/ar2.png"}
              className="member-photo"
              style={{ marginTop: '20px' }}
              alt="Imagem"
              onClick={(e) => e.stopPropagation()}
            />
          </>
        )}
          {selectedCat === 1 && (
          <>
          <h1  style={{ marginTop: '50px', marginLeft: '10px' }}>Tempos de espera do SNS</h1>
          <Zoom>
            <img
              src={"assets/mapa.png"}
              className="member-photo"
              style={{ marginTop: '20px' }}
              alt="Imagem"
              onClick={(e) => e.stopPropagation()}
            />
          </Zoom> 
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Comparar;
