import React, { useState, useEffect } from "react";
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonList,
  IonItem,
  IonGrid,
  IonRow,
  IonCol,
  IonLabel,
  IonInput,
  IonButton,
  IonCardContent,
  IonChip,
} from "@ionic/react";
import "./css/informacao.css";

import letter from "../assets/undraw_confidential_letter_w6ux.svg";
import viana from "../assets/10916.png";
import "./css/toolbar.css";
import { motion } from "framer-motion";
import Modal from "react-modal";
Modal.setAppElement("#root");
interface Category {
  id: number;
  title: string;
  content: string;
}

interface ExecutiveMember {
  nome: string;
  funcao: string;
  email: string;
  areas: string;
  partido: string;
  imagem: string;
}

const Informacao: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [newCategoryTitle, setNewCategoryTitle] = useState<string>("");
  const [newCategoryContent, setNewCategoryContent] = useState<string>("");

  const [executiveMembers, setExecutiveMembers] = useState<ExecutiveMember[]>(
    []
  );
  const [newMemberName, setNewMemberName] = useState<string>("");
  const [newMemberRole, setNewMemberRole] = useState<string>("");

  const [modalIsOpen, setModalIsOpen] = useState(false);

  useEffect(() => {
    // Adicione os exemplos de categorias apenas uma vez durante a montagem
    setCategories([...exemplosDeCategorias]);

    // Exemplo de membros do Poder Executivo
    setExecutiveMembers([
      {
        nome: "Luis Nobre",
        funcao: "Presidente da Câmara",
        email: "luisnobre@cm-viana-castelo.pt",
        areas:
          "Administração Financeira, Obras Públicas e Reabilitação Urbana, Internacionalização, Coesão Territorial,Desenvolvimento Económico e Turismo",
        partido: "PS",
        imagem: "assets/luis.png",
      },
      {
        nome: "Manuel Vitorino",
        funcao: "Vice-presidente / Vereador",
        email: "vitorino@cm-viana-castelo.pt",
        areas: "Educação, Ciência e Conhecimento e Cultura",
        partido: "PS",
        imagem: "assets/mauel.png",
      },
      // Adicione mais membros conforme necessário
    ]);
  }, []);

  const handleSelectCategory = (index: number) => {
    setSelectedCategory(index);
  };

  const exemplosDeCategorias: Category[] = [
    {
      id: 1,
      title: "Executivo",
      content: "Detalhes sobre o Poder Executivo e suas funções.",
    },
  ];
  const customStyles = {
    content: {
      border: "none", // Remover a borda
      padding: "0", // Remover o preenchimento interno
      boxShadow: "none !important", // Remover a sombra usando !important para garantir precedência
    },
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
            <IonTitle style={{ marginLeft: "-17px" }} size="large">
              <strong>Governo local</strong>
            </IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="ion-padding">
          <img
            src={letter}
            className="image"
            onClick={() => setModalIsOpen(true)}
          />

          <p className="title" style={{ textAlign: "center" }}>
            Carta para os cidadãos
          </p>
        </div>

        <Modal
          isOpen={modalIsOpen}
          onRequestClose={() => setModalIsOpen(false)}
          style={customStyles}
          className="modal"
        >
          <motion.div
            initial={{ y: 0, scale: 0, rotate: 50 }}
            animate={{
              y: 0,
              scale: 1,
              rotate: 0,
            }}
            transition={{
              type: "spring",
              stiffness: 160,
              damping: 20,
            }}
          >
            <IonCard className="maincard">
              <IonCardTitle style={{ textAlign: "center", top: 12 }}>
                Presidência
              </IonCardTitle>
              <IonCardContent>
                <img src={viana} className="imageV"></img>
                <p>
                  Caras e caros vianenses, caros visitantes, caros empresários
                </p>
                <p>
                  Viana do Castelo é uma cidade que sabe acolher, conhecida pela
                  hospitalidade que a carateriza. Seja para profissionais,
                  visitantes, residentes ou turistas, este portal pretende ser
                  mais um veículo de informação e interface entre o Município de
                  Viana do Castelo e o mundo.
                </p>
                <p>
                  Enquanto ferramenta de trabalho esperamos que encontre aqui
                  toda a informação útil, como residente que fique a par do que
                  a cidade e o concelho têm para oferecer para o dia a dia e
                  que, enquanto turista chegue a Viana do Castelo e aqui
                  encontre uma ferramenta para o guiar pelos nossos museus,
                  pelas nossas paisagens e pelo nosso património.
                </p>
                <p>
                  Este site é um espaço público, democrático e acessível a
                  todos. Assim o queremos, tal como pautamos o nosso trabalho na
                  Câmara Municipal.
                </p>
                <p>Sejam, pois, Bem-vindos a Viana do Castelo!</p>
                <p>O Presidente da Câmara Luís Nobre</p>
              </IonCardContent>
              <IonButton
                className="buttone"
                onClick={() => setModalIsOpen(false)}
              >
                Retroceder
              </IonButton>
            </IonCard>
          </motion.div>
        </Modal>
        <IonHeader class="ion-no-border">
          <IonToolbar>
            <IonCardTitle style={{ marginTop: "20px" }}>Executivo</IonCardTitle>
          </IonToolbar>
        </IonHeader>

        {executiveMembers.map((member, index) => (
          <IonCard key={index}>
            <div
              style={{ marginTop: "30px" }}
              className="ion-text-center ion-align-items-center"
            >
              <img src={member.imagem} className="shad" />
            </div>

            <IonCardHeader>
              <IonCardTitle>{member.nome}</IonCardTitle>
              <IonCardSubtitle>
                <IonChip outline={true} className="partido">
                  {member.partido}
                </IonChip>
              </IonCardSubtitle>
            </IonCardHeader>
            <IonCardContent>
              <IonGrid>
                <IonRow>
                  <IonCol size="12">
                    <IonLabel>{member.funcao}</IonLabel>
                  </IonCol>
                </IonRow>
                <IonRow>
                  <IonCol size="12">
                    <IonLabel>
                      <strong>Áreas Funcionais: </strong>
                      {member.areas}
                    </IonLabel>
                  </IonCol>
                </IonRow>
                <IonRow>
                  <IonCol size="12">
                    <IonLabel>
                      <strong>Email: </strong>
                      {member.email}
                    </IonLabel>
                  </IonCol>
                </IonRow>
              </IonGrid>
            </IonCardContent>
          </IonCard>
        ))}
      </IonContent>
    </IonPage>
  );
};

export default Informacao;
