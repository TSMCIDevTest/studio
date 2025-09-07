import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  projectId: 'echo-chamber-knnp3',
  appId: '1:789067291828:web:c19e781d05bdc43ed78be1',
  storageBucket: 'echo-chamber-knnp3.firebasestorage.app',
  apiKey: 'AIzaSyCJCiWB1sXgcpUK7NCKft2fxpzOqwiKDu4',
  authDomain: 'echo-chamber-knnp3.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '789067291828',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const storage = getStorage(app);

export { app, auth, storage };
