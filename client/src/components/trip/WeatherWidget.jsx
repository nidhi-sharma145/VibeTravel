import React from 'react';
import { Sun, CloudRain, Thermometer, Calendar } from 'lucide-react';

export default function WeatherWidget({ weather = {}, destination = '' }) {
  const {
    summary = 'Pleasant & Sunny with soft coastal breeze',
    temperatureRange = '24°C - 31°C',
    rainProbability = '15%',
    bestTimeToVisit = 'Oct - Mar'
  } = weather;

  return (
    <div className="glass-card p-6 border border-brand-cyan/20 bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-brand-cyan/5 relative overflow-hidden space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sun className="w-6 h-6 text-amber-400 animate-spin-slow" />
          <h4 className="text-lg font-bold text-white">Weather Forecast</h4>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan">
          {destination} Climate
        </span>
      </div>

      <p className="text-sm text-slate-300 font-medium leading-relaxed">
        {summary}
      </p>

      <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10">
        <div className="flex flex-col items-center p-2.5 rounded-xl bg-slate-950/40 border border-white/5 text-center">
          <Thermometer className="w-4 h-4 text-rose-400 mb-1" />
          <span className="text-xs text-slate-400">Temp</span>
          <span className="text-xs font-bold text-white mt-0.5">{temperatureRange}</span>
        </div>

        <div className="flex flex-col items-center p-2.5 rounded-xl bg-slate-950/40 border border-white/5 text-center">
          <CloudRain className="w-4 h-4 text-sky-400 mb-1" />
          <span className="text-xs text-slate-400">Rain Chance</span>
          <span className="text-xs font-bold text-white mt-0.5">{rainProbability}</span>
        </div>

        <div className="flex flex-col items-center p-2.5 rounded-xl bg-slate-950/40 border border-white/5 text-center">
          <Calendar className="w-4 h-4 text-emerald-400 mb-1" />
          <span className="text-xs text-slate-400">Best Season</span>
          <span className="text-xs font-bold text-white mt-0.5">{bestTimeToVisit}</span>
        </div>
      </div>
    </div>
  );
}
