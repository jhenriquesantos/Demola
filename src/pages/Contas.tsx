import React, { useState, useEffect } from "react";
import {
  IonContent,
  IonPage,
  IonList,
  IonItem,
  IonLabel,
  IonToolbar,
  IonTitle,
  IonHeader,
  IonButtons,
  IonMenuButton,
  IonSelect,
  IonSelectOption,
  IonCard,
  IonCardContent,
  IonText,
} from "@ionic/react";
import "./css/toolbar.css";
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
  scales: {
    y: {
      beginAtZero: true,
      // Adicione outras configurações conforme necessário
    },
    x: {
      // Adicione outras configurações conforme necessário
    },
  },
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: false,
      text: "Despesas",
    },
  },
};

// Componente funcional que representa a página
const Contas: React.FC = () => {
  // Dados fictícios de despesas municipais com informação de mês
  const despesas = [
    {
      id: 1,
      categoria: "Educação",
      valor: 5000,
      subitens: ["Salários de Professores", "Material Didático"],
      mes: "Janeiro",
    },
    {
      id: 2,
      categoria: "Saúde",
      valor: 3900,
      subitens: ["Operação de Hospitais", "Programas de Saúde"],
      mes: "Fevereiro",
    },
    {
      id: 3,
      categoria: "Infraestrutura",
      valor: 3500,
      subitens: ["Operação de Hospitais", "Programas de Saúde"],
      mes: "Fevereiro",
    },
    {
      id: 4,
      categoria: "Assistência Social",
      valor: 6000,
      subitens: ["Operação de Hospitais", "Programas de Saúde"],
      mes: "Fevereiro",
    },
    {
      id: 5,
      categoria: "Infraestrutura",
      valor: 12000,
      subitens: ["Manutenção de Estradas", "Redes de Água e Esgoto"],
      mes: "Janeiro",
    },
    {
      id: 6,
      categoria: "Segurança Pública",
      valor: 4500,
      subitens: ["Salários de Policiais", "Manutenção de Veículos"],
      mes: "Fevereiro",
    },
    {
      id: 7,
      categoria: "Cultura",
      valor: 7500,
      subitens: ["Salários de Policiais", "Manutenção de Veículos"],
      mes: "Fevereiro",
    },

    {
      id: 8,
      categoria: "Assistência Social",
      valor: 6000,
      subitens: ["Programas de Assistência Social", "Abrigos"],
      mes: "Janeiro",
    },
    {
      id: 9,
      categoria: "Cultura",
      valor: 3000,
      subitens: ["Eventos Culturais", "Apoio a Artistas Locais"],
      mes: "Março",
    },
    {
      id: 10,
      categoria: "Desporto",
      valor: 4000,
      subitens: ["Manutenção de Instalações Esportivas", "Apoio a Atletas"],
      mes: "Abril",
    },
    {
      id: 11,
      categoria: "Meio Ambiente",
      valor: 6000,
      subitens: ["Campanhas de Sustentabilidade", "Reflorestamento"],
      mes: "Maio",
    },
    {
      id: 12,
      categoria: "Turismo",
      valor: 4500,
      subitens: ["Promoção Turística", "Manutenção de Pontos Turísticos"],
      mes: "Junho",
    },
    {
      id: 13,
      categoria: "Finanças",
      valor: 7000,
      subitens: ["Despesas Administrativas", "Treinamento de Funcionários"],
      mes: "Julho",
    },
    {
      id: 14,
      categoria: "Transporte",
      valor: 5500,
      subitens: ["Manutenção de Transporte Público", "Melhorias em Rodovias"],
      mes: "Agosto",
    },
    {
      id: 15,
      categoria: "Educação",
      valor: 5500,
      subitens: ["Cursos Online", "Aquisição de Livros"],
      mes: "Janeiro",
    },
    {
      id: 16,
      categoria: "Saúde",
      valor: 7200,
      subitens: ["Vacinação", "Campanhas de Prevenção"],
      mes: "Fevereiro",
    },
    {
      id: 17,
      categoria: "Infraestrutura",
      valor: 11000,
      subitens: ["Ampliação de Parques", "Iluminação Pública"],
      mes: "Março",
    },
    {
      id: 18,
      categoria: "Segurança Pública",
      valor: 7800,
      subitens: ["Treinamento de Bombeiros", "Equipamentos de Segurança"],
      mes: "Abril",
    },
    {
      id: 19,
      categoria: "Assistência Social",
      valor: 6200,
      subitens: ["Apoio a Moradores de Rua", "Cestas Básicas"],
      mes: "Maio",
    },
    {
      id: 20,
      categoria: "Cultura",
      valor: 3200,
      subitens: ["Exposições Artísticas", "Patrocínio a Eventos Culturais"],
      mes: "Junho",
    },
    {
      id: 21,
      categoria: "Desporto",
      valor: 4200,
      subitens: ["Patrocínio a Clubes Locais", "Eventos Esportivos"],
      mes: "Julho",
    },
    {
      id: 22,
      categoria: "Meio Ambiente",
      valor: 5800,
      subitens: ["Coleta Seletiva", "Proteção de Áreas Verdes"],
      mes: "Agosto",
    },
    {
      id: 23,
      categoria: "Educação",
      valor: 5200,
      subitens: ["Cursos de Capacitação", "Compra de Equipamentos"],
      mes: "Setembro",
    },
    {
      id: 24,
      categoria: "Saúde",
      valor: 7800,
      subitens: ["Campanhas de Vacinação", "Aquisição de Medicamentos"],
      mes: "Outubro",
    },
    {
      id: 25,
      categoria: "Infraestrutura",
      valor: 11000,
      subitens: ["Reparo de Pontes", "Construção de Ciclovias"],
      mes: "Novembro",
    },
    {
      id: 26,
      categoria: "Segurança Pública",
      valor: 7200,
      subitens: ["Equipamentos de Proteção", "Treinamento de Agentes"],
      mes: "Setembro",
    },
    {
      id: 27,
      categoria: "Assistência Social",
      valor: 6400,
      subitens: ["Programas de Apoio a Idosos", "Atendimento Psicossocial"],
      mes: "Outubro",
    },
    {
      id: 28,
      categoria: "Cultura",
      valor: 3500,
      subitens: ["Festivais de Arte", "Apoio a Grupos Culturais"],
      mes: "Novembro",
    },
    {
      id: 29,
      categoria: "Assistência Social",
      valor: 8500,
      subitens: ["Salários de Professores", "Material Didático"],
      mes: "Janeiro",
    },
    {
      id: 30,
      categoria: "Cultura",
      valor: 6500,
      subitens: ["Salários de Professores", "Material Didático"],
      mes: "Janeiro",
    },
  ];

  const todosOsMeses = [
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

  const [selectedMonth, setSelectedMonth] = useState<string | undefined>(
    "Janeiro"
  );

  // Função para formatar o valor em moeda
  const formatarMoeda = (valor: number) => {
    return valor.toLocaleString("pt-PT", {
      style: "currency",
      currency: "EUR",
    });
  };

  // Função para filtrar despesas com base no mês selecionado
  const despesasFiltradas = selectedMonth
    ? despesas.filter((despesa) => despesa.mes === selectedMonth)
    : despesas;

  // Função para calcular o total de gastos do mês selecionado
  const calcularTotalGastosDoMesSelecionado = () => {
    return despesasFiltradas.reduce(
      (total, despesa) => total + despesa.valor,
      0
    );
  };

  useEffect(() => {
    // Aqui você pode adicionar lógica adicional que precisa ser executada quando o mês é alterado.
    console.log(`Mês selecionado: ${selectedMonth}`);
  }, [selectedMonth]);

  const labels = [
    "Educação",
    "Saúde",
    "Infraestrutura",
    "Segurança Pública",
    "Assistência Social",
    "Cultura",
  ];

  const data = {
    labels,
    datasets: [
      {
        label: "Dataset 1",
        data: despesasFiltradas.map((despesa) => despesa.valor),
        backgroundColor: [
          "#023047",
          "#FFB703",
          "#219EBC",
          "#FB8500",
          "#8ECAE6",
          "#D90429",
        ],
      },
    ],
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
              <strong>Despesas</strong>
            </IonTitle>
          </IonToolbar>
        </IonHeader>
        <div style={{ height: "50vh" }}>
          <Bar
            options={{
              ...options,
              maintainAspectRatio: false,
            }}
            data={data}
          />
        </div>
        <IonList>
          <IonItem>
            <IonLabel>Mês:</IonLabel>
            <IonSelect
              value={selectedMonth}
              placeholder="Selecione um mês"
              onIonChange={(e) => setSelectedMonth(e.detail.value)}
              // Add the "label" property with the label text
              label="Mês"
            >
              {todosOsMeses.map((mes) => (
                <IonSelectOption key={mes} value={mes}>
                  {mes}
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>
          {despesasFiltradas.map((despesa) => (
            <IonCard key={despesa.id}>
              <IonCardContent>
                <IonLabel>
                  <h2>{despesa.categoria}</h2>
                  <p>{formatarMoeda(despesa.valor)}</p>

                  <ul>
                    {despesa.subitens.map((subitem, index) => (
                      <li key={index}>{subitem}</li>
                    ))}
                  </ul>
                  <p>
                    <strong>Mês:</strong> {despesa.mes}
                  </p>
                </IonLabel>
              </IonCardContent>
            </IonCard>
          ))}

          {/* Adicionar um elemento para exibir o total de gastos do mês */}
          {selectedMonth && (
            <IonCard>
              <IonCardContent>
                <IonLabel>
                  <h2>Total de Gastos em {selectedMonth}</h2>
                  <IonText color="success">
                    <p>
                      {formatarMoeda(calcularTotalGastosDoMesSelecionado())}
                    </p>
                  </IonText>
                </IonLabel>
              </IonCardContent>
            </IonCard>
          )}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Contas;
