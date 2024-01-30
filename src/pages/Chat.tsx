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
  IonCardSubtitle,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
} from "@ionic/react";
import "./css/toolbar.css";
interface Topic {
  title: string;
  comments: { author: string; text: string }[];
}

const Chat: React.FC = () => {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);
  const [newTopicTitle, setNewTopicTitle] = useState<string>("");
  const [newComment, setNewComment] = useState<string>("");
  const [commentAuthor, setCommentAuthor] = useState<string>("");

  useEffect(() => {
    // Adicione os exemplos à lista de tópicos apenas uma vez durante a montagem
    setTopics([...exemplosDeMensagens]);
  }, []);

  const handleAddTopic = () => {
    if (newTopicTitle.trim() !== "") {
      const newTopic: Topic = { title: newTopicTitle, comments: [] };
      setTopics((prevTopics) => [...prevTopics, newTopic]);
      setNewTopicTitle("");
    }
  };

  const handleSelectTopic = (index: number) => {
    setSelectedTopic(index);
  };

  const handleAddComment = () => {
    if (selectedTopic !== null && newComment.trim() !== "") {
      setTopics((prevTopics) => {
        const updatedTopics = [...prevTopics];
        const selectedTopicComments = [...prevTopics[selectedTopic].comments];
        const newCommentObj = { author: "João", text: newComment }; // Definindo o autor como 'João'
        selectedTopicComments.push(newCommentObj);
        updatedTopics[selectedTopic] = {
          ...prevTopics[selectedTopic],
          comments: selectedTopicComments,
        };
        return updatedTopics;
      });
      setNewComment("");
    }
  };

  const exemplosDeMensagens: Topic[] = [
    {
      title: "Melhorias na Infraestrutura Urbana",
      comments: [
        {
          author: "Rita",
          text: "Seria ótimo se pudéssemos melhorar as estradas principais na cidade. Elas estão cheias de buracos!",
        },
        {
          author: "Edgar",
          text: "Concordo! Também precisamos de mais ciclovias para incentivar o uso de bicicletas.",
        },
      ],
    },
    {
      title: "Programas de Educação para Jovens",
      comments: [
        {
          author: "Rita",
          text: "Estou preocupado com a falta de programas educacionais para jovens. Precisamos investir mais na educação da próxima geração.",
        },
        {
          author: "Edgar",
          text: "Podemos considerar parcerias com escolas e organizações sem fins lucrativos para expandir as opções educacionais.",
        },
      ],
    },
    {
      title: "Evento Cultural na Praça Principal",
      comments: [
        {
          author: "Rita",
          text: "Que tal organizar um evento cultural na praça principal? Seria uma ótima maneira de unir a comunidade.",
        },
        {
          author: "Edgar",
          text: "Eu amo essa ideia! Poderíamos ter música ao vivo, barracas de comida e atividades para as crianças.",
        },
      ],
    },
  ];

  return (
    <IonPage >
    <IonHeader class="ion-no-border">
     <IonToolbar>
       <IonButtons  slot="start">
         <IonMenuButton color="dark" />
       </IonButtons>

     </IonToolbar>
   </IonHeader>

   <IonContent fullscreen className="ion-padding">
   <IonHeader class="ion-no-border" >
       <IonToolbar>
         <IonTitle size="large">Fórum</IonTitle>
       </IonToolbar>
   </IonHeader>
        <div className="ion-padding">
      

          {selectedTopic !== null ? (
            // Tópico Selecionado e Comentários
            <>
              <IonCard>
                <IonCardHeader>
                  <IonCardSubtitle>Comentários</IonCardSubtitle>
                  <IonCardTitle>{topics[selectedTopic].title}</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <IonList>
                    {topics[selectedTopic].comments.map((comment, index) => (
                      <IonItem key={index} lines="full">
                        <IonLabel
                          style={{
                            whiteSpace: "pre-line",
                            position: "relative",
                          }}
                        >
                          {comment.text}
                          <span
                            style={{
                              position: "absolute",
                              bottom: 0,
                              right: 0,
                            }}
                          >
                            {comment.author}
                          </span>
                        </IonLabel>
                      </IonItem>
                    ))}
                  </IonList>
                </IonCardContent>
              </IonCard>

              {/* Seção para adicionar comentário */}
              <IonItem className="ion-margin">
                <IonLabel position="floating">Adicionar Comentário</IonLabel>
                <IonInput
                  type="text"
                  value={newComment}
                  onIonChange={(e) => setNewComment(e.detail.value!)}
                />
              </IonItem>
              <IonButton expand="full" onClick={handleAddComment}>
                Adicionar Comentário
              </IonButton>

              {/* Botão para retroceder à lista de tópicos */}
              <IonButton expand="full" onClick={() => setSelectedTopic(null)}>
                Retroceder
              </IonButton>
            </>
          ) : (
            // Lista de Tópicos
            <IonList>
              {topics.map((topic, index) => (
                <IonCard key={index} onClick={() => handleSelectTopic(index)}>
                  <IonCardHeader>
                    <IonCardSubtitle>Tópico</IonCardSubtitle>
                    <IonCardTitle>{topic.title}</IonCardTitle>
                  </IonCardHeader>
                </IonCard>
              ))}
            </IonList>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Chat;
