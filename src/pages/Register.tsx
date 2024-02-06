import React, {
  useState,
  useEffect,
  useReducer,
  useContext,
  useRef,
  ChangeEvent,
  FormEvent,
} from "react";
import { useHistory } from "react-router-dom";

import style from "./css/Login.module.css";
import Button from "../components/UI/Button/Button";
import AuthContext from "../components/context/auth-context";
import Input from "../components/UI/Input/Input";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import "./css/index.css";
import "./css/toolbar.css";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import {
  IonButtons,
  IonCard,
  IonContent,
  IonHeader,
  IonIcon,IonBackButton,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/react";
import { Console } from "console";

interface EmailState {
  value: string;
  isValid: boolean | null;
}

interface PassState {
  value: string;
  isValid: boolean | null;
}
interface NIFState {
  value: string;
  isValid: boolean | null;
}
interface nameState {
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

const NIFReducer = (
  state: NIFState,
  action: { type: string; val: string }
): NIFState => {
  if (action.type === "USER_INPUT") {
    return { value: action.val, isValid: action.val.trim().length === 9 };
  }
  if (action.type === "INPUT_BLUR") {
    return { value: state.value, isValid: state.value.trim().length === 9 };
  }
  return { value: "", isValid: false };
};

const nameReducer = (
  state: nameState,
  action: { type: string; val: string }
): nameState => {
  if (action.type === "USER_INPUT") {
    return { value: action.val, isValid: action.val.trim().length > 6 };
  }
  if (action.type === "INPUT_BLUR") {
    return { value: state.value, isValid: state.value.trim().length > 6 };
  }
  return { value: "", isValid: false };
};

const Register: React.FC = (props) => {
  const [formIsValid, setFormIsValid] = useState(false);
  const [CpassState, setCpassState] = useState("");

  const ctx = useContext(AuthContext);
  const history = useHistory();
  const handleButtonClick = () => {
    history.push("/Login");
  };

  const emailInputRef = useRef<HTMLInputElement>(null);
  const passInputRef = useRef<HTMLInputElement>(null);

  const NIFInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [emailState, dispatchEmail] = useReducer(emailReducer, {
    value: "",
    isValid: null,
  });

  const [passState, dispatchPass] = useReducer(passReducer, {
    value: "",
    isValid: null,
  });
  const [NIFState, dispatchNIF] = useReducer(NIFReducer, {
    value: "",
    isValid: null,
  });
  const [nameState, dispatchName] = useReducer(nameReducer, {
    value: "",
    isValid: null,
  });

  const { isValid: emailIsValid } = emailState;
  const { isValid: passIsValid } = passState;
  const { isValid: NIFIsValid } = NIFState;
  const { isValid: nameIsValid } = nameState;

  useEffect(() => {
    const identifier: NodeJS.Timeout = setTimeout(() => {
      console.log("check validity");
      console.log(
        "email: " + emailIsValid,
        "pass: " + passIsValid,
        "NIF: " + NIFIsValid,
        "Nome: " + nameIsValid
      );
      setFormIsValid(
        (prevFormIsValid) =>
          emailIsValid! && passIsValid! && NIFIsValid! && nameIsValid!
      );
    }, 500);

    return () => {
      console.log("CleanUp");
      clearTimeout(identifier);
    };
  }, [emailIsValid, passIsValid, NIFIsValid, nameIsValid]);

  const emailChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    dispatchEmail({ type: "USER_INPUT", val: event.target.value });
  };

  const passwordChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    dispatchPass({ type: "USER_INPUT", val: event.target.value });
  };
  const CpasswordChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    setCpassState(event.target.value);
  };

  const NIFChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    dispatchNIF({ type: "USER_INPUT", val: event.target.value });
  };

  const nameChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    dispatchName({ type: "USER_INPUT", val: event.target.value });
  };

  const validateEmailHandler = () => {
    dispatchEmail({ type: "INPUT_BLUR", val: "" });
  };

  const validatePasswordHandler = () => {
    dispatchPass({ type: "INPUT_BLUR", val: "" });
  };

  const validateNIFHandler = () => {
    dispatchNIF({ type: "INPUT_BLUR", val: "" });
  };
  const validateNameHandler = () => {
    dispatchName({ type: "INPUT_BLUR", val: "" });
  };
  const emptyFunction = () => {
    //notEmptyMDF
  };
  
  const submitHandler = async (event: FormEvent) => {
    event.preventDefault();

    if (formIsValid && passState.value === CpassState) {
      const auth = getAuth();
      const db = getFirestore();
      try {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          emailState.value,
          passState.value
        );
        const user = userCredential.user;

        // Adicionar dados do usuário à coleção "Utilizadores"
        await addDoc(collection(db, "Utilizadores"), {
          email: user.email,
          nif: NIFState.value,
          nome: nameState.value,
          imagem: "https://firebasestorage.googleapis.com/v0/b/demola-12912.appspot.com/o/Utilizadores%2Futilizador.png?alt=media&token=52cd3169-c177-49b5-ad12-e6157bbd3cb4",
          criacao: serverTimestamp(),
        });

        // Registration successful, do something like redirect to another page
        console.log("User registered successfully:", user);
        history.push("/Login");
      } catch (error) {
        console.error("Error registering user:", error);
      }
    } else if (!nameIsValid) {
      nameInputRef.current?.focus();
    } else if (!NIFIsValid) {
      NIFInputRef.current?.focus();
    } else if (!emailIsValid) {
      emailInputRef.current?.focus();
    } else if (!passIsValid) {
      passInputRef.current?.focus();
    }
  };
  return (
    <IonPage>
      <IonHeader class="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/Index" color="dark" />
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent
        fullscreen
        className={`${style.customBackground}`}
        scrollEvents={true}
      >
        <IonCard className={style.login}>
          <img src="/assets/logo.png" className={style.logo}></img>
          <form onSubmit={submitHandler}>
            <Input
              ref={nameInputRef}
              isValid={nameIsValid}
              label="Nome"
              id="nome"
              type="text"
              value={nameState.value}
              onChange={nameChangeHandler}
              onBlur={validateNameHandler}
            />
            <Input
              ref={NIFInputRef}
              isValid={NIFIsValid}
              label="NIF"
              id="nif"
              type="number"
              value={NIFState.value}
              onChange={NIFChangeHandler}
              onBlur={validateNIFHandler}
            />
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
            <Input
              isValid={null}
              label="Confirme a password"
              id="Cpassword"
              type="password"
              value={CpassState}
              onChange={CpasswordChangeHandler}
              onBlur={emptyFunction}
            />
            {passState.value.length > 0 &&
              CpassState.length > 0 &&
              passState.value !== CpassState && <p>Passwords Diferentes</p>}
            <div className={style.actions}>
              <Button type="submit" className={style.btn}>
                Registar
              </Button>

             
            </div>
          </form>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Register;