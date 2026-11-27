import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAbllM_gCms2c2GyOGEOeF6aALQz-cHtLs",
  authDomain: "cinelog-ad8b9.firebaseapp.com",
  projectId: "cinelog-ad8b9",
  storageBucket: "cinelog-ad8b9.firebasestorage.app",
  messagingSenderId: "463119467192",
  appId: "1:463119467192:web:a6c44e658f3d1641366a4d"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);