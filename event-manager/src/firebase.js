import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAQjUjnk58MyahQuZbIGZqu-NiyM8jJxfM",
  authDomain: "modellab-b92a1.firebaseapp.com",
  projectId: "modellab-b92a1",
  storageBucket: "modellab-b92a1.firebasestorage.app",
  messagingSenderId: "77272267465",
  appId: "1:77272267465:web:ec34b67449841901f1ab18",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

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
//npm install -g serve
//serve -s build
