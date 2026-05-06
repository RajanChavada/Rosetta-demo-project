'use client';

import React, { useState } from 'react';

// This component is intentionally inefficient to demo the "Performance Auditor"
// It should probably use React.memo and useMemo for the expensive list.
const ExpensiveItem = ({ id, label }: { id: number; label: string }) => {
  console.log(`Rendering Item ${id}`);
  // Simulate some expensive work
  const start = performance.now();
  while (performance.now() - start < 1) {} 
  
  return (
    <div className="p-4 border-b border-zinc-800 flex justify-between items-center hover:bg-zinc-900 transition-colors">
      <span className="text-zinc-300 font-mono text-sm">{id}</span>
      <span className="text-zinc-100">{label}</span>
      <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
    </div>
  );
};

export default function Dashboard() {
  const [count, setCount] = useState(0);
  const [items] = useState(() => 
    Array.from({ length: 50 }, (_, i) => ({ id: i, label: `Metric System ${i + 1}` }))
  );

  return (
    <div className="p-8 space-y-6">
      <header className="flex justify-between items-end border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">System Dashboard</h1>
          <p className="text-zinc-400 mt-1 text-sm italic">Simulated performance bottleneck for Rosetta Demo</p>
        </div>
        <div className="text-right">
          <button 
            onClick={() => setCount(prev => prev + 1)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md text-sm font-medium transition-all active:scale-95 shadow-lg shadow-indigo-500/20"
          >
            Trigger Global Update: {count}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Performance Issue: This entire list re-renders every time 'count' changes */}
        <div className="col-span-full bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="bg-zinc-900/50 px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">Active Monitor Units</h2>
            <span className="text-xs text-zinc-500">50 Units Active</span>
          </div>
          <div className="max-h-[400px] overflow-y-auto">
            {items.map(item => (
              <ExpensiveItem key={item.id} id={item.id} label={item.label} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
