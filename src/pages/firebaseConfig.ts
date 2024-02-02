// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAyNw8lw1DmHfG13BQZFS9b8gvKY7mvlnU",
  authDomain: "demola-12912.firebaseapp.com",
  projectId: "demola-12912",
  storageBucket: "demola-12912.appspot.com",
  messagingSenderId: "951594490971",
  appId: "1:951594490971:web:5502ac11525cb92488337e",
  measurementId: "G-R19WCW6F1F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app };
export default app;