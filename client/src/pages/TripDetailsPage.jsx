import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Calendar, DollarSign, MapPin, Heart, Share2, Download, 
  Compass, Plane, BedDouble, Utensils, Shield, Luggage, Clock, CheckCircle2,
  BookOpen, Plus, Sun, AlertTriangle, PhoneCall, ChevronRight 
} from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import SmartTransportComparison from '../components/trip/SmartTransportComparison';
import InteractiveMapView from '../components/trip/InteractiveMapView';
import ExpenseTrackerModal from '../components/trip/ExpenseTrackerModal';
import PackingChecklistWidget from '../components/trip/PackingChecklistWidget';
import WeatherWidget from '../components/trip/WeatherWidget';
import API from '../services/api';

export default function TripDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('itinerary');
  const [isSaved, setIsSaved] = useState(false);
  const [expenses, setExpenses] = useState([]);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');

  useEffect(() => {
    fetchTripDetails();
  }, [id]);

  const fetchTripDetails = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/trips/${id}`);
      setTrip(res.data);
      setIsSaved(res.data.isSaved);
      
      // Fetch expenses
      try {
        const expRes = await API.get(`/trips/${id}/expenses`);
        setExpenses(expRes.data);
      } catch (e) {
        setExpenses([]);
      }
    } catch (err) {
      console.error('Failed to load trip details:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSave = async () => {
    setIsSaved(!isSaved);
    try {
      await API.patch(`/trips/${id}/save`);
    } catch (err) {
      console.error('Save toggle failed:', err);
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('Trip share link copied to clipboard!');
    }
  };

  const handleExportPDF = () => {
    window.print();
  };

  const handleAddJournalNote = async (e) => {
    e.preventDefault();
    if (!newNoteTitle || !newNoteContent) return;
    try {
      const res = await API.post(`/trips/${id}/journal`, {
        title: newNoteTitle,
        content: newNoteContent
      });
      setTrip(prev => ({ ...prev, journalNotes: res.data }));
      setNewNoteTitle('');
      setNewNoteContent('');
    } catch (err) {
      console.error('Failed to add journal note:', err);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-6">
        <LoadingSkeleton count={3} />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Trip Not Found</h2>
        <button onClick={() => navigate('/dashboard')} className="px-6 py-2.5 rounded-xl bg-button-gradient text-white font-bold">
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Cover Header Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl min-h-[320px] flex items-end p-6 sm:p-10">
        <img
          src={trip.coverImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'}
          alt={trip.destination}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

        <div className="relative z-10 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="px-3 py-1 rounded-full bg-brand-cyan/20 border border-brand-cyan/40 text-brand-cyan text-xs font-extrabold uppercase tracking-wider backdrop-blur-md">
                {trip.tripType || 'Adventure'}
              </span>
              <span className="px-3 py-1 rounded-full bg-brand-purple/20 border border-brand-purple/40 text-brand-purple text-xs font-extrabold backdrop-blur-md">
                {trip.travelers} {trip.travelers === 1 ? 'Traveler' : 'Travelers'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              {trip.destination}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-cyan" />
                <span>From {trip.startingCity}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-brand-purple" />
                <span>{trip.startDate} to {trip.endDate} ({trip.numberOfDays} Days)</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <DollarSign className="w-4 h-4" />
                <span>${trip.budget} Budget</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleToggleSave}
              className={`p-3 rounded-2xl border backdrop-blur-md transition-all ${
                isSaved
                  ? 'bg-pink-500/20 border-pink-500 text-pink-400'
                  : 'bg-slate-900/80 border-white/10 text-slate-300 hover:text-white'
              }`}
              title="Save to Wishlist"
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-pink-400' : ''}`} />
            </button>

            <button
              onClick={handleShare}
              className="p-3 rounded-2xl bg-slate-900/80 border border-white/10 text-slate-300 hover:text-white backdrop-blur-md transition-all"
              title="Share Trip"
            >
              <Share2 className="w-5 h-5" />
            </button>

            <button
              onClick={handleExportPDF}
              className="px-5 py-3 rounded-2xl bg-button-gradient text-white text-xs font-bold shadow-glow-cyan hover:scale-105 transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Export PDF
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto gap-2 p-1.5 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-white/10 no-scrollbar">
        {[
          { id: 'itinerary', label: 'Day-by-Day Itinerary', icon: <Calendar className="w-4 h-4" /> },
          { id: 'transport', label: 'Smart Transport', icon: <Plane className="w-4 h-4" /> },
          { id: 'map', label: 'Interactive Map', icon: <Compass className="w-4 h-4" /> },
          { id: 'hotels', label: 'Hotels & Dining', icon: <BedDouble className="w-4 h-4" /> },
          { id: 'expenses', label: 'Expense Tracker', icon: <DollarSign className="w-4 h-4" /> },
          { id: 'packing', label: 'Packing Checklist', icon: <Luggage className="w-4 h-4" /> },
          { id: 'safety', label: 'Weather & Safety', icon: <Shield className="w-4 h-4" /> },
          { id: 'journal', label: 'Travel Journal', icon: <BookOpen className="w-4 h-4" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-button-gradient text-white shadow-glow-cyan'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.2 }}
        >
          
          {/* TAB 1: Day-by-Day Itinerary */}
          {activeTab === 'itinerary' && (
            <div className="space-y-8">
              {trip.itinerary?.map((day, dIdx) => (
                <GlassCard key={dIdx} className="space-y-6 border-l-4 border-brand-cyan">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-4 gap-2">
                    <div>
                      <span className="text-xs font-extrabold text-brand-cyan uppercase tracking-wider">Day {day.day}</span>
                      <h3 className="text-xl font-bold text-white">{day.title}</h3>
                    </div>
                    <p className="text-xs text-slate-400 italic max-w-md">{day.summary}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {day.activities?.map((act, aIdx) => (
                      <div
                        key={aIdx}
                        className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 space-y-2 hover:border-brand-cyan/30 transition-all"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-[11px] font-bold text-brand-cyan bg-brand-cyan/10 px-2.5 py-0.5 rounded-full border border-brand-cyan/20">
                            {act.timeSlot}
                          </span>
                          <span className="text-xs font-extrabold text-emerald-400">${act.estimatedCost}</span>
                        </div>
                        <h4 className="text-base font-bold text-white">{act.title}</h4>
                        <p className="text-xs text-slate-300 leading-relaxed">{act.description}</p>
                        <div className="flex items-center gap-1 text-[11px] text-slate-400 pt-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          <span>{act.location}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          )}

          {/* TAB 2: Smart Transport Matcher */}
          {activeTab === 'transport' && (
            <SmartTransportComparison
              options={trip.smartTransport}
              startingCity={trip.startingCity}
              destination={trip.destination}
            />
          )}

          {/* TAB 3: Interactive Map */}
          {activeTab === 'map' && (
            <InteractiveMapView
              itinerary={trip.itinerary}
              hotels={trip.hotels}
              destination={trip.destination}
            />
          )}

          {/* TAB 4: Hotels & Dining */}
          {activeTab === 'hotels' && (
            <div className="space-y-10">
              {/* Hotels */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  <BedDouble className="w-6 h-6 text-brand-purple" />
                  Recommended Hotels & Resorts
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {trip.hotels?.map((h, hIdx) => (
                    <GlassCard key={hIdx} className="p-0 overflow-hidden space-y-4 flex flex-col justify-between">
                      <div>
                        <img src={h.image} alt={h.name} className="w-full h-44 object-cover" />
                        <div className="p-5 space-y-2">
                          <div className="flex justify-between items-start">
                            <h4 className="text-base font-bold text-white">{h.name}</h4>
                            <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-md">
                              ★ {h.rating}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400">{h.address}</p>
                          <p className="text-xs text-slate-300 leading-relaxed">{h.description}</p>
                          <div className="flex flex-wrap gap-1 pt-2">
                            {h.highlights?.map((hl, hlIdx) => (
                              <span key={hlIdx} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md">
                                {hl}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="p-5 pt-0 flex items-center justify-between">
                        <span className="text-sm font-extrabold text-emerald-400">${h.pricePerNight}/night</span>
                        <a
                          href={h.bookingLink || 'https://booking.com'}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-brand-purple text-white text-xs font-bold transition-all"
                        >
                          Book Stay
                        </a>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>

              {/* Local Food */}
              <div className="space-y-4 pt-6 border-t border-white/10">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Utensils className="w-6 h-6 text-brand-emerald" />
                  Local Food & Culinary Recommendations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {trip.localFoodSuggestions?.map((food, fIdx) => (
                    <GlassCard key={fIdx} className="space-y-3 border-l-4 border-brand-emerald">
                      <h4 className="text-lg font-bold text-white">{food.dish}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{food.description}</p>
                      <div className="pt-2 border-t border-white/10 flex justify-between text-xs">
                        <span className="text-slate-400">Spot: <strong className="text-white">{food.recommendedSpot}</strong></span>
                        <span className="text-emerald-400 font-bold">{food.priceRange}</span>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Expense Tracker */}
          {activeTab === 'expenses' && (
            <ExpenseTrackerModal
              tripId={trip._id}
              initialBudget={trip.budget}
              initialExpenses={expenses}
              onExpenseAdded={(newExp) => setExpenses([newExp, ...expenses])}
            />
          )}

          {/* TAB 6: Packing Checklist */}
          {activeTab === 'packing' && (
            <PackingChecklistWidget
              tripId={trip._id}
              initialList={trip.packingList}
            />
          )}

          {/* TAB 7: Weather & Safety */}
          {activeTab === 'safety' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <WeatherWidget weather={trip.weather} destination={trip.destination} />

              <GlassCard className="space-y-4">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-rose-400" />
                  Safety Tips & Emergency Contacts
                </h4>

                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-300 uppercase">Local Advisory</p>
                  {trip.safetyTips?.map((tip, tIdx) => (
                    <div key={tIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-4 border-t border-white/10">
                  <p className="text-xs font-bold text-slate-300 uppercase">Emergency Hotlines</p>
                  {trip.emergencyContacts?.map((ec, ecIdx) => (
                    <div key={ecIdx} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-white/5 text-xs">
                      <span className="text-slate-300">{ec.title}</span>
                      <span className="font-mono font-bold text-rose-400 flex items-center gap-1">
                        <PhoneCall className="w-3 h-3" /> {ec.number}
                      </span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}

          {/* TAB 8: Travel Journal */}
          {activeTab === 'journal' && (
            <div className="space-y-6">
              <GlassCard className="space-y-4">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-brand-cyan" />
                  Log Memory / Journal Entry
                </h4>

                <form onSubmit={handleAddJournalNote} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Entry Title (e.g. Sunset at Vagator)"
                    value={newNoteTitle}
                    onChange={(e) => setNewNoteTitle(e.target.value)}
                    className="glass-input w-full px-3.5 py-2 text-sm"
                    required
                  />
                  <textarea
                    rows="3"
                    placeholder="Write your travel thoughts and notes..."
                    value={newNoteContent}
                    onChange={(e) => setNewNoteContent(e.target.value)}
                    className="glass-input w-full px-3.5 py-2 text-sm"
                    required
                  />
                  <button type="submit" className="px-5 py-2.5 rounded-xl bg-button-gradient text-white text-xs font-bold shadow-glow-cyan">
                    Save Memory Entry
                  </button>
                </form>
              </GlassCard>

              <div className="space-y-4">
                {trip.journalNotes?.map((note) => (
                  <GlassCard key={note.id} className="space-y-2 border-l-4 border-brand-purple">
                    <div className="flex justify-between items-center">
                      <h5 className="text-base font-bold text-white">{note.title}</h5>
                      <span className="text-xs text-slate-400">{note.date}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{note.content}</p>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}

        </motion.div>
      </AnimatePresence>

    </div>
  );
}
