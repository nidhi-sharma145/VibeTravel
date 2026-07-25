import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, MapPin, Calendar, DollarSign, Users, Compass, 
  Plane, Sliders, CheckCircle2, ArrowRight, Zap 
} from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import API from '../services/api';

export default function CreateTripPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const prefilledDest = searchParams.get('destination') || '';

  const [startingCity, setStartingCity] = useState('Jaipur');
  const [destination, setDestination] = useState(prefilledDest || 'Goa');
  const [startDate, setStartDate] = useState('2026-08-10');
  const [endDate, setEndDate] = useState('2026-08-14');
  const [budget, setBudget] = useState(1200);
  const [travelers, setTravelers] = useState(2);
  const [tripType, setTripType] = useState('Adventure');
  const [interests, setInterests] = useState(['Beaches', 'Food', 'Nightlife']);
  const [transportPreference, setTransportPreference] = useState('Any');
  const [priority, setPriority] = useState('Balanced');

  const [generating, setGenerating] = useState(false);
  const [stepText, setStepText] = useState('');

  const tripTypeOptions = [
    'Solo', 'Couple', 'Friends', 'Family', 
    'Luxury', 'Backpacking', 'Adventure', 'Business'
  ];

  const interestOptions = [
    'Nature', 'Mountains', 'Food', 'Nightlife', 
    'History', 'Shopping', 'Photography', 'Beaches'
  ];

  const transportOptions = ['Any', 'Flight', 'Train', 'Bus', 'Car'];
  const priorityOptions = ['Cheapest', 'Fastest', 'Comfort', 'Balanced'];

  const toggleInterest = (item) => {
    if (interests.includes(item)) {
      setInterests(interests.filter(i => i !== item));
    } else {
      setInterests([...interests, item]);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!startingCity || !destination) return;

    setGenerating(true);
    setStepText('Initializing Gemini AI Architect...');

    try {
      setTimeout(() => setStepText('Evaluating Smart Transport options...'), 1200);
      setTimeout(() => setStepText('Curating day-wise itinerary & hotel pins...'), 2400);

      const res = await API.post('/trips', {
        startingCity,
        destination,
        startDate,
        endDate,
        budget: Number(budget),
        travelers: Number(travelers),
        tripType,
        interests,
        transportPreference,
        priority
      });

      setTimeout(() => {
        navigate(`/trip/${res.data._id}`);
      }, 3200);
    } catch (err) {
      console.error('Trip generation error:', err);
      setGenerating(false);
      alert('Generation failed, please try again.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold shadow-glow-cyan">
          <Sparkles className="w-4 h-4 animate-spin-slow" />
          <span>Google Gemini Travel Engine</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
          Create Your <span className="gradient-text">AI Travel Vibe</span>
        </h1>
        <p className="text-slate-400 text-sm max-w-lg mx-auto">
          Fill in your travel preferences below to let Gemini compute your luxury itinerary and transport matches.
        </p>
      </div>

      {/* Main Form */}
      <GlassCard hoverEffect={false} className="p-6 sm:p-10 border border-white/10 relative">
        <form onSubmit={handleGenerate} className="space-y-8">
          
          {/* Section 1: Route & Dates */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-brand-cyan uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4" /> 1. Route & Travel Dates
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Starting City</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={startingCity}
                    onChange={(e) => setStartingCity(e.target.value)}
                    placeholder="e.g. Jaipur"
                    className="glass-input w-full pl-10 pr-4 py-2.5 text-sm"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Destination</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-brand-cyan absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Goa"
                    className="glass-input w-full pl-10 pr-4 py-2.5 text-sm"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="glass-input w-full px-4 py-2.5 text-sm bg-slate-900"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="glass-input w-full px-4 py-2.5 text-sm bg-slate-900"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: Budget & Travelers */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="text-sm font-extrabold text-brand-purple uppercase tracking-wider flex items-center gap-2">
              <DollarSign className="w-4 h-4" /> 2. Budget & Group Size
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-300">Total Budget (USD)</span>
                  <span className="text-brand-cyan text-base font-extrabold">${budget}</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="10000"
                  step="100"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-cyan"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>$200 Budget</span>
                  <span>$5,000 Balanced</span>
                  <span>$10,000+ Luxury</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300">Number of Travelers</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTravelers(Math.max(1, travelers - 1))}
                    className="w-10 h-10 rounded-xl bg-slate-800 border border-white/10 text-white font-extrabold text-lg hover:border-brand-cyan transition-all"
                  >
                    -
                  </button>
                  <span className="text-lg font-extrabold text-white w-12 text-center">
                    {travelers} {travelers === 1 ? 'Person' : 'People'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTravelers(travelers + 1)}
                    className="w-10 h-10 rounded-xl bg-slate-800 border border-white/10 text-white font-extrabold text-lg hover:border-brand-cyan transition-all"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Trip Style & Interests */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="text-sm font-extrabold text-brand-emerald uppercase tracking-wider flex items-center gap-2">
              <Compass className="w-4 h-4" /> 3. Trip Vibe & Interests
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Trip Style</label>
              <div className="flex flex-wrap gap-2">
                {tripTypeOptions.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setTripType(type)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      tripType === type
                        ? 'bg-brand-emerald/20 border border-brand-emerald text-brand-emerald shadow-glow-emerald'
                        : 'bg-slate-900 border border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold text-slate-300">Select Travel Interests</label>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((interest) => {
                  const isSelected = interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-button-gradient text-white border border-transparent shadow-glow-cyan'
                          : 'bg-slate-900/80 border border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 4: Smart Transport Preference & Priority */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="text-sm font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <Plane className="w-4 h-4" /> 4. Smart Transport & Priority
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Preferred Transport</label>
                <select
                  value={transportPreference}
                  onChange={(e) => setTransportPreference(e.target.value)}
                  className="glass-input w-full px-3.5 py-2.5 text-sm bg-slate-900"
                >
                  {transportOptions.map(t => (
                    <option key={t} value={t}>{t} Transport</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Optimization Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="glass-input w-full px-3.5 py-2.5 text-sm bg-slate-900"
                >
                  {priorityOptions.map(p => (
                    <option key={p} value={p}>{p} Choice</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={generating}
              className="w-full py-4 rounded-2xl bg-button-gradient text-white font-extrabold text-base shadow-glow-cyan hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5 fill-white animate-pulse" />
              {generating ? 'Generating AI Itinerary...' : 'Generate Complete AI Trip'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      </GlassCard>

      {/* Loading Overlay Modal */}
      {generating && (
        <div className="fixed inset-0 z-50 backdrop-blur-xl bg-slate-950/80 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-8 sm:p-12 text-center max-w-md w-full border border-brand-cyan/40 shadow-glow-cyan space-y-6"
          >
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-brand-cyan via-brand-blue to-brand-purple p-1 mx-auto animate-bounce">
              <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-brand-cyan animate-pulse" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-white">Synthesizing Your Vibe</h3>
              <p className="text-sm font-semibold text-brand-cyan animate-pulse">{stepText}</p>
            </div>

            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 3.2, ease: 'easeInOut' }}
                className="h-full bg-button-gradient"
              />
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
