import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';

export default function NotFoundPage() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4">
      <GlassCard className="text-center p-12 max-w-md space-y-6 border border-white/10 shadow-2xl">
        <div className="w-20 h-20 rounded-3xl bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center mx-auto text-brand-cyan">
          <Compass className="w-10 h-10 animate-spin-slow" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-white">404</h1>
          <h2 className="text-xl font-bold text-slate-200">Destination Off The Map</h2>
          <p className="text-xs text-slate-400">The page or trip route you are looking for does not exist.</p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-button-gradient text-white font-extrabold text-xs shadow-glow-cyan"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Home
        </Link>
      </GlassCard>
    </div>
  );
}
