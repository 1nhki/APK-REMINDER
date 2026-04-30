import React from 'react';
import { Loader2, BookOpen } from 'lucide-react';
import NoteItem from './NoteItem';

export default function NoteList({ isLoading, notes, onDelete }) {
  if (isLoading) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-slate-500 space-y-4">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500/50" />
        <p>Fetching from Serverless DB...</p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="py-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-3xl bg-slate-900/20">
        <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-20" />
        <p>No notes yet. Create your first note above!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map((note) => (
        <NoteItem 
          key={note.id}
          note={note}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
