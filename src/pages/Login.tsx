import React, {
  useState,
  useEffect,
  useReducer,
  useContext,
  useRef,
  ChangeEvent,
  FormEvent,
} from "react";
import firebase from "firebase/app";

import style from "./css/Login.module.css";
import Button from "../components/UI/Button/Button";
import AuthContext from "../components/context/auth-context";
import Input from "../components/UI/Input/Input";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useHistory } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import "./css/index.css";
import "./css/toolbar.css";
import "firebase/auth";
import {
  IonButtons,
  IonCard,
  IonCol,
  IonAlert,
  IonGrid,
  IonRow,
  IonContent,
  IonHeader,
  IonIcon,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/react";
import { lockClosed } from "ionicons/icons";

// Import the functions you need from the SDKs you need

import { getAnalytics } from "firebase/analytics";

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAyNw8lw1DmHfG13BQZFS9b8gvKY7mvlnU",
  authDomain: "demola-12912.firebaseapp.com",
  projectId: "demola-12912",
  storageBucket: "demola-12912.appspot.com",
  messagingSenderId: "951594490971",
  appId: "1:951594490971:web:5502ac11525cb92488337e",
  measurementId: "G-R19WCW6F1F",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app };

interface EmailState {
  value: string;
  isValid: boolean | null;
}

interface PassState {
  value: string;
  isValid: boolean | null;
}

const emailReducer = (
  state: EmailState,
  action: { type: string; val: string }
): EmailState => {
  if (action.type === "USER_INPUT") {
    return { value: action.val, isValid: action.val.includes("@") };
  }
  if (action.type === "INPUT_BLUR") {
    return { value: state.value, isValid: state.value!.includes("@") };
  }
  return { value: "", isValid: false };
};

const passReducer = (
  state: PassState,
  action: { type: string; val: string }
): PassState => {
  if (action.type === "USER_INPUT") {
    return { value: action.val, isValid: action.val.trim().length > 6 };
  }
  if (action.type === "INPUT_BLUR") {
    return { value: state.value, isValid: state.value.trim().length > 6 };
  }
  return { value: "", isValid: false };
};

const Login: React.FC = (props) => {
  const [rememberCredentials, setRememberCredentials] = useState(false);
  const [formIsValid, setFormIsValid] = useState(false);
  const [showAlert, setShowAlert] = useState(false); // State para mostrar ou ocultar o alerta
  const [showAlertLoginBemsucedido, setshowAlertLoginBemsucedido] =
    useState(false); // State para mostrar ou ocultar o alerta
  const [alertMessage, setAlertMessage] = useState(""); // Mensagem a ser exibida no alerta
  const ctx = useContext(AuthContext);
  useEffect(() => {
    const rememberedEmail = localStorage.getItem("email");
    const rememberedPassword = localStorage.getItem("password");

    if (rememberedEmail && rememberedPassword) {
      dispatchEmail({ type: "USER_INPUT", val: rememberedEmail });
      dispatchPass({ type: "USER_INPUT", val: rememberedPassword });
      setRememberCredentials(true);
    }
  }, []);
  const handleButtonClick = () => {
    history.push("/Register");
  };

  const emailInputRef = useRef<HTMLInputElement>(null);
  const passInputRef = useRef<HTMLInputElement>(null);

  const [emailState, dispatchEmail] = useReducer(emailReducer, {
    value: "",
    isValid: null,
  });

  const [passState, dispatchPass] = useReducer(passReducer, {
    value: "",
    isValid: null,
  });

  const { isValid: emailIsValid } = emailState;
  const { isValid: passIsValid } = passState;

  useEffect(() => {
    const identifier: NodeJS.Timeout = setTimeout(() => {
      console.log("check validity");
      console.log("email: " + emailIsValid, "pass: " + passIsValid);
      setFormIsValid((prevFormIsValid) => emailIsValid! && passIsValid!);
    }, 500);

    return () => {
      console.log("CleanUp");
      clearTimeout(identifier);
    };
  }, [emailIsValid, passIsValid]);

  const emailChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    dispatchEmail({ type: "USER_INPUT", val: event.target.value });
  };

  const passwordChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    dispatchPass({ type: "USER_INPUT", val: event.target.value });
  };

  const validateEmailHandler = () => {
    dispatchEmail({ type: "INPUT_BLUR", val: "" });
  };

  const validatePasswordHandler = () => {
    dispatchPass({ type: "INPUT_BLUR", val: "" });
  };
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const history = useHistory();
  const submitHandler = async (event: FormEvent) => {
    event.preventDefault();

    try {
      const response = await signInWithEmailAndPassword(
        auth,
        emailState.value,
        passState.value
      );

      // Check if login was successful
      if (response.user) {
        console.log("Login successful. Logging in...");
        ctx.onLogin(emailState.value, passState.value);

        // Salvar credenciais se a caixa de seleção estiver marcada
        if (rememberCredentials) {
          localStorage.setItem("email", emailState.value);
          localStorage.setItem("password", passState.value);
        }

        setshowAlertLoginBemsucedido(true);

        // Redirecionar para a página de índice após 1 segundo
        setTimeout(() => {
          setshowAlertLoginBemsucedido(false);
          history.push("/index");
        }, 1500);
      } else {
        console.error("Login failed");
        setShowAlert(true);
      }
    } catch (error) {
      // Check the type of error
      if (error instanceof Error) {
        console.error("Error during login:", error.message);
        setShowAlert(true);
      } else {
        console.error("Unknown error during login");
      }
    }
  };

  return (
    <IonPage>
      <IonContent
        fullscreen
        className={`${style.customBackground} ion-align-items-center`}
        scrollEvents={true}
      >
        <div className="ion-padding">
          <IonGrid className="ion-align-items-center ion-justify-content-center">
            <IonRow>
              <IonCol size="12" size-md="6" offsetMd="3">
                <IonCard className={style.login}>
                  <img
                    src="/assets/logo.png"
                    className={style.logo}
                    alt="Logo"
                  ></img>
                  <form onSubmit={submitHandler}>
                    <Input
                      ref={emailInputRef}
                      isValid={emailIsValid}
                      label="E-mail"
                      id="email"
                      type="email"
                      value={emailState.value}
                      onChange={emailChangeHandler}
                      onBlur={validateEmailHandler}
                    ></Input>
                    <Input
                      ref={passInputRef}
                      isValid={passIsValid}
                      label="Password"
                      id="password"
                      type="password"
                      value={passState.value}
                      onChange={passwordChangeHandler}
                      onBlur={validatePasswordHandler}
                    />
                    <p
                      style={{
                        marginTop: "-12px",
                        fontSize: "smaller",
                        textAlign: "center",
                        alignItems: "flex-start",
                      }}
                    >
                      Não te lembras da tua palavra-passe?
                    </p>

                    <div
                      style={{ marginTop: "20px" }}
                      className={style.rememberCheckbox}
                    >
                      <label htmlFor="remember">Lembrar:</label>
                      <input
                        type="checkbox"
                        id="remember"
                        checked={rememberCredentials}
                        onChange={(e) =>
                          setRememberCredentials(e.target.checked)
                        }
                      />
                    </div>

                    <div className={style.actions}>
                      <Button type="submit" className={style.btn}>
                        Login
                      </Button>
                      <Button className={style.btn} onClick={handleButtonClick}>
                        Registar
                      </Button>
                    </div>
                  </form>
                </IonCard>
              </IonCol>
            </IonRow>
          </IonGrid>
        </div>
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Aviso"
          message="Email ou palavra-passe incorreta"
          buttons={["OK"]}
        />
        <IonAlert
          isOpen={showAlertLoginBemsucedido}
          onDidDismiss={() => setshowAlertLoginBemsucedido(false)}
          header="Sucesso"
          message="Login bem sucedido"
        />
      </IonContent>
    </IonPage>
  );
};

export default Login;
