import React from 'react';
import { Bell } from 'lucide-react';

export default function Header({ user }) {
  return (
    <header className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent flex items-center gap-3">
          <Bell className="w-8 h-8 text-emerald-400" />
          ForyouReminders
        </h1>
        <p className="text-slate-400 mt-2 text-sm">Everything is possible ~~N3LLO 2K26</p>
      </div>
      <div className="text-xs font-mono bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 text-slate-500">
        {user ? `Connected: ${user.uid.substring(0, 8)}...` : 'Local Mode'}
      </div>
    </header>
  );
}
