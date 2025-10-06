import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDyiAlcZPCWxdcAxxBvsZc07hlNmCNDkvw",
  authDomain: "modellab-d2393.firebaseapp.com",
  projectId: "modellab-d2393"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
//npm start 
// npm install -g firebase-tools
//(Optional alternative if PATH issues) — use npx instead of global install
//npx firebase --version

// 3. Login to Firebase
//npx firebase login

//4. Build your React app
//npm run build

//Initialize Firebase Hosting
//npx firebase init

// Deploy to Firebase Hosting
//npx firebase deploy
