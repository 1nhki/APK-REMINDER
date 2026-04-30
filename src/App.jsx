import React, { useState, useEffect, useMemo } from 'react';
import { Loader2, AlertCircle, CheckSquare, BookOpen } from 'lucide-react';
import { signInWithCustomToken, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { collection, onSnapshot } from 'firebase/firestore';
import { auth, db, createApiService } from './services/firebase';

import Header from './components/Header';
import ReminderForm from './components/ReminderForm';
import ReminderList from './components/ReminderList';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';

export default function App() {
  // --- State Management ---
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [reminders, setReminders] = useState([]);
  const [notes, setNotes] = useState([]);
  const [activeTab, setActiveTab] = useState('reminders');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // ==========================================
  // 2. AUTHENTICATION LIFECYCLE (RULE 3)
  // ==========================================
  useEffect(() => {
    if (!auth) {
      setError("Serverless NoSQL Configuration missing. Running in disconnected mode.");
      setAuthLoading(false);
      setIsLoading(false);
      return;
    }

    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error("Auth Error:", err);
        setError("Failed to authenticate with Serverless compute.");
        setAuthLoading(false);
      }
    };

    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // ==========================================
  // 3. SERVERLESS NOSQL DATA SYNC (RULE 1 & 2)
  // ==========================================
  useEffect(() => {
    if (!user || !db) return;

    // Strict Path: Using user-specific private data collection
    const remindersRef = collection(db, 'users', user.uid, 'reminders');
    
    // We avoid complex queries here and handle sorting in memory (Rule 2)
    const unsubscribe = onSnapshot(
      remindersRef, 
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setReminders(data);
        setIsLoading(false);
      },
      (err) => {
        console.error("NoSQL Sync Error:", err);
        setError("Failed to synchronize with NoSQL backend.");
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  // Sync Notes
  useEffect(() => {
    if (!user || !db) return;

    const notesRef = collection(db, 'users', user.uid, 'notes');
    const unsubscribe = onSnapshot(
      notesRef,
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setNotes(data.sort((a, b) => b.createdAt - a.createdAt));
      },
      (err) => {
        console.error("Notes Sync Error:", err);
        setError("Failed to synchronize notes.");
      }
    );

    return () => unsubscribe();
  }, [user]);

  // --- API Service Instance ---
  const apiService = useMemo(() => createApiService(user), [user]);

  const handleAddReminder = async (payload) => {
    try {
      await apiService.createReminder(payload);
    } catch (err) {
      setError("Failed to create reminder via API.");
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      await apiService.updateStatus(id, currentStatus);
    } catch (err) {
      setError("Failed to update reminder status.");
    }
  };

  const handleDeleteReminder = async (id) => {
    try {
      await apiService.deleteReminder(id);
    } catch (err) {
      setError("Failed to delete reminder.");
    }
  };

  const handleAddNote = async (payload) => {
    try {
      await apiService.createNote(payload);
    } catch (err) {
      setError("Failed to create note.");
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await apiService.deleteNote(id);
    } catch (err) {
      setError("Failed to delete note.");
    }
  };

  // --- In-Memory Sorting ---
  const sortedReminders = useMemo(() => {
    return [...reminders].sort((a, b) => {
      if (a.status === 'pending' && b.status === 'completed') return -1;
      if (a.status === 'completed' && b.status === 'pending') return 1;
      return b.createdAt - a.createdAt;
    });
  }, [reminders]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-emerald-400">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30 p-4 sm:p-8 flex justify-center">
      <div className="w-full max-w-4xl">
        <Header user={user} />

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <div className="flex bg-slate-900/50 p-1.5 rounded-2xl mb-8 border border-slate-800/50 relative">
          <button
            onClick={() => setActiveTab('reminders')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 relative z-10 ${
              activeTab === 'reminders' ? 'text-slate-900 bg-emerald-500 shadow-md shadow-emerald-500/20' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            Reminders
          </button>
          <button
            onClick={() => setActiveTab('notes')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 relative z-10 ${
              activeTab === 'notes' ? 'text-slate-900 bg-cyan-500 shadow-md shadow-cyan-500/20' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Notes
          </button>
        </div>

        {activeTab === 'reminders' ? (
          <>
            <ReminderForm onAddReminder={handleAddReminder} />
            <ReminderList 
              isLoading={isLoading} 
              reminders={sortedReminders} 
              onToggleStatus={handleToggleStatus}
              onDelete={handleDeleteReminder}
            />
          </>
        ) : (
          <>
            <NoteForm onAddNote={handleAddNote} />
            <NoteList 
              isLoading={isLoading} 
              notes={notes} 
              onDelete={handleDeleteNote}
            />
          </>
        )}
      </div>
    </div>
  );
}
