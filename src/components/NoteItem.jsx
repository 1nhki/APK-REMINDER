import React from 'react';
import { Trash2, FileText, Calendar } from 'lucide-react';

export default function NoteItem({ note, onDelete }) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 hover:border-emerald-500/30 hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)] transition-all duration-300 group flex flex-col h-full">
      <div className="flex justify-between items-start mb-3 gap-2">
        <div className="flex items-center gap-2 text-emerald-400">
          <FileText className="w-5 h-5 flex-shrink-0" />
          <h3 className="font-semibold text-slate-200 line-clamp-1">{note.title}</h3>
        </div>
        <button 
          onClick={() => onDelete(note.id)}
          className="p-1.5 text-slate-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all opacity-100 sm:opacity-0 group-hover:opacity-100 focus:opacity-100 flex-shrink-0"
          aria-label="Delete note"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      <p className="text-slate-400 text-sm mb-4 flex-1 whitespace-pre-wrap line-clamp-4">
        {note.content}
      </p>
      <div className="flex items-center gap-1.5 mt-auto text-xs text-slate-600">
        <Calendar className="w-3 h-3" />
        <span>{new Date(note.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
      </div>
    </div>
  );
}
