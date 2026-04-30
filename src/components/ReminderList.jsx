import React from 'react';
import { Loader2, Clock } from 'lucide-react';
import ReminderItem from './ReminderItem';

export default function ReminderList({ isLoading, reminders, onToggleStatus, onDelete }) {
  if (isLoading) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-slate-500 space-y-4">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500/50" />
        <p>Fetching from Serverless DB...</p>
      </div>
    );
  }

  if (reminders.length === 0) {
    return (
      <div className="py-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-3xl bg-slate-900/20">
        <Clock className="w-12 h-12 mx-auto mb-3 opacity-20" />
        <p>Your workspace is clear.</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
      <div className="hidden sm:grid grid-cols-12 gap-4 p-4 border-b border-slate-800 bg-slate-900/80 text-xs font-semibold text-slate-400 uppercase tracking-wider">
        <div className="col-span-1 text-center">Status</div>
        <div className="col-span-6">Document Title</div>
        <div className="col-span-3">Due Date</div>
        <div className="col-span-2 text-right">Actions</div>
      </div>
      <div className="divide-y divide-slate-800/50">
        {reminders.map((reminder) => (
          <ReminderItem 
            key={reminder.id}
            reminder={reminder}
            onToggleStatus={onToggleStatus}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
