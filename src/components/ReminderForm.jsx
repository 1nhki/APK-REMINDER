import React, { useState } from 'react';
import { Plus, Calendar } from 'lucide-react';

export default function ReminderForm({ onAddReminder }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    await onAddReminder({
      title: newTitle,
      dueDate: newDate || null,
    });
    setNewTitle('');
    setNewDate('');
    setIsFormOpen(false);
  };

  return (
    <div className="mb-6">
      <button 
        onClick={() => setIsFormOpen(!isFormOpen)}
        className={`w-full py-4 rounded-2xl border transition-all duration-300 flex items-center justify-center gap-2 font-medium
          ${isFormOpen 
            ? 'bg-slate-900 border-slate-800 text-slate-400' 
            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]'
          }
        `}
      >
        <Plus className={`w-5 h-5 transition-transform duration-300 ${isFormOpen ? 'rotate-45' : ''}`} />
        {isFormOpen ? 'Cancel' : 'Create New Reminder'}
      </button>

      {/* Smooth Expanding Form */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isFormOpen ? 'max-h-[400px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
        <form onSubmit={handleSubmit} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-3xl shadow-xl">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Reminder Title</label>
              <input 
                type="text" 
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="E.g., Review architectural documents..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                autoFocus={isFormOpen}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Due Date (Optional)</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="date" 
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-12 pr-4 py-3 text-slate-200 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all color-scheme-dark"
                />
              </div>
            </div>
            <button 
              type="submit"
              disabled={!newTitle.trim()}
              className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save to NoSQL Database
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
