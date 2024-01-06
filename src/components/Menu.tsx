import React from "react";
import {
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonNote,
} from "@ionic/react";

import { useLocation } from "react-router-dom";
import {
  homeOutline,
  homeSharp,
  documentSharp,
  informationCircleOutline,
  informationCircleSharp,
  readerOutline,
  readerSharp,
  calendarOutline,
  calendarSharp,
  documentOutline,
  bookmarkOutline,
  walletOutline,
  walletSharp,
  chatbubblesSharp,
  chatbubblesOutline,
  mailOutline,
  mailSharp,
  folderOutline,
  folderSharp,
  ribbonOutline,
  ribbonSharp,
  warningOutline,
  warningSharp,
} from "ionicons/icons";
import "./Menu.css";

interface AppPage {
  url: string;
  iosIcon: string;
  mdIcon: string;
  title: string;
}

const appPages: AppPage[] = [
  {
    title: "Inicio",
    url: "/Index",
    iosIcon: homeOutline,
    mdIcon: homeSharp,
  },
  {
    title: "Informação",
    url: "/Informacao",
    iosIcon: informationCircleOutline,
    mdIcon: informationCircleSharp,
  },
  {
    title: "Despesas",
    url: "/Contas",
    iosIcon: walletOutline,
    mdIcon: walletSharp,
  },
  {
    title: "Compromissos",
    url: "/Promessas",
    iosIcon: ribbonOutline,
    mdIcon: ribbonSharp,
  },
  {
    title: "Enviar Relatórios",
    url: "/Reports",
    iosIcon: documentOutline,
    mdIcon: documentSharp,
  },
  {
    title: "Listagem Relatórios",
    url: "/ReportsView",
    iosIcon: folderOutline,
    mdIcon: folderSharp,
  },
  {
    title: "Inqueritos",
    url: "/Inqueritos",
    iosIcon: readerOutline,
    mdIcon: readerSharp,
  },
  {
    title: "Fórum",
    url: "/Chat",
    iosIcon: chatbubblesOutline,
    mdIcon: chatbubblesSharp,
  },
  {
    title: "Eventos locais",
    url: "/Calendario",
    iosIcon: calendarOutline,
    mdIcon: calendarSharp,
  },
  {
    title: "Servicos",
    url: "/Servicos",
    iosIcon: calendarOutline,
    mdIcon: calendarSharp,
  },
  {
    title: "Comparar",
    url: "/Comparar",
    iosIcon: calendarOutline,
    mdIcon: calendarSharp,
  },
];

const labels = ["Family", "Friends", "Notes", "Work", "Travel", "Reminders"];

const Menu: React.FC = () => {
  const location = useLocation();
  // ... (o código anterior permanece inalterado)

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
        <IonList id="inbox-list">
          <IonListHeader>Viana do Castelo</IonListHeader>
          {appPages.map((appPage, index) => (
            <IonMenuToggle key={index} autoHide={false}>
              <IonItem
                className={location.pathname === appPage.url ? "selected" : ""}
                routerLink={appPage.url}
                routerDirection="none"
                lines="none"
                detail={false}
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
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;
