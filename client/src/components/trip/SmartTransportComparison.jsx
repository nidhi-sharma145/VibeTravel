import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Train, Bus, Car, Sparkles, CheckCircle2, XCircle, Clock, DollarSign } from 'lucide-react';

export default function SmartTransportComparison({ options = [], startingCity, destination }) {
  const getIcon = (type) => {
    switch (type) {
      case 'Flight': return <Plane className="w-6 h-6 text-sky-400" />;
      case 'Train': return <Train className="w-6 h-6 text-purple-400" />;
      case 'Bus': return <Bus className="w-6 h-6 text-emerald-400" />;
      case 'Car': return <Car className="w-6 h-6 text-amber-400" />;
      default: return <Plane className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-2xl font-bold text-white flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-brand-cyan" />
            Smart Transport Matcher
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            AI-evaluated transport choices from <span className="text-brand-cyan font-semibold">{startingCity}</span> to <span className="text-brand-purple font-semibold">{destination}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {options.map((opt, idx) => (
          <motion.div
            key={opt.type || idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`glass-card p-6 border relative flex flex-col justify-between transition-all ${
              opt.isRecommended
                ? 'border-brand-cyan shadow-glow-cyan bg-slate-900/80 ring-2 ring-brand-cyan/50'
                : 'border-white/10 hover:border-white/20'
            }`}
          >
            {opt.isRecommended && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple text-slate-950 font-extrabold text-xs px-3.5 py-1 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1.5 z-20">
                <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
                AI Recommended Choice
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-2xl bg-slate-800/80 border border-white/10">
                  {getIcon(opt.type)}
                </div>
                <div className="text-right">
                  <div className="text-2xl font-extrabold text-white">
                    ${opt.estimatedCost}
                  </div>
                  <span className="text-xs text-slate-400">Total estimated</span>
                </div>
              </div>

              <h4 className="text-lg font-bold text-white mb-1">{opt.type}</h4>
              <div className="flex items-center gap-1.5 text-xs text-slate-300 font-medium mb-4">
                <Clock className="w-3.5 h-3.5 text-brand-cyan" />
                {opt.estimatedTime}
              </div>

              {opt.type === 'Car' && (
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 mb-4 space-y-1">
                  <div className="flex justify-between">
                    <span>Est. Fuel:</span>
                    <span className="font-bold">${opt.fuelCost}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tolls:</span>
                    <span className="font-bold">${opt.tolls}</span>
                  </div>
                </div>
              )}

              {opt.isRecommended && opt.recommendationReason && (
                <p className="text-xs text-brand-cyan bg-brand-cyan/10 p-3 rounded-xl border border-brand-cyan/20 mb-4 leading-relaxed">
                  💡 {opt.recommendationReason}
                </p>
              )}

              <div className="space-y-2 mb-4">
                <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">Pros</p>
                {opt.pros?.map((pro, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pro}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Cons</p>
                {opt.cons?.map((con, cIdx) => (
                  <div key={cIdx} className="flex items-start gap-2 text-xs text-slate-400">
                    <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span>{con}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              className={`w-full mt-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                opt.isRecommended
                  ? 'bg-button-gradient text-white shadow-glow-cyan hover:scale-[1.02]'
                  : 'bg-slate-800 text-slate-300 hover:text-white border border-white/10'
              }`}
            >
              Select {opt.type}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
