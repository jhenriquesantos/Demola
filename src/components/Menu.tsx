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
} from "@ionic/react";

import { useLocation } from "react-router-dom";
import {
  homeSharp,
  informationCircleSharp,
  walletSharp,
  ribbonSharp,
  folderSharp,
  chatbubblesSharp,
  calendarSharp,
  carSharp,
  barChartSharp,
  sunny,
  sunnyOutline,
  sunnySharp,
} from "ionicons/icons";
import "./Menu.css";
import Divider from "../pages/css/Divider";

interface AppPage {
  title?: string; // Optional title for menu sections
  url?: string; // Optional URL for menu sections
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
        iosIcon: homeSharp,
        mdIcon: homeSharp,
      },
      {
        title: "Informação",
        url: "/Informacao",
        iosIcon: informationCircleSharp,
        mdIcon: informationCircleSharp,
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

      {
        title: "Meteorologia",
        url: "/Weather",
        iosIcon: sunnySharp,
        mdIcon: sunnySharp,
      },
    ],
  },
];

const Menu: React.FC = () => {
  const location = useLocation();

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
        <IonList id="inbox-list" lines="none">
          {appPages.map((section, sectionIndex) => (
            <React.Fragment key={sectionIndex}>
              {section.title && <IonListHeader>{section.title}</IonListHeader>}
              <Divider></Divider>
              {section.items.map((appPage, pageIndex) => (
                <IonMenuToggle key={pageIndex} autoHide={false}>
                  <IonItem
                    className={
                      location.pathname === appPage.url ? "selected" : ""
                    }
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
            </React.Fragment>
          ))}
        </IonList>
        <IonItem lines="none" id="logo-item" className="containers">
          <img
            src="/assets/logo.png"
            alt="Viana Logo"
            className="logo-thumbnail"
          />
        </IonItem>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;
