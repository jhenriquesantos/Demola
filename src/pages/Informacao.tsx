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
IonCardSubtitle,IonModal,
IonList,
IonItem,
IonGrid,IonIcon,
IonRow,
IonCol,
IonLabel,
IonInput,
IonButton,
IonCardContent,
IonChip,
} from "@ionic/react";
import "./css/informacao.css";
import {
heart,thumbsUp,thumbsDown,shareOutline,bookmark,bookmarkOutline,chevronDown,chevronUp,person,home,search,trash,notificationsOff,
notifications } from
'ionicons/icons';
import letter from "../assets/undraw_confidential_letter_w6ux.svg";
import viana from "../assets/10916.png";
import "./css/toolbar.css";
import { motion } from "framer-motion";
import Modal from "react-modal";
import { getFirestore, collection, getDocs,where,setDoc,doc,getDoc } from 'firebase/firestore';
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import app from './firebaseConfig';
import { query, orderBy, limit } from 'firebase/firestore';
import { getStorage, ref, getDownloadURL } from "firebase/storage";

Modal.setAppElement('#root');
interface Category {
id: number;
title: string;
content: string;
}
interface ExecutivoMember {
id: string;
nome: string;
areas: string;
email: string;
funcao: string;
partido: string;
imagem: string;
}
interface Reuniao {
id: string;
assunto: string;
resolucao: string;


}

interface Edital {
id: string;
caminhoArquivo: string;
}

interface DocumentData {
edital: string; // Assuming 'edital' is a string property
// Add other properties if needed
}

const Informacao: React.FC = () => {
const [isInformacaoExpanded, setisInformacaoExpanded] = useState(false);
const [isReuniaoExpanded, setisReuniaoExpanded] = useState(false);
const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [Executivo, setExecutivo] = useState<ExecutivoMember[]>([]);
    const [reunioesJaneiro, setReunioesJaneiro] = useState<Reuniao[]>([]);
      const [mesesDisponiveis, setMesesDisponiveis] = useState<string[]>([]);
        const order = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro",
        "Outubro", "Novembro", "Dezembro"];
        const [modalIsOpen2, setModalIsOpen2] = useState(false);
        const [isExpanded, setIsExpanded] = useState(false);
        const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
          const [reunioesDoMes, setReunioesDoMes] = useState<Reuniao[]>([]);
            const initialReuniaoState: Reuniao | null = null;
            const [selectedReuniao, setSelectedReuniao] = useState<Reuniao | null>(initialReuniaoState);
              const [editais, setEditais] = useState<Edital[]>([]);
             
            

                const fetchExecutivo = async () => {
                try {
                const db = getFirestore(app);
                const newsCollection = collection(db, "Executivo");
                const querySnapshot = await getDocs(newsCollection);

                const newsExecutivo: ExecutivoMember[] = querySnapshot.docs.map((doc) => {
                const data = doc.data();
                return {
                id: doc.id,
                nome: data.nome || "",
                areas: data.areas || "",
                imagem: data.imagem || "",
                email: data.email || "",
                funcao: data.funcao || "",
                partido: data.partido || "",
                };
                });

                // Reordena a lista de membros do executivo
                const orderedExecutivo = reorderExecutivo(newsExecutivo);
                // Atualiza o estado com a lista reordenada
                setExecutivo(orderedExecutivo);

                } catch (error) {
                console.error("Erro ao buscar dados:", error);
                }
                };

                useEffect(() => {
                fetchExecutivo();
                }, []);






                const fetchMesesDisponiveis = async () => {
                try {
                const db = getFirestore(app);
                const reunioesCollection = collection(db, "ReunioesCamara");
                const querySnapshot = await getDocs(reunioesCollection);

                const meses = querySnapshot.docs.map((doc) => doc.id);

                console.log(meses); // Verifique os meses recuperados
                setMesesDisponiveis(meses);
                } catch (error) {
                console.error("Erro ao buscar meses disponíveis:", error);
                }
                };

                useEffect(() => {
                // Buscar os meses disponíveis
                fetchMesesDisponiveis();
                }, []);

                const fetchReunioesDoMes = async (mes: string) => {
                try {
                const db = getFirestore(app);
                const reunioesCollection = collection(db, "ReunioesCamara", mes, "Reuniao");
                const querySnapshot = await getDocs(reunioesCollection);

                const reunioes: Reuniao[] = querySnapshot.docs.map((doc) => {
                const data = doc.data();
                return {
                id: doc.id,
                assunto: data.Assunto || "",
                resolucao: data.Resolucao || []
                };
                });

                reunioes.forEach(reuniao => {
                if (Array.isArray(reuniao.resolucao)) {
                reuniao.resolucao = reuniao.resolucao.map((resolucaoItem: string) => {
                const resolucaoArray = resolucaoItem.split('/');
                const freguesia = resolucaoArray[0] || "";
                const valor = resolucaoArray[1] || "";
                const descricao = resolucaoArray[2] || "";
                return `${freguesia}/${valor}/${descricao}`;
                }).join('; '); // Separador para unir as resoluções processadas
                }
                });

                setReunioesDoMes(reunioes);
                setSelectedMonth(mes);

                // Se houver reuniões para este mês, selecione a primeira reunião
                if (reunioes.length > 0) {
                setSelectedReuniao(reunioes[0]);
                } else {
                setSelectedReuniao(null);
                }

                console.log(reunioes);
                } catch (error) {
                console.error(`Erro ao buscar reuniões do mês ${mes}:`, error);
                }
                };

               
                const fetchEdital = async (mes: string) => {
                  try {
                      const db = getFirestore(app);
                      const mesDocRef = doc(db, "ReunioesCamara", mes);
                      const docSnap = await getDoc(mesDocRef);
              
                      if (docSnap.exists()) {
                          const data = docSnap.data() as DocumentData;
                          if (data && data.edital) {
                              console.log("Edital do mês", mes, ":", data.edital);
                              editalData = data.edital; // Armazena o edital na variável global
                              console.log("editalData:", editalData); // Adiciona um log para verificar editalData
                              handleDownloadClick();
                          } else {
                              console.log("Nenhum edital encontrado para o mês", mes);
                          }
                      }
                  } catch (error) {
                      console.error(`Erro ao buscar edital do mês ${mes}:`, error);
                  }
              };
              
              const handleDownloadClick = () => {
                console.log("Chamada psdsdara handleDownloadClick");
                if (editalData !== null) {
                    window.open(editalData); 
                } else {
                    console.error("Não há edital disponível para download.");
                }
            };
            
              
              let editalData: string | null = null;
              


                const handleMonthClick = (mes: string) => {
                fetchReunioesDoMes(mes);
                
                setSelectedMonth(mes);
                };

                const handleMonthClick2 = () => {
                  if (selectedMonth) {
                      fetchEdital(selectedMonth);
                  }
              };

                const handleReuniaoClick = (reuniao: Reuniao) => {
                setSelectedReuniao(reuniao);
                };

                const reorderExecutivo = (executivoArray: ExecutivoMember[]) => {
                // Filtra o membro com a função "Presidente da Câmara"
                const presidente = executivoArray.find(member => member.funcao === "Presidente da Câmara");

                // Filtra o membro com a função "Vice-presidente"
                const vicepresidente = executivoArray.find(member =>
                member.funcao.toLowerCase().includes("Vice-presidente"));

                // Filtra os membros que não são "Presidente da Câmara" ou "Vice-presidente"
                const outrosMembros = executivoArray.filter(member => member.funcao !== "Presidente da Câmara" &&
                member.funcao !== "Vice-presidente");

                // Constrói a lista de membros reordenada
                let orderedExecutivo: ExecutivoMember[] = [];

                if (presidente) {
                orderedExecutivo.push(presidente);
                }

                if (vicepresidente) {
                orderedExecutivo.push(vicepresidente);
                }

                orderedExecutivo = orderedExecutivo.concat(outrosMembros);

                return orderedExecutivo;
                };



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
                border: 'none', // Remover a borda
                padding: '0', // Remover o preenchimento interno
                boxShadow: 'none !important', // Remover a sombra usando !important para garantir precedência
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
                        <IonTitle style={{marginLeft:'-17px'}} size="large"><strong>Governo local</strong></IonTitle>
                      </IonToolbar>
                    </IonHeader>


                    <div className="ion-padding">
                      <img src={letter} className="image" onClick={()=> setModalIsOpen(true)}
                      />

                      <p className="title" style={{ textAlign: "center" }}>
                        Carta para os cidadãos
                      </p>
                    </div>

                    <Modal isOpen={modalIsOpen} onRequestClose={()=> setModalIsOpen(false)}
                      style={customStyles}
                      >
                      <motion.div className="motion2" initial={{ y: 0, scale: 0, rotate: 180 }} animate={{
              y: 0,
              scale: 1,
              rotate: 0,
            }} transition={{
              type: "spring",
              stiffness: 160,
              damping: 20,
            }}>
                        <IonCard className="maincard">
                          <IonCardTitle style={{ textAlign: "center", top: 15 }}>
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
                          <IonButton className="buttone" onClick={()=> setModalIsOpen(false)}
                            >
                            Retroceder
                          </IonButton>
                        </IonCard>
                      </motion.div>
                    </Modal>

                    <IonCard style={{ marginTop: '50px' }}>
                      <IonCardHeader class="ion-no-border">
                        <IonRow
                          style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #ccc', marginTop: '20px' }}
                          onClick={()=> setisInformacaoExpanded(!isInformacaoExpanded)}>
                          <IonCardTitle style={{ marginBottom: '20px' }}>Executivo</IonCardTitle>
                          <div style={{ marginLeft: 'auto' }}>
                            <IonIcon icon={isInformacaoExpanded ? chevronUp : chevronDown} />
                          </div>
                        </IonRow>
                        {isInformacaoExpanded && (
                        <IonCardContent>
                          {Executivo.map((member, index) => (
                          <IonCard key={index}>
                            <div style={{ marginTop: '30px' }} className="ion-text-center ion-align-items-center">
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
                        </IonCardContent>
                        )}
                        <IonRow
                          style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #ccc', marginTop: '20px' }}
                          onClick={()=> setisReuniaoExpanded(!isReuniaoExpanded)}>
                          <IonCardTitle style={{ marginBottom: '20px' }}>Reuniões de Câmara</IonCardTitle>
                          <div style={{ marginLeft: 'auto' }}>
                            <IonIcon icon={isReuniaoExpanded ? chevronUp : chevronDown} />
                          </div>
                        </IonRow>
                        {isReuniaoExpanded && (
                        <IonCardContent>
                          <IonList style={{ display: 'flex', flexDirection: 'column' }}>
                            {order.map((mes) => (
                            mesesDisponiveis.includes(mes) && (
                            <IonButton key={mes} onClick={()=> handleMonthClick(mes)}>{mes}</IonButton>
                            )
                            ))}
                          </IonList>

                          <IonModal isOpen={selectedMonth !==null} onDidDismiss={()=> setSelectedMonth(null)}>
                            <IonHeader>
                              <IonToolbar>
                                <IonTitle>Detalhes da Reunião</IonTitle>
                                <IonButtons slot="end">
                                  <IonButton onClick={()=> setSelectedMonth(null)}>Fechar</IonButton>
                                </IonButtons>
                              </IonToolbar>
                            </IonHeader>
                            
                            <IonItem>
                              <IonLabel><strong>Edital: </strong></IonLabel>
                              <IonButton onClick={handleMonthClick2}>Download</IonButton>
                            </IonItem>
                            <IonContent className="ion-padding">
                           

                                {reunioesDoMes.map((reuniao, index) => (
                              <div key={reuniao.id} onClick={()=> handleReuniaoClick(reuniao)}>
                                <IonCard>
                                  <IonCardContent>



                                    <IonLabel style={{ display: "block", marginBottom: "17px", color: "black" }}>
                                      <strong>Ponto {index + 1}:</strong>
                                      <h2 style={{ marginTop: "10px" }}>{reuniao.assunto}</h2>
                                    </IonLabel>

                                    {selectedReuniao && selectedReuniao.id === reuniao.id && (
                                    <div>

                                      <IonLabel style={{ display: "block", marginTop: "30px", color: "black" }}>
                                        <h2><strong>Resolução:</strong></h2>
                                      </IonLabel>
                                      {reuniao.resolucao.split(';').map((resolucaoItem, index) => {
                                      if (resolucaoItem.includes('/')) {
                                      const [freguesia, valor, descricao] = resolucaoItem.split('/');
                                      return (
                                      <div key={index}>
                                        <IonItem lines="none">
                                          <IonLabel style={{ whiteSpace: 'normal' }}>
                                            <strong>Freguesia:</strong> {freguesia}
                                          </IonLabel>
                                        </IonItem>
                                        <IonItem lines="none">
                                          <IonLabel style={{ whiteSpace: 'normal', marginTop: "-5px" }}>
                                            <strong>Descrição:</strong>{descricao}
                                          </IonLabel>
                                        </IonItem>
                                        <IonItem>
                                          <IonLabel style={{ whiteSpace: 'normal', marginTop: "-20px" }}>
                                            <strong>Valor:</strong> {valor}
                                          </IonLabel>
                                        </IonItem>
                                      </div>
                                      );
                                      } else {
                                      return (
                                      <div key={index}>
                                        <IonItem lines="none">
                                          <IonLabel style={{ whiteSpace: 'normal' }}>
                                            {resolucaoItem}
                                          </IonLabel>
                                        </IonItem>
                                      </div>
                                      );
                                      }
                                      })}
                                    </div>
                                    )}
                                  </IonCardContent>
                                </IonCard>
                              </div>
                              ))}

                            </IonContent>
                          </IonModal>

                        </IonCardContent>

                        )}
                      </IonCardHeader>

                    </IonCard>

                  </IonContent>
                </IonPage>
                );
                };
                export default Informacao;