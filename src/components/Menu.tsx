import React, { useEffect, useState } from "react";
import {
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
} from "@ionic/react";
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  query,
  getDocs,
  where,
} from "firebase/firestore";
import { useLocation, useHistory } from "react-router-dom";
import {
  homeSharp,
  informationCircleSharp,
  walletSharp,
  newspaperSharp,
  ribbonSharp,
  folderSharp,
  chatbubblesSharp,
  calendarSharp,
  peopleSharp,clipboardSharp,
  carSharp,
  barChartSharp,
  logOutSharp,
} from "ionicons/icons";
import "./Menu.css";
import app from "../pages/firebaseConfig";

interface AppPage {
  title?: string;
  url?: string;
  iosIcon?: string;
  mdIcon?: string;
}

const appPages: (AppPage & { items: AppPage[] })[] = [
  {
    title: "Município",
    items: [
      {
        title: "Notícias",
        url: "/Index",
        iosIcon: newspaperSharp,
        mdIcon: newspaperSharp,
      },
      {
        title: "Câmara Municipal",
        url: "/Informacao",
        iosIcon: peopleSharp,
        mdIcon: peopleSharp,
      },
      {
        title: "Despesas",
        url: "/Contas",
        iosIcon: walletSharp,
        mdIcon: walletSharp,
      },
      {
        title: "Compromissos",
        url: "/Promessas",
        iosIcon: ribbonSharp,
        mdIcon: ribbonSharp,
      },
      {
        title: "Estatísticas",
        url: "/Comparar",
        iosIcon: barChartSharp,
        mdIcon: barChartSharp,
      },
     
    ],
  },
  {
    title: "Cidadão",
    items: [
      {
        title: "Ocorrências",
        url: "/Reports2",
        iosIcon: folderSharp,
        mdIcon: folderSharp,
      },
      {
        title: "Fórum",
        url: "/Chat",
        iosIcon: chatbubblesSharp,
        mdIcon: chatbubblesSharp,
      },
      {
        title: "Inquéritos",
        url: "/Inqueritos",
        iosIcon: clipboardSharp,
        mdIcon: clipboardSharp,
      },
    ],
  },
  {
    title: "Explorar",
    items: [
      {
        title: "Eventos locais",
        url: "/Calendario",
        iosIcon: calendarSharp,
        mdIcon: calendarSharp,
      },
      {
        title: "Servicos",
        url: "/Servicos",
        iosIcon: carSharp,
        mdIcon: carSharp,
      },
    ],
  },
];

const Menu: React.FC = () => {
  const location = useLocation();
  const history = useHistory();
  const auth = getAuth(); // Initialize Firebase auth
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const firestore = getFirestore(app);

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userEmail = user.email;

        // Use the email to query the Utilizadores table to get the user's name
        const usersCollectionRef = collection(firestore, "Utilizadores");
        const querySnapshot = await getDocs(
          query(usersCollectionRef, where("email", "==", userEmail))
        );

        if (!querySnapshot.empty) {
          // User with the given email was found in the Utilizadores table
          const userData = querySnapshot.docs[0].data();
          const userNameFromFirestore = userData?.nome || null; // Ensure nome exists in userData
          setUserName(userNameFromFirestore);
        }
      }
    });

    return () => unsubscribe();
  }, [auth]);

  const handleMenuItemClick = (url: string) => {
    history.push(url);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // Redirect to the login page after logout
      history.push("/Login");
    } catch (error) {
      // Check the type of error
      if (error instanceof Error) {
        console.error("Error during logout:", error.message);
      } else {
        console.error("Unknown error during logout");
      }
    }
  };

  // Render menu only if not on the login page
  if (location.pathname === "/Login" || location.pathname === "/Register") {
    return null;
  }
  

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
        <IonItem lines="none" detail={false} className="user-welcome">
          <IonLabel>
            <strong>Bem-vindo,</strong> {userName}
          </IonLabel>
        </IonItem>
        <IonList id="inbox-list" lines="none">
          {appPages.map((section, sectionIndex) => (
            <React.Fragment key={sectionIndex}>
              {section.title && (
                <IonListHeader key={`header-${sectionIndex}`}>
                  {section.title}
                </IonListHeader>
              )}
              {section.items.map((appPage, pageIndex) => (
                <IonMenuToggle key={pageIndex} autoHide={false}>
                  <IonItem
                    key={`item-${sectionIndex}-${pageIndex}`}
                    className={
                      location.pathname === appPage.url ? "selected" : ""
                    }
                    onClick={() => handleMenuItemClick(appPage.url || "")}
                    lines="none"
                    detail={false}
                    style={{
                      marginTop: "10px",
                      marginBottom: "10px",
                    }}
                  >
                    <IonIcon
                      aria-hidden="true"
                      slot="start"
                      ios={appPage.iosIcon}
                      md={appPage.mdIcon}
                    />
                    <IonLabel>{appPage.title}</IonLabel>
                  </IonItem>
                </IonMenuToggle>
              ))}
            </React.Fragment>
          ))}
        </IonList>

        <IonMenuToggle autoHide={false}>
          <IonItem
            style={{ marginTop: "05px", marginBottom: "10px" }}
            className="logout-item"
            onClick={handleLogout}
            lines="none"
            detail={false}
          >
            <IonIcon
              ios={logOutSharp}
              md={logOutSharp}
              style={{ fontSize: "24px" }}
            />
            <IonLabel style={{ marginLeft: "30px" }}>Sair</IonLabel>
          </IonItem>
        </IonMenuToggle>

        <IonMenuToggle>
          <IonItem
            lines="none"
            id="logo-item"
            className="ion-align-items-center"
          >
            <img
              src="/assets/logo.png"
              alt="Viana Logo"
              className="logo-thumbnail"
            />
          </IonItem>
        </IonMenuToggle>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;
