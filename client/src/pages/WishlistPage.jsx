import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Compass, ArrowUpRight, Calendar, MapPin, Trash2 } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import API from '../services/api';

export default function WishlistPage() {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSavedTrips();
  }, []);

  const fetchSavedTrips = async () => {
    setLoading(true);
    try {
      const res = await API.get('/trips');
      const savedOnly = res.data.filter(t => t.isSaved);
      setTrips(savedOnly);
    } catch (err) {
      console.error('Failed to load wishlist:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromWishlist = async (id, e) => {
    e.stopPropagation();
    try {
      await API.patch(`/trips/${id}/save`);
      setTrips(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      console.error('Failed to toggle save:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
          <Heart className="w-8 h-8 text-pink-400 fill-pink-400" />
          Saved Wishlist Destinations
        </h1>
        <p className="text-sm text-slate-400">Your bookmarked AI itineraries ready for travel</p>
      </div>

      {loading ? (
        <LoadingSkeleton count={3} />
      ) : trips.length === 0 ? (
        <GlassCard className="text-center py-16 space-y-4">
          <Heart className="w-16 h-16 text-slate-600 mx-auto animate-pulse" />
          <h3 className="text-xl font-bold text-white">Your Wishlist is Empty</h3>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Bookmark your favorite generated trip itineraries using the heart icon to access them here anytime!
          </p>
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
                    src={trip.coverImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800'}
                    alt={trip.destination}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  <button
                    onClick={(e) => handleRemoveFromWishlist(trip._id, e)}
                    className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/80 hover:bg-rose-500 text-pink-400 hover:text-white transition-colors border border-white/10"
                    title="Remove from wishlist"
                  >
                    <Heart className="w-4 h-4 fill-pink-400" />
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
                  <h3 className="text-xl font-bold text-white group-hover:text-brand-cyan transition-colors flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-brand-cyan" />
                    {trip.destination}
                  </h3>
                  <div className="flex items-center gap-4 text-xs text-slate-400 border-t border-b border-white/10 py-2.5">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-purple" />
                      <span>{trip.startDate} to {trip.endDate}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-1 flex items-center justify-between text-xs text-slate-400">
                <span>Wishlist Saved</span>
                <span className="text-brand-cyan font-bold flex items-center gap-1">
                  Open Trip <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
