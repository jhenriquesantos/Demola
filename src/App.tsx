import React from "react";
import {
  IonApp,
  IonRouterOutlet,
  IonSplitPane,
  setupIonicReact,
} from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Redirect, Route } from "react-router-dom";
import Menu from "./components/Menu";

import Reports from "./pages/Weather";

import Contas from "./pages/Contas";
import Promessas from "./pages/Promessas";
import Chat from "./pages/Chat";
import Calendario from "./pages/Calendario";
import Inqueritos from "./pages/Inqueritos";
import Weather from "./pages/Weather";
import Servicos from "./pages/Servicos";
import Comparar from "./pages/Comparar";
import Login from "./pages/Login";

import Reports2 from "./pages/Reports2";
import Index from "./pages/Index";
/* Core CSS required for Ionic components to work properly */
import "@ionic/react/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

/* Theme variables */
import "./theme/variables.css";
import Informacao from "./pages/Informacao";
import Register from "./pages/Register";

setupIonicReact();

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <IonSplitPane contentId="main">
          <Menu />
          <IonRouterOutlet id="main">
            <Route path="/" exact={true}>
              <Redirect to="/Index" />
            </Route>
            <Route path="/Chat" component={Chat} exact />
            <Route path="/Weather" component={Weather} exact />

            <Route path="/Promessas" component={Promessas} exact />
            <Route path="/Contas" component={Contas} exact />
            <Route path="/Calendario" component={Calendario} exact />
            <Route path="/Inqueritos" component={Inqueritos} exact />
            <Route path="/Informacao" component={Informacao} exact />
            <Route path="/Servicos" component={Servicos} exact />
            <Route path="/Reports2" component={Reports2} exact />

            <Route path="/Comparar" component={Comparar} exact />
            <Route path="/Index" component={Index} exact />
            <Route path="/Login" component={Login} exact />
            <Route path="/Register" component={Register} exact />
            <Route path="/page/:name" exact={true}></Route>
            <Route> </Route>
          </IonRouterOutlet>
        </IonSplitPane>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
