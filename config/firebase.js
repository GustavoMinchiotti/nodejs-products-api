import 'dotenv/config';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

export let db;

export async function conectarFirebase() {
  const variables = [
    'FIREBASE_API_KEY', 'FIREBASE_AUTH_DOMAIN', 'FIREBASE_PROJECT_ID',
    'FIREBASE_STORAGE_BUCKET', 'FIREBASE_MESSAGING_SENDER_ID', 'FIREBASE_APP_ID',
    'FIREBASE_AUTH_EMAIL', 'FIREBASE_AUTH_PASSWORD', 'FIREBASE_AUTH_UID',
  ];
  if (variables.some((nombre) => !process.env[nombre]?.trim())) {
    const error = new Error('Faltan variables de configuracion de Firebase');
    error.code = 'config/missing-env';
    throw error;
  }

  const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID,
  };
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const { user } = await signInWithEmailAndPassword(
    auth, process.env.FIREBASE_AUTH_EMAIL, process.env.FIREBASE_AUTH_PASSWORD,
  );

  if (user.uid !== process.env.FIREBASE_AUTH_UID) {
    await signOut(auth);
    const error = new Error('La cuenta autenticada no coincide con la esperada');
    error.code = 'auth/unexpected-uid';
    throw error;
  }

  db = getFirestore(app);
  // Confirma acceso real a products antes de iniciar Express.
  await getDocs(collection(db, 'products'));
  console.log('Firebase autenticado y Firestore disponible');
}
