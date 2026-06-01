
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"


const firebaseConfig = {
  apiKey: "AIzaSyDO8UzWHA55qsDR4t1ZZI1oin89rxLvlsA",
  authDomain: "interview-569ce.firebaseapp.com",
  projectId: "interview-569ce",
  storageBucket: "interview-569ce.firebasestorage.app",
  messagingSenderId: "575039955415",
  appId: "1:575039955415:web:072f2b06d4c993d123eb92",
  measurementId: "G-4Y7MJESKJT"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}