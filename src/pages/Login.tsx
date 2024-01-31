import React, {
  useState,
  useEffect,
  useReducer,
  useContext,
  useRef,
  ChangeEvent,
  FormEvent,
} from "react";

import Card from "../components/UI/Card/Card";
import style from "./css/Login.module.css";
import Button from "../components/UI/Button/Button";
import AuthContext from "../components/context/auth-context";
import Input from "../components/UI/Input/Input";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import "./css/index.css";
import "./css/toolbar.css";

import {
  IonButtons,
  IonCard,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonToolbar,
} from "@ionic/react";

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
  const [formIsValid, setFormIsValid] = useState(false);

  const ctx = useContext(AuthContext);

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
      setFormIsValid(emailIsValid ?? (false && passIsValid) ?? false);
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

  const submitHandler = (event: FormEvent) => {
    event.preventDefault();
    if (formIsValid) {
      console.log("Form is valid. Logging in...");
      ctx.onLogin(emailState.value, passState.value);
    } else if (!formIsValid) {
      emailInputRef.current?.focus();
    } else {
      passInputRef.current?.focus();
    }
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton color="dark" />
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding " scrollEvents={true}>
        <IonCard className={style.login}>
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
            />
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
            <div className={style.actions}>
              <Button type="submit" className={style.btn}>
                Login
              </Button>
              <Button className={style.btn} onClick={ctx.onLogout}>
                Logout
              </Button>
            </div>
          </form>
          {ctx.isLoggedIn && <h4>Logged</h4>}
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Login;
