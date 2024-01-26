import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Zoom from "react-medium-image-zoom";
import "./css/index.css";
import "./css/toolbar.css";
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCard,
  IonCardContent,
  IonText,
} from "@ionic/react";

interface NewsItem {
  title: string;
  subtitle: string;
  images: string[];
  description: string;
  data: string;
}
const newsData: NewsItem[] = [
  {
    title: "BI Distrital – Viana do Castelo",
    subtitle: "Infograma do observatório nacional (luta contra a pobreza)",
    images: ["assets/info_2.png", "assets/info_1.png"],
    description: "Infograma do observatório nacional (luta contra a pobreza)",
    data: "20/12/2023 10:34",
  },
  {
    title: "Parque eólico flutuante offshore",
    subtitle: "Infograma",
    images: ["assets/eolica.JPG"],
    description: "Descrição da Notícia 3",
    data: "20/02/2023 22:12",
  },
  {
    title: "Estaleiros Navais de Viana do Castelo",
    subtitle: "Da fundação à possivel extinção",
    images: ["assets/estaleiros.jpg"],
    description: "Descrição da Notícia 4",
    data: "02/01/2023 08:02",
  },
];

const Index: React.FC = () => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(
    newsData[0]
  );
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(0);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true, // Adicione esta linha para mostrar as setas
  };

  const handleCardClick = (index: number) => {
    setSelectedNews(newsData[index]);
    setSelectedCardIndex(index);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton color="dark" />
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding ionicc">
        <IonHeader>
          <IonToolbar>
            <IonTitle style={{ marginBottom: "20px" }} size="large">
              Notícias
            </IonTitle>
          </IonToolbar>
        </IonHeader>
        {selectedNews && selectedNews.images.length > 1 ? (
          <div className="slider-container">
            <Slider {...sliderSettings}>
              {selectedNews.images.map((image, index) => (
                <Zoom key={index}>
                  <div className="slider-card">
                    <img
                      src={image}
                      alt={selectedNews.title}
                      style={{ width: "100%", height: "100%" }}
                    />
                  </div>
                </Zoom>
              ))}
            </Slider>
          </div>
        ) : (
          selectedNews && (
            <Zoom>
              <img
                src={selectedNews.images[0]}
                alt={selectedNews.title}
                className="image-container"
              />
            </Zoom>
          )
        )}

        <div>
          {newsData.map((news, index) => (
            <IonCard
              key={index}
              onClick={() => handleCardClick(index)}
              className={index === selectedCardIndex ? "selected-card" : ""}
            >
              <IonCardHeader>
                <IonCardTitle>{news.title}</IonCardTitle>
                <IonCardSubtitle>{news.subtitle}</IonCardSubtitle>
              </IonCardHeader>
              <IonCardContent>
                <div className="date-text">{news.data}</div>
              </IonCardContent>
            </IonCard>
          ))}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Index;
