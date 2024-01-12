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
import "./Page.css";
import { IonSelect, IonSelectOption } from "@ionic/react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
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
      text: "Despesas Gerais",
    },
  },
};

const municipio = [
  {
    id: 0,
    nome: "Viana do Castelo",
    despesas: [
      { mes: "Janeiro", valor: 5000 },
      { mes: "Fevereiro", valor: 5500 },
      { mes: "Março", valor: 4800 },
      { mes: "Abril", valor: 6000 },
      { mes: "Maio", valor: 5300 },
      { mes: "Junho", valor: 4800 },
      { mes: "Julho", valor: 5500 },
      { mes: "Agosto", valor: 5900 },
      { mes: "Setembro", valor: 5100 },
      { mes: "Outubro", valor: 5800 },
      { mes: "Novembro", valor: 5400 },
      { mes: "Dezembro", valor: 6200 },
    ],
  },
  {
    id: 1,
    nome: "Bragança",
    despesas: [
      { mes: "Janeiro", valor: 6130 },
      { mes: "Fevereiro", valor: 8096 },
      { mes: "Março", valor: 5698 },
      { mes: "Abril", valor: 6315 },
      { mes: "Maio", valor: 7214 },
      { mes: "Junho", valor: 5692 },
      { mes: "Julho", valor: 8523 },
      { mes: "Agosto", valor: 7171 },
      { mes: "Setembro", valor: 8167 },
      { mes: "Outubro", valor: 5503 },
      { mes: "Novembro", valor: 6198 },
      { mes: "Dezembro", valor: 5712 },
    ],
  },
  {
    id: 2,
    nome: "Braga",
    despesas: [
      { mes: "Janeiro", valor: 7830 },
      { mes: "Fevereiro", valor: 10196 },
      { mes: "Março", valor: 7698 },
      { mes: "Abril", valor: 8315 },
      { mes: "Maio", valor: 9214 },
      { mes: "Junho", valor: 7692 },
      { mes: "Julho", valor: 10523 },
      { mes: "Agosto", valor: 9171 },
      { mes: "Setembro", valor: 10167 },
      { mes: "Outubro", valor: 7503 },
      { mes: "Novembro", valor: 8198 },
      { mes: "Dezembro", valor: 7712 },
    ],
  },
  // Adicione mais objetos para outros locais se necessário
];

const Comparar: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState(municipio[0]);
  const [selectedMonth2, setSelectedMonth2] = useState(municipio[1]);
  const [selectedCat, setSelectedCat] = useState("Todas");

  useEffect(() => {
    // Aqui você pode adicionar lógica adicional que precisa ser executada quando o mês é alterado.
    console.log(`Mês selecionado: ${selectedMonth.nome}`);
  }, [selectedMonth]);

  useEffect(() => {
    // Aqui você pode adicionar lógica adicional que precisa ser executada quando o mês é alterado.
    console.log(`Segundo mês selecionado: ${selectedMonth2.nome}`);
  }, [selectedMonth2]);

  const labels = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  const data = {
    labels,
    datasets: [
      {
        label: selectedMonth.nome, // Nome do primeiro município
        data: selectedMonth.despesas.map((despesa) => despesa.valor),
        backgroundColor: "#3c6e71",
      },
      {
        label: selectedMonth2.nome, // Nome do segundo município
        data: selectedMonth2.despesas.map((despesa) => despesa.valor),
        backgroundColor: "#ee9b00",
      },
    ],
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Comparar Município</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonGrid>
          <IonRow>
            <IonCol size="6">
              <IonSelect
                label="Selecione a primeira cidade"
                labelPlacement="floating"
                fill="outline"
                value={selectedMonth}
                onIonChange={(e) => setSelectedMonth(municipio[e.detail.value])}
              >
                {municipio.map((nome) => (
                  <IonSelectOption key={nome.id} value={nome.id}>
                    {nome.nome}
                  </IonSelectOption>
                ))}
              </IonSelect>
            </IonCol>
            <IonCol size="6">
              <IonSelect
                label="Selecione a segunda cidade"
                labelPlacement="floating"
                fill="outline"
                value={selectedMonth2}
                onIonChange={(e) =>
                  setSelectedMonth2(municipio[e.detail.value])
                }
              >
                {municipio.map((nome) => (
                  <IonSelectOption key={nome.id} value={nome.id}>
                    {nome.nome}
                  </IonSelectOption>
                ))}
              </IonSelect>
            </IonCol>
          </IonRow>
        </IonGrid>
        <Bar options={options} data={data}></Bar>
      </IonContent>
    </IonPage>
  );
};

export default Comparar;
