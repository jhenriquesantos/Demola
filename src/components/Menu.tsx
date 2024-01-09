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
  barChartSharp,
  car,
  carSharp,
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
    title: "Enviar Relatórios",
    url: "/Reports",
    iosIcon: documentSharp,
    mdIcon: documentSharp,
  },
  {
    title: "Listagem Relatórios",
    url: "/ReportsView",
    iosIcon: folderSharp,
    mdIcon: folderSharp,
  },
  {
    title: "Inqueritos",
    url: "/Inqueritos",
    iosIcon: readerSharp,
    mdIcon: readerSharp,
  },
  {
    title: "Fórum",
    url: "/Chat",
    iosIcon: chatbubblesSharp,
    mdIcon: chatbubblesSharp,
  },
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
    title: "Comparar",
    url: "/Comparar",
    iosIcon: barChartSharp,
    mdIcon: barChartSharp,
  },
<<<<<<< HEAD
  {
    title: 'Servicos',
    url: '/Servicos',
    iosIcon: calendarOutline,
    mdIcon: calendarSharp
  },
 
=======
>>>>>>> origin/Charts
];

const Menu: React.FC = () => {
  const location = useLocation();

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
<<<<<<< HEAD
          
        
         
        </IonList>

      
=======
        </IonList>
>>>>>>> origin/Charts
      </IonContent>
    </IonMenu>
  );
};

export default Menu;
