import React, { useState,useRef,useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Zoom from "react-medium-image-zoom";
import "./css/index.css";
import "./css/toolbar.css";
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';
import { query, orderBy, limit } from 'firebase/firestore';
import { QuerySnapshot, DocumentData } from 'firebase/firestore';
import { heart,heartOutline,share,shareOutline,bookmark,bookmarkOutline,chevronDown,chevronUp,person,home,search,trash } from
'ionicons/icons';
import app from './firebaseConfig';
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
import { useHistory } from 'react-router-dom';
import { getFirestore, collection, getDocs,where,setDoc,doc,getDoc } from 'firebase/firestore';
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";

const Index: React.FC = () => {

const [news, setNews] = useState<Array<{ id:string,title: string; subtitle: string; imagem: string[]; description: string; data:
  string; logo: string; }>>([]);

  const fetchNews = async () => {
  try {
  const db = getFirestore(app);
  const newsCollection = collection(db, "Noticias");
  const orderedNewsCollection = query(newsCollection, orderBy("data", "asc"));
  const newsSnapshot = await getDocs(orderedNewsCollection);

  const newsData = newsSnapshot.docs.map((doc) => {
  const data = doc.data();
  return {
  id: doc.id,
  data: data.data || "",
  logo: data.logo || "",
  imagem: data.imagem || [],
  title: data.titulo || "",
  subtitle: data.subtitulo || "",
  description: data.description || "",
  };
  });

  console.log('Promises from Firestore:', newsData);
  setNews(newsData);
  } catch (error) {
  console.error("Error fetching promises:", error);
  }
  };

  useEffect(() => {
  fetchNews(); // Fetch news only once when the component mounts
  }, []);
  const [favoriteStates, setFavoriteStates] = useState<boolean[]>(Array(news.length).fill(false));
    const [favoriteStates2, setFavoriteStates2] = useState<boolean[]>(Array(news.length).fill(false));
      const [expandedCardIndex, setExpandedCardIndex] = useState<number | null>(0);
        const contentRef = useRef<HTMLIonContentElement | null>(null);
        const [pageLoaded, setPageLoaded] = useState<boolean>(false);
          const [homeIconClicked, setHomeIconClicked] = useState(false);
          const [homeIconClicked2, setHomeIconClicked2] = useState(false);
        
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

          // Remove the fetchNews() call from here

          // Aguarde um pouco antes de redefinir o estado para false
          setTimeout(() => {
          setHomeIconClicked2(false);
          }, 300); // Ajuste o tempo conforme necessário
          };
          const history = useHistory();

          const handleProfileClick = () => {
            // Navegue para a página de perfil quando a imagem do usuário for clicada
            history.push('/UserProfile');
            console.log("sdasd")
          };
          const handleHomeClick = async () => {
          setHomeIconClicked(true);
          setSearchBarVisible(false);

          // Aguarde a rolagem
          await scrollToTop();

          // Remove the fetchNews() call from here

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


          ///////////////////////////////////////////////////////////////////////////////////////////

          const auth = getAuth(); // Initialize Firebase auth
          const [userFoto, setuserFoto] = useState<string | null>(null);
          const userFotoFromFirestore: string | null = null;
          const [encodedUrl, setEncodedUrl] = useState<string | null>(null);
        
          useEffect(() => {
            const firestore = getFirestore(app);
          
            const unsubscribe = onAuthStateChanged(auth, async (user) => {
              if (user) {
                const userEmail = user.email;
          
                // Use the email to query the Utilizadores table to get the user's name
                const usersCollectionRef = collection(firestore, "Utilizadores");
                const querySnapshot = await getDocs(query(usersCollectionRef, where("email", "==", userEmail)));
          
                if (!querySnapshot.empty) {
                  // User with the given email was found in the Utilizadores table
                  const userData = querySnapshot.docs[0].data();
                  const userFotoFromFirestore = userData?.imagem || null; // Agora é string ou null
          
                 
          
                  // Verifique se a URL da imagem é válida
                  if (userFotoFromFirestore) {
                    setuserFoto(userFotoFromFirestore);
          
                    // Codifique a URL dentro do escopo do useEffect
                    const encodedUrl = encodeURIComponent(userFotoFromFirestore || '');
                   
                  } else {
                    console.error("URL da Imagem inválida:", userFotoFromFirestore);
                  }
                }
              }
            });
          
            return () => unsubscribe();
          }, [auth]);

          
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const handleFavoriteClick = async (index: number) => {


  const newFavoriteStates = [...favoriteStates];
  newFavoriteStates[index] = !newFavoriteStates[index];
  setFavoriteStates(newFavoriteStates);

  const auth = getAuth();
  const user = auth.currentUser;



  if (user) {
    const userEmail = user.email; // Obter o email do usuário

    const db = getFirestore(app);

    try {
      // Consultar a coleção "Utilizadores" para encontrar o documento com o email do usuário
      const userQuerySnapshot = await getDocs(query(collection(db, "Utilizadores"), where("email", "==", userEmail)));

      // Verificar se há algum documento retornado pela consulta
      if (!userQuerySnapshot.empty) {
        // Obter o primeiro documento (assumindo que há apenas um documento para cada usuário)
        const userDoc = userQuerySnapshot.docs[0];

     

        const noticiasLikes = userDoc.data().likesNoticias || [];

        

        const updatednoticiasLikes = newFavoriteStates[index]
          ? [...noticiasLikes, news[index].id]
          : noticiasLikes.filter((id: string) => id !== news[index].id);

      

        // Atualizar o documento do usuário com as notícias guardadas atualizadas
        await setDoc(userDoc.ref, { likesNoticias: updatednoticiasLikes }, { merge: true });

       
      } else {
        console.log("Nenhum documento encontrado para o email do usuário:", userEmail);
      }
    } catch (error) {
      console.error("Erro ao consultar o Firestore:", error);
    }
  }

  
};

const handleFavoriteClick2 = async (index: number) => {
 

  const newFavoriteStates = [...favoriteStates2];
  newFavoriteStates[index] = !newFavoriteStates[index];
  setFavoriteStates2(newFavoriteStates);

  const auth = getAuth();
  const user = auth.currentUser;

  

  if (user) {
    const userEmail = user.email; // Obter o email do usuário

    const db = getFirestore(app);

    try {
      // Consultar a coleção "Utilizadores" para encontrar o documento com o email do usuário
      const userQuerySnapshot = await getDocs(query(collection(db, "Utilizadores"), where("email", "==", userEmail)));

      // Verificar se há algum documento retornado pela consulta
      if (!userQuerySnapshot.empty) {
        // Obter o primeiro documento (assumindo que há apenas um documento para cada usuário)
        const userDoc = userQuerySnapshot.docs[0];

     

        const noticiasGuardadas = userDoc.data().noticiasGuardadas || [];

        

        const updatedNoticiasGuardadas = newFavoriteStates[index]
          ? [...noticiasGuardadas, news[index].id]
          : noticiasGuardadas.filter((id: string) => id !== news[index].id);

      

        // Atualizar o documento do usuário com as notícias guardadas atualizadas
        await setDoc(userDoc.ref, { noticiasGuardadas: updatedNoticiasGuardadas }, { merge: true });

       
      } else {
        console.log("Nenhum documento encontrado para o email do usuário:", userEmail);
      }
    } catch (error) {
      console.error("Erro ao consultar o Firestore:", error);
    }
  }

  
};
//Verficar quais noticias estao com like
useEffect(() => {
  const isNewsLiked = async (userEmail: string, newsId: string) => {
    if (!userEmail) return false; // Verifica se o email é nulo e retorna false

    const db = getFirestore(app);
    const usersCollectionRef = collection(db, "Utilizadores");
    const querySnapshot = await getDocs(query(usersCollectionRef, where("email", "==", userEmail)));

    if (!querySnapshot.empty) {
      const userData = querySnapshot.docs[0].data();
      const noticiasLike = userData.likesNoticias || [];
      return noticiasLike.includes(newsId);
    }
    return false;
  };

  const auth = getAuth();
  const user = auth.currentUser;

  if (user) {
    const userEmail = user.email;

    const updatedFavoriteStates = news.map(async (item) => {
      const isSavedLikes = await isNewsLiked(userEmail || '', item.id); // Usa userEmail || '' para garantir que userEmail não seja nulo
      return isSavedLikes;
    });

    Promise.all(updatedFavoriteStates).then((results) => {
      setFavoriteStates(results);
    });
  }
}, [news]);

//Verficar quais noticias estao guardardas
useEffect(() => {
  // Esta função será executada sempre que a página for carregada
  const loadPage = async () => {
    const isNewsSaved = async (userEmail: string, newsId: string) => {
      if (!userEmail) return false;

      const db = getFirestore(app);
      const usersCollectionRef = collection(db, "Utilizadores");
      const querySnapshot = await getDocs(query(usersCollectionRef, where("email", "==", userEmail)));

      if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0].data();
        const noticiasGuardadas = userData.noticiasGuardadas || [];
        return noticiasGuardadas.includes(newsId);
      }
      return false;
    };

    const auth = getAuth();
    const user = auth.currentUser;

    if (user) {
      const userEmail = user.email;

      const updatedFavoriteStates2 = news.map(async (item) => {
        const isSaved = await isNewsSaved(userEmail || '', item.id);
        return isSaved;
      });

      Promise.all(updatedFavoriteStates2).then((results) => {
        setFavoriteStates2(results);
      });
    }
  };

  // Execute a função ao carregar a página apenas se a página ainda não tiver sido carregada
  if (!pageLoaded || history.action === 'POP') {
    loadPage();
    setPageLoaded(true); // Defina pageLoaded como true após carregar a página pela primeira vez
  }
}, [news, pageLoaded]); 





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
                {searchBarVisible &&
                <IonSearchbar placeholder="Procurar" />}
                <div>
                  {news.map((news, index) => (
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
                      {Array.isArray(news.imagem) && news.imagem.length > 1 ? (
                      <Slider {...sliderSettings}>
                        {news.imagem.map((image, imageIndex) => (
                        <Zoom key={imageIndex}>
                          <div className="slider-card">
                            <img src={image} alt={news.title} style={{ width: "100%", height: "100%" }} />
                          </div>
                        </Zoom>
                        ))}
                      </Slider>
                      ) : (
                      <div className="single-image">
                        {/* Render a single image without the Slider */}
                        <Zoom>
                          <div className="slider-card">
                            <img src={news.imagem[0]} alt={news.title} style={{ width: "100%", height: "100%" }} />
                          </div>
                        </Zoom>
                      </div>
                      )}
                      <div className={`ion-row-buttons ${expandedCardIndex===index ? 'expanded' : '' }`}>
                        {/* Rest of your code for buttons */}
                      </div>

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
                    <IonIcon icon={home} style={{
                marginLeft: '20px',
                fontSize: '24px',
                color: homeIconColor, 
              }} />
                  </IonButtons>
                  <IonButtons slot="start" onClick={handleSearchClick}>
                    <IonIcon icon={search} style={{
                marginLeft: '20px',
                fontSize: '24px',
                color: homeIconColor2, 
              }} />
                  </IonButtons>
                  <IonButtons  onClick={handleProfileClick} slot="end">
                  <IonThumbnail
                    slot="start"
                    className="rounded-thumbnail"
                    style={{ marginRight: '30px' }}
                    // Adicione o evento de clique
                  >
                    <img src={userFoto || ''} />
                  </IonThumbnail>
                </IonButtons>
                </IonToolbar>
              </IonFooter>
            </IonPage>
            );
            };

            export default Index;