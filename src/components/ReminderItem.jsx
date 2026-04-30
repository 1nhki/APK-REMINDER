import React from 'react';
import { CheckCircle2, Circle, Calendar, Trash2 } from 'lucide-react';

export default function ReminderItem({ reminder, onToggleStatus, onDelete }) {
  return (
    <div 
      className={`grid grid-cols-[auto_1fr_auto] sm:grid-cols-12 gap-x-3 gap-y-1 sm:gap-4 items-center p-4 transition-all duration-300
        ${reminder.status === 'completed' 
          ? 'bg-slate-900/10 opacity-60 grayscale-[50%]' 
          : 'hover:bg-slate-800/30'
        }
      `}
    >
      {/* Status Column */}
      <div className="col-span-1 flex justify-center">
        <button 
          onClick={() => onToggleStatus(reminder.id, reminder.status)}
          className="flex-shrink-0 text-slate-400 hover:text-emerald-400 transition-colors focus:outline-none"
        >
          {reminder.status === 'completed' ? (
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          ) : (
            <Circle className="w-6 h-6" />
          )}
        </button>
      </div>
      
      {/* Title Column */}
      <div className="col-span-1 sm:col-span-6 min-w-0">
        <p className={`font-medium truncate transition-all ${reminder.status === 'completed' ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
          {reminder.title}
        </p>
      </div>

      {/* Due Date Column */}
      <div className="col-start-2 col-span-1 sm:col-start-auto sm:col-span-3">
        {reminder.dueDate ? (
          <div className="flex items-center gap-1.5 text-sm text-slate-400">
            <Calendar className="w-4 h-4" />
            <span>{new Date(reminder.dueDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
          </div>
        ) : (
          <span className="text-sm text-slate-600 italic">No date</span>
        )}
      </div>

      {/* Actions Column */}
      <div className="col-start-3 row-start-1 row-span-2 sm:col-start-auto sm:row-start-auto sm:row-span-1 sm:col-span-2 flex justify-end">
        <button 
          onClick={() => onDelete(reminder.id)}
          className="p-2 text-slate-600 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all focus:outline-none"
          aria-label="Delete reminder"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
