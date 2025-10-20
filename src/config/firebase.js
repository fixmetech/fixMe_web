import { initializeApp } from '@firebase/app';
import { getAuth } from '@firebase/auth';
import { getFirestore } from '@firebase/firestore';
import { getStorage } from '@firebase/storage';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBBwUuJ8-W57ZHtPK0dFXp0KhiHAR9N3rs",
  authDomain: "fixme-2025.firebaseapp.com",
  databaseURL: "https://fixme-2025-default-rtdb.firebaseio.com",
  projectId: "fixme-2025",
  storageBucket: "fixme-2025.firebasestorage.app",
  messagingSenderId: "210887198461",
  appId: "1:210887198461:web:60ab48c757d2487c7ee094",
  measurementId: "G-K4FKJ9P2HZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Cloud Storage and get a reference to the service
export const storage = getStorage(app);

export default app;