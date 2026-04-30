import React, { useState } from 'react';
import { Plus, FileText, AlignLeft } from 'lucide-react';

export default function NoteForm({ onAddNote }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setIsSubmitting(true);
    await onAddNote({ title: title.trim(), content: content.trim() });
    setTitle('');
    setContent('');
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 p-5 bg-slate-900/50 border border-slate-800 rounded-2xl shadow-lg relative overflow-hidden group focus-within:border-emerald-500/50 focus-within:ring-1 focus-within:ring-emerald-500/50 transition-all duration-300">
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-emerald-400 to-cyan-500 opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
      
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400 flex-shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note Title"
            className="flex-1 bg-transparent border-none text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-0 text-lg font-medium"
          />
        </div>

        <div className="pl-0 sm:pl-12 flex flex-col sm:flex-row gap-4 items-end">
          <div className="w-full flex-1 relative flex items-start">
            <div className="absolute left-0 top-3 text-slate-600">
              <AlignLeft className="w-4 h-4" />
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your note content here..."
              rows={3}
              className="w-full bg-transparent border-b border-slate-800/50 text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 resize-none py-2 pl-7 pr-2"
            />
          </div>
          
          <button
            type="submit"
            disabled={!title.trim() || !content.trim() || isSubmitting}
            className="w-full sm:w-auto mt-2 sm:mt-0 flex items-center justify-center gap-2 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:hover:bg-emerald-500 text-slate-950 font-semibold rounded-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            <span>Save Note</span>
          </button>
        </div>
      </div>
    </form>
  );
}
