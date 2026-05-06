'use client';

import React, { useState, useEffect } from 'react';
import { User, Shield, Zap, Globe } from 'lucide-react';

export default function Profile() {
  const [userData, setUserData] = useState({ name: 'Alpha-01', role: 'System Admin', tier: 'Legendary' });
  const [sessionCount, setSessionCount] = useState(0);

  // Performance Issue: Missing dependency array or incorrect dependency
  // This effect runs on every render even if sessionCount doesn't change, 
  // or it might missing 'userData' if we were logging it.
  useEffect(() => {
    console.log('Session sync heartbeat initialized...');
    // Simulated sync logic
    const interval = setInterval(() => {
      setSessionCount(s => s + 1);
    }, 10000);
    
    return () => clearInterval(interval);
  }, []); // The AI auditor should suggest adding/checking dependencies or using useCallback for handlers

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="h-32 bg-indigo-600/20 flex items-center px-8 relative">
          <div className="absolute top-4 right-4 flex gap-2">
            <span className="px-3 py-1 bg-zinc-900/80 border border-zinc-700 rounded-full text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Encrypted</span>
          </div>
          <div className="h-20 w-20 rounded-full bg-indigo-600 border-4 border-zinc-950 flex items-center justify-center shadow-xl">
             <User className="text-white h-10 w-10" />
          </div>
        </div>
        
        <div className="p-8 pt-12 space-y-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-black text-white tracking-tighter">{userData.name}</h1>
              <p className="text-indigo-400 font-mono text-sm uppercase tracking-[0.2em]">{userData.role}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">Session Heartbeat</p>
              <p className="text-2xl font-mono text-emerald-400 tabular-nums font-bold">{sessionCount}ms</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: Shield, label: 'Security', value: 'Level 4' },
              { icon: Zap, label: 'Power', value: '98%' },
              { icon: Globe, label: 'Nodes', value: '12 Active' },
            ].map((stat, i) => (
              <div key={i} className="bg-zinc-900/40 border border-zinc-800 p-4 rounded-xl flex flex-col items-center gap-2 hover:border-indigo-500/50 transition-colors cursor-default">
                <stat.icon className="h-5 w-5 text-zinc-400" />
                <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">{stat.label}</span>
                <span className="text-white font-bold">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
