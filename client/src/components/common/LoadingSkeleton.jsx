import React from 'react';

export default function LoadingSkeleton({ count = 3, type = 'card' }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="glass-card p-6 border border-white/10 animate-pulse space-y-4">
          <div className="w-full h-48 bg-slate-800/60 rounded-xl" />
          <div className="h-6 bg-slate-800/80 rounded w-3/4" />
          <div className="h-4 bg-slate-800/50 rounded w-1/2" />
          <div className="flex gap-2 pt-2">
            <div className="h-8 bg-slate-800/60 rounded-full w-20" />
            <div className="h-8 bg-slate-800/60 rounded-full w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}
