import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";

// ==========================================
// 1. SYSTEM INITIALIZATION & THEORETICAL SETUP
// ==========================================
// We bypass traditional REST API gateways and utilize a BaaS Serverless approach.
// This eliminates cold starts and provides Optimistic UI updates.

const firebaseConfig = {
  apiKey: "AIzaSyBsi2Z9_UwM-3HY0tsukTcwtaSafVpoZ3A",
  authDomain: "foryoureminder.firebaseapp.com",
  projectId: "foryoureminder",
  storageBucket: "foryoureminder.firebasestorage.app",
  messagingSenderId: "948094871707",
  appId: "1:948094871707:web:6638c2262ec2abd1ff3e3e",
  measurementId: "G-GFSKH4P4CF"
};

const app = firebaseConfig ? initializeApp(firebaseConfig) : null;
const analytics = getAnalytics(app);
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;



// ==========================================
// 4. MOCK "REST API" ABSTRACTION LAYER
// ==========================================
export const createApiService = (user) => ({
  async createReminder(payload) {
    if (!user || !db) return;
    const newDocRef = doc(collection(db, 'users', user.uid, 'reminders'));
    await setDoc(newDocRef, {
      ...payload,
      createdAt: Date.now(),
      status: 'pending'
    });
  },
  async updateStatus(id, currentStatus) {
    if (!user || !db) return;
    const docRef = doc(db, 'users', user.uid, 'reminders', id);
    const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
    await setDoc(docRef, { status: newStatus }, { merge: true });
  },
  async deleteReminder(id) {
    if (!user || !db) return;
    const docRef = doc(db, 'users', user.uid, 'reminders', id);
    await deleteDoc(docRef);
  },
  async createNote(payload) {
    if (!user || !db) return;
    const newDocRef = doc(collection(db, 'users', user.uid, 'notes'));
    await setDoc(newDocRef, {
      ...payload,
      createdAt: Date.now()
    });
  },
  async deleteNote(id) {
    if (!user || !db) return;
    const docRef = doc(db, 'users', user.uid, 'notes', id);
    await deleteDoc(docRef);
  }
});
