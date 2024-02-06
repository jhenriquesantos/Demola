import React, {
  useRef,
  useImperativeHandle,
  ChangeEvent,
  FocusEvent,
} from "react";
import styles from "./Input.module.css";

interface InputProps {
  isValid: boolean | null;
  label: string;
  id: string;
  type: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onBlur: (event: FocusEvent<HTMLInputElement>) => void;
}

interface InputRef {
  focus: () => void;
}

const Input = React.forwardRef<InputRef, InputProps>((props, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const actFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  useImperativeHandle(ref, () => ({
    focus: actFocus,
  }));

  return (
    <div
      className={`${styles.control} ${
        props.isValid === false ? styles.invalid : ""
      }`}
    >
      {/* <label htmlFor={props.id}>{props.label}</label> */}
      <div className={styles.field}>
        <input
          ref={inputRef}
          placeholder={props.label}
          type={props.type}
          id={props.id}
          value={props.value}
          onChange={props.onChange}
          onBlur={props.onBlur}
        />
        <div
          className={`${styles.line} ${
            props.isValid === false ? styles.invalid : ""
          }`}
        ></div>
      </div>
    </div>
  );
});
Input.displayName = "Input";
export default Input;
