import React, { useState,useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Zoom from "react-medium-image-zoom";
import "./css/index.css";
import "./css/toolbar.css";
import joaoImage from "../assets/joao.jpg";
import { heart,heartOutline,share,shareOutline,bookmark,bookmarkOutline,chevronDown,chevronUp,person,home,search } from
'ionicons/icons';
import {
IonButtons,IonFooter,
IonContent,IonSearchbar,
IonHeader,
IonMenuButton,
IonPage,
IonTitle,
IonToolbar,IonThumbnail,
IonCardHeader,
IonCardTitle,
IonCardSubtitle,
IonCard,
IonCardContent,
IonText,
IonRow,
IonCol,
IonIcon,
} from "@ionic/react";
interface NewsItem {
title: string;
subtitle: string;
images: string[];
description: string;
data: string;
logo:string;
}
const newsData: NewsItem[] = [
{
title: "BI Distrital – Viana do Castelo",
subtitle: "Infograma do observatório nacional (luta contra a pobreza)",
images: ["assets/info_2.png", "assets/info_1.png"],
description: "Infograma do observatório nacional (luta contra a pobreza)",
data: "20/12/2023 10:34",
logo: "assets/logo.png"
},
{
title: "Parque eólico flutuante offshore",
subtitle: "Infograma",
images: ["assets/eolica.JPG"],
description: "Descrição da Notícia 3",
data: "20/02/2023 22:12",logo: "assets/logo.png"
},
{
title: "Estaleiros Navais de Viana do Castelo",
subtitle: "Da fundação à possivel extinção",
images: ["assets/estaleiros.jpg"],
description: "Descrição da Notícia 4",
data: "02/01/2023 08:02",logo: "assets/logo.png"
},
];

const Index: React.FC = () => {
const [favoriteStates, setFavoriteStates] = useState<boolean[]>(Array(newsData.length).fill(false));
  const [favoriteStates2, setFavoriteStates2] = useState<boolean[]>(Array(newsData.length).fill(false));
    const [expandedCardIndex, setExpandedCardIndex] = useState<number | null>(0);
    const contentRef = useRef<HTMLIonContentElement | null>(null);
      const handleFavoriteClick = (index: number) => {
      const newFavoriteStates = [...favoriteStates];
      
      newFavoriteStates[index] = !newFavoriteStates[index];
      setFavoriteStates(newFavoriteStates);
      };
      const [homeIconClicked, setHomeIconClicked] = useState(false);
      const [homeIconClicked2, setHomeIconClicked2] = useState(false);
      const handleFavoriteClick2 = (index: number) => {
      const newFavoriteStates = [...favoriteStates2];
      
      newFavoriteStates[index] = !newFavoriteStates[index];
      setFavoriteStates2(newFavoriteStates);
      };
      const homeIconColor = homeIconClicked ? 'rgb(171, 144, 55)' : 'rgb(0, 0, 0)';
      const homeIconColor2 = homeIconClicked2 ? 'rgb(171, 144, 55)' : 'rgb(0, 0, 0)';
      const handleCardClick = (index: number) => {
      setExpandedCardIndex(expandedCardIndex === index ? null : index);
      };
      
    const scrollToTop= () => {
        contentRef.current && contentRef.current.scrollToTop();
        
    };
    const [searchBarVisible, setSearchBarVisible] = useState(false);
    const handleSearchClick = async () => {
      setSearchBarVisible(!searchBarVisible);
      setHomeIconClicked2(true);
      // Aguarde a rolagem
      await scrollToTop();
  
      // Aguarde um pouco antes de redefinir o estado para false
      setTimeout(() => {
        setHomeIconClicked2(false);
      }, 300); // Ajuste o tempo conforme necessário
    };
    const handleHomeClick = async () => {
      setHomeIconClicked(true);
      setSearchBarVisible(false);
      // Aguarde a rolagem
      await scrollToTop();
  
      // Aguarde um pouco antes de redefinir o estado para false
      setTimeout(() => {
        setHomeIconClicked(false);
      }, 300); // Ajuste o tempo conforme necessário
    };
      const sliderSettings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true, // Adicione esta linha para mostrar as setas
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

        <IonContent fullscreen className="ion-padding " ref={contentRef} scrollEvents={true}>
        {searchBarVisible && <IonSearchbar placeholder="Procurar" />}
          <div>
            {newsData.map((news, index) => (
            <IonCard key={index}>
              <IonCardHeader onClick={()=> handleCardClick(index)}>
                <IonRow>
                  <IonCol size="2">
                    <IonThumbnail>
                      <img alt="Silhouette of mountains" src={news.logo} />
                    </IonThumbnail>
                  </IonCol>
                  <IonCol size="9">
                    <IonRow>
                      <IonCardTitle>Viana do Castelo</IonCardTitle>
                    </IonRow>
                    <IonRow>
                      <IonCardSubtitle style={{marginLeft: '-0px'}}>{news.data}</IonCardSubtitle>
                    </IonRow>
                  </IonCol>
                  <IonCol size="1">
                    <IonIcon icon={expandedCardIndex===index ? chevronUp : chevronDown}></IonIcon>
                  </IonCol>
                </IonRow>
                <div className="date-text" style={{marginTop: '20px'              
                }}>{news.title}</div>
              </IonCardHeader>
              {expandedCardIndex === index && (
              <IonCardContent>
                <Slider {...sliderSettings}>
                  {news.images.map((image, index) => (
                  <Zoom key={index}>
                    <div className="slider-card">
                      <img src={image} alt={news.title} style={{ width: "100%", height: "100%" }} />
                    </div>
                  </Zoom>
                  ))}
                </Slider>
                <div className={`ion-row-buttons ${expandedCardIndex===index ? 'expanded' : '' }`}>
                  <IonButtons slot="end" aria-label="Favorite" onClick={()=> handleFavoriteClick(index)}>
                    <IonIcon icon={favoriteStates[index] ? heart : heartOutline} style={{
                    color: favoriteStates[index] ? 'red' : 'black',
                    marginLeft: '10px',
                    marginTop: '30px',
                    fontSize: '24px',
                  }} />
                    <IonIcon icon={shareOutline} style={{
                    color: 'black',
                    marginLeft: '10px',
                    marginTop: '30px',
                    fontSize: '24px',
                  }} />
                  </IonButtons>
                  <IonButtons slot="end" className="bookmark-button" aria-label="Favorite" onClick={()=>
                    handleFavoriteClick2(index)}>
                    <IonIcon icon={favoriteStates2[index] ? bookmark : bookmarkOutline} style={{
                    color: favoriteStates2[index] ? 'black' : 'black',
                    marginLeft: '10px',
                    marginTop: '30px',
                    fontSize: '24px',
                  }} />
                  </IonButtons>
                </div>
              </IonCardContent>
              )}
            </IonCard>
            ))}
          </div>

        </IonContent>
        <IonFooter className="white-footer">
          <IonToolbar>
          <IonButtons slot="start" onClick={handleHomeClick}>
            <IonIcon
              icon={home}
              style={{
                marginLeft: '20px',
                fontSize: '24px',
                color: homeIconColor, 
              }}
            />
          </IonButtons>
          <IonButtons slot="start" onClick={handleSearchClick}>
            <IonIcon
              icon={search}
              style={{
                marginLeft: '20px',
                fontSize: '24px',
                color: homeIconColor2, 
              }}
            />
          </IonButtons>
            <IonButtons slot="end">
            <IonThumbnail slot="start" className="rounded-thumbnail" style={{ marginRight: '30px' }}>
              <img alt="Silhouette of mountains" src={joaoImage} />
            </IonThumbnail>
             
            </IonButtons>
          </IonToolbar>
        </IonFooter>
      </IonPage>
      );
      };

      export default Index;