import React, { useState, useEffect } from 'react';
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
IonItem,IonGrid,IonRow,IonCol,
IonLabel,
IonInput,
IonButton,IonCardContent,
} from '@ionic/react';

interface Category {
title: string;
content: string;
}

interface ExecutiveMember {
nome: string;
funcao: string;
email: string;
areas: string;
partido: string;
imagem:string;
}

const Informacao: React.FC = () => {
const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
    const [newCategoryTitle, setNewCategoryTitle] = useState<string>('');
      const [newCategoryContent, setNewCategoryContent] = useState<string>('');

        const [executiveMembers, setExecutiveMembers] = useState<ExecutiveMember[]>([]);
          const [newMemberName, setNewMemberName] = useState<string>('');
            const [newMemberRole, setNewMemberRole] = useState<string>('');

              useEffect(() => {
              // Adicione os exemplos de categorias apenas uma vez durante a montagem
              setCategories([...exemplosDeCategorias]);

              // Exemplo de membros do Poder Executivo
              setExecutiveMembers([
              { nome: 'Luis Nobre', funcao: 'Presidente da Câmara', email: 'luisnobre@cm-viana-castelo.pt', areas:'Administração Financeira, Obras Públicas e Reabilitação Urbana, Internacionalização, Coesão Territorial,Desenvolvimento Económico e Turismo', partido: 'PS', imagem:'assets/luis.png' },
              { nome: 'Manuel Vitorino', funcao: 'Vice-presidente / Vereador', email: 'vitorino@cm-viana-castelo.pt',
              areas: 'Educação, Ciência e Conhecimento e Cultura', partido: 'PS',
              imagem:'assets/mauel.png' },
              // Adicione mais membros conforme necessário
              ]);
              }, []);


              const handleSelectCategory = (index: number) => {
              setSelectedCategory(index);
              };



              const exemplosDeCategorias: Category[] = [
              {
              title: 'Presidência',
              content: 'Informações sobre o Presidente e suas responsabilidades.',
              },
              {
              title: 'Executivo',
              content: 'Detalhes sobre o Poder Executivo e suas funções.',
              },
              {
              title: 'Competências',
              content: 'Competências específicas do governo local.',
              },
              ];

              return (
              <IonPage>
                <IonHeader>
                  <IonToolbar>
                    <IonButtons slot="start">
                      <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Governo Local</IonTitle>
                  </IonToolbar>
                </IonHeader>
                <IonContent>
                  <div className="ion-padding">

                    {selectedCategory !== null ? (
                    <>
                      {categories[selectedCategory].title === 'Executivo' ? (
                      <>
                        <h1 className="ion-margin">Executivo</h1>
                        {executiveMembers.map((member, index) => (
                        <IonCard key={index}>
                          <div className="ion-text-center ion-align-items-center">
                            <img src={member.imagem} className="member-photo" />
                          </div>

                          <IonCardHeader>

                            <IonCardTitle>{member.nome}</IonCardTitle>
                            <IonCardSubtitle>{member.partido}</IonCardSubtitle>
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
                                  <IonLabel><strong>Áreas Funcionais: </strong>{member.areas}</IonLabel>
                                </IonCol>
                              </IonRow>
                              <IonRow>
                                <IonCol size="12">
                                  <IonLabel><strong>Email: </strong>{member.email}</IonLabel>
                                </IonCol>
                              </IonRow>
                            </IonGrid>
                          </IonCardContent>
                        </IonCard>
                        ))}

                        <IonButton expand="full" onClick={()=> setSelectedCategory(null)}>
                          Retroceder
                        </IonButton>
                      </>
                      ) : categories[selectedCategory].title === 'Presidência' ? (
                      // Conteúdo para a categoria "Presidência"
                      <>
                        <IonCard>
                          <div className="ion-text-center ion-align-items-center">
                            <img src={'assets/presidente.png'} className="member-photo" />

                          </div>
                          <IonCardHeader>
                            <IonCardTitle>Presidência</IonCardTitle>
                          </IonCardHeader>
                          <IonCardContent>
                            <p>
                              Caras e caros vianenses, caros visitantes, caros empresários
                            </p>

                            <p>
                              Viana do Castelo é uma cidade que sabe acolher, conhecida pela hospitalidade que a
                              carateriza. Seja para profissionais, visitantes, residentes ou turistas, este portal
                              pretende ser mais um veículo de informação e interface entre o Município de Viana do
                              Castelo e o mundo.
                            </p>
                            <p>
                              Enquanto ferramenta de trabalho esperamos que encontre aqui toda a informação útil, como
                              residente que fique a par do que a cidade e o concelho têm para oferecer para o dia a dia
                              e que, enquanto turista chegue a Viana do Castelo e aqui encontre uma ferramenta para o
                              guiar pelos nossos museus, pelas nossas paisagens e pelo nosso património.
                            </p>
                            <p>
                              Este site é um espaço público, democrático e acessível a todos. Assim o queremos, tal como
                              pautamos o nosso trabalho na Câmara Municipal.
                            </p>
                            <p>
                              Sejam, pois, Bem-vindos a Viana do Castelo!
                            </p>
                            <p>
                              O Presidente da Câmara

                              Luís Nobre</p>
                          </IonCardContent>
                        </IonCard>

                        <IonButton expand="full" onClick={()=> setSelectedCategory(null)}>
                          Retroceder
                        </IonButton>
                      </>
                      ) : (
                      <div>
                        <IonCard>
                          <IonCardHeader>
                            <IonCardTitle>{categories[selectedCategory].title}</IonCardTitle>
                          </IonCardHeader>
                          <IonCardContent>
                            <p>{categories[selectedCategory].content}</p>
                          </IonCardContent>
                        </IonCard>

                        <IonButton expand="full" onClick={()=> setSelectedCategory(null)}>
                          Retroceder
                        </IonButton>
                      </div>
                      )}
                    </>
                    ) : (
                    <IonCard>
                      <IonCardHeader>
                        <IonCardTitle>Categorias</IonCardTitle>
                      </IonCardHeader>
                      <IonCardContent>
                        <IonList>
                          {categories.map((category, index) => (
                          <IonItem key={index} onClick={()=> handleSelectCategory(index)}>
                            <IonLabel>{category.title}</IonLabel>
                          </IonItem>
                          ))}
                        </IonList>
                      </IonCardContent>
                    </IonCard>
                    )}
                  </div>
                </IonContent>
              </IonPage>
              );};

              export default Informacao;