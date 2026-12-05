import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Configuração do projeto felipe-spotify
const firebaseConfig = {
  apiKey: "AIzaSyArZPXgaDxWcxNMoFDELeyxxkgsIleysdQ",
  authDomain: "felipe-spotify.firebaseapp.com",
  projectId: "felipe-spotify",
  storageBucket: "felipe-spotify.firebasestorage.app",
  messagingSenderId: "417238857706",
  appId: "1:417238857706:web:6c59ac986db2ddd7cd6493",
  measurementId: "G-YP4LXZ8BSB"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
