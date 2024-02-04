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

import { useLocation, useHistory } from "react-router-dom";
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
        title: "Login",
        url: "/Login",
        iosIcon: homeSharp,
        mdIcon: homeSharp,
      },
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
    ],
  },
];

const Menu: React.FC = () => {
  const location = useLocation();
  const history = useHistory();

  const handleMenuItemClick = (url: string) => {
    history.push(url);
  };

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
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
                    style={{ marginTop: "10px", marginBottom: "10px" }}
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
        <IonItem lines="none" id="logo-item" className="ion-align-items-center">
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
