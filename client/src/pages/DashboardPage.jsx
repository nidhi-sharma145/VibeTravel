import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { 
  Sparkles, Compass, Plus, Heart, Plane, Calendar, DollarSign, 
  ChevronRight, MapPin, Trash2, ArrowUpRight, TrendingUp, ShieldCheck 
} from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import API from '../services/api';

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    setLoading(true);
    try {
      const res = await API.get('/trips');
      setTrips(res.data);
    } catch (err) {
      console.error('Failed to fetch user trips:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTrip = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this trip itinerary?')) return;
    try {
      await API.delete(`/trips/${id}`);
      setTrips(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      console.error('Failed to delete trip:', err);
    }
  };

  const totalPlanned = trips.reduce((sum, t) => sum + (t.budget || 0), 0);
  const savedTripsCount = trips.filter(t => t.isSaved).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Welcome Banner */}
      <div className="glass-panel p-8 sm:p-10 border border-white/10 relative overflow-hidden bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-brand-purple/10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'}
              alt={user?.name || 'User'}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-brand-cyan/40 shadow-glow-cyan"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Welcome back, <span className="gradient-text">{user?.name || 'Explorer'}</span>! 👋
                </h1>
              </div>
              <p className="text-sm text-slate-400 mt-1">
                Where should Google Gemini take you next? Create your next luxury itinerary today.
              </p>
            </div>
          </div>

          <Link
            to="/create-trip"
            className="px-6 py-3.5 rounded-2xl bg-button-gradient text-white font-extrabold text-sm shadow-glow-cyan hover:scale-105 transition-all flex items-center gap-2 shrink-0"
          >
            <Plus className="w-5 h-5" /> Create New AI Trip
          </Link>
        </div>
      </div>

      {/* Travel Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard hoverEffect={false} className="border-l-4 border-brand-cyan space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Trips</span>
            <div className="p-2 rounded-xl bg-brand-cyan/10 text-brand-cyan"><Plane className="w-5 h-5" /></div>
          </div>
          <p className="text-3xl font-extrabold text-white">{trips.length}</p>
          <p className="text-xs text-brand-cyan">Generated with AI</p>
        </GlassCard>

        <GlassCard hoverEffect={false} className="border-l-4 border-brand-purple space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Budget Planned</span>
            <div className="p-2 rounded-xl bg-brand-purple/10 text-brand-purple"><DollarSign className="w-5 h-5" /></div>
          </div>
          <p className="text-3xl font-extrabold text-white">${totalPlanned.toLocaleString()}</p>
          <p className="text-xs text-brand-purple">USD total value</p>
        </GlassCard>

        <GlassCard hoverEffect={false} className="border-l-4 border-pink-500 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Wishlist Trips</span>
            <div className="p-2 rounded-xl bg-pink-500/10 text-pink-400"><Heart className="w-5 h-5" /></div>
          </div>
          <p className="text-3xl font-extrabold text-white">{savedTripsCount}</p>
          <p className="text-xs text-pink-400">Saved destinations</p>
        </GlassCard>

        <GlassCard hoverEffect={false} className="border-l-4 border-brand-emerald space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">AI Accuracy</span>
            <div className="p-2 rounded-xl bg-brand-emerald/10 text-brand-emerald"><ShieldCheck className="w-5 h-5" /></div>
          </div>
          <p className="text-3xl font-extrabold text-white">99.8%</p>
          <p className="text-xs text-brand-emerald">Optimal transport match</p>
        </GlassCard>
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-brand-cyan" /> Quick Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Link
            to="/create-trip"
            className="p-5 rounded-2xl glass-card border border-white/10 hover:border-brand-cyan/40 hover:bg-slate-900/80 transition-all flex flex-col items-center justify-center text-center space-y-2 group"
          >
            <div className="p-3 rounded-2xl bg-brand-cyan/10 text-brand-cyan group-hover:scale-110 transition-transform">
              <Plus className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold text-white">New Trip</span>
          </Link>

          <Link
            to="/wishlist"
            className="p-5 rounded-2xl glass-card border border-white/10 hover:border-pink-500/40 hover:bg-slate-900/80 transition-all flex flex-col items-center justify-center text-center space-y-2 group"
          >
            <div className="p-3 rounded-2xl bg-pink-500/10 text-pink-400 group-hover:scale-110 transition-transform">
              <Heart className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold text-white">Saved Wishlist</span>
          </Link>

          <Link
            to="/profile"
            className="p-5 rounded-2xl glass-card border border-white/10 hover:border-brand-purple/40 hover:bg-slate-900/80 transition-all flex flex-col items-center justify-center text-center space-y-2 group"
          >
            <div className="p-3 rounded-2xl bg-brand-purple/10 text-brand-purple group-hover:scale-110 transition-transform">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold text-white">My Preferences</span>
          </Link>

          <Link
            to="/admin"
            className="p-5 rounded-2xl glass-card border border-white/10 hover:border-amber-500/40 hover:bg-slate-900/80 transition-all flex flex-col items-center justify-center text-center space-y-2 group"
          >
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold text-white">Platform Stats</span>
          </Link>
        </div>
      </div>

      {/* Trips Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-white">My Travel Itineraries</h2>
            <p className="text-xs text-slate-400">Manage and view your generated AI itineraries</p>
          </div>

          <Link to="/create-trip" className="text-xs font-bold text-brand-cyan hover:underline flex items-center gap-1">
            + Generate Another <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingSkeleton count={3} />
        ) : trips.length === 0 ? (
          <GlassCard className="text-center py-16 space-y-4">
            <Compass className="w-16 h-16 text-slate-600 mx-auto animate-pulse" />
            <h3 className="text-xl font-bold text-white">No Trips Created Yet</h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              Ready to embark on your next journey? Tell Gemini your destination and budget to craft a luxury trip!
            </p>
            <Link
              to="/create-trip"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-button-gradient text-white font-extrabold text-sm shadow-glow-cyan"
            >
              <Plus className="w-4 h-4" /> Create First Trip
            </Link>
          </GlassCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.map((trip) => (
              <GlassCard
                key={trip._id}
                onClick={() => navigate(`/trip/${trip._id}`)}
                className="group cursor-pointer p-0 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={trip.coverImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'}
                      alt={trip.destination}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    
                    <button
                      onClick={(e) => handleDeleteTrip(trip._id, e)}
                      className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/80 hover:bg-rose-500 text-slate-400 hover:text-white transition-colors border border-white/10"
                      title="Delete trip"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-cyan bg-slate-950/80 px-2.5 py-1 rounded-full border border-brand-cyan/30">
                        {trip.tripType || 'Adventure'}
                      </span>
                      <span className="text-sm font-extrabold text-emerald-400 bg-slate-950/80 px-2.5 py-1 rounded-full border border-emerald-500/30">
                        ${trip.budget}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white group-hover:text-brand-cyan transition-colors flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-brand-cyan" />
                        {trip.destination}
                      </h3>
                      <span className="text-xs text-slate-400">from {trip.startingCity}</span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-400 border-t border-b border-white/10 py-2.5">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-brand-purple" />
                        <span>{trip.startDate} to {trip.endDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Compass className="w-3.5 h-3.5 text-brand-cyan" />
                        <span>{trip.numberOfDays || 3} Days</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1 flex items-center justify-between text-xs text-slate-400">
                  <span>Smart Transport Matched</span>
                  <span className="text-brand-cyan font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Details <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
