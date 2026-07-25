import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, Compass, ArrowRight, MapPin, Plane, ShieldCheck, 
  DollarSign, Zap, Star, Users, CheckCircle2, ChevronRight, Globe
} from 'lucide-react';
import GlassCard from '../components/common/GlassCard';

export default function LandingPage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const popularDestinations = [
    {
      name: 'Goa, India',
      category: 'Beach',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      price: '$450/trip',
      tag: 'Popular'
    },
    {
      name: 'Kyoto & Tokyo, Japan',
      category: 'Culture',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
      rating: 5.0,
      price: '$1,800/trip',
      tag: 'Trending'
    },
    {
      name: 'Swiss Alps, Switzerland',
      category: 'Mountains',
      image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      price: '$2,100/trip',
      tag: 'Luxury'
    },
    {
      name: 'Paris & Côte d\'Azur, France',
      category: 'Romantic',
      image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      price: '$1,400/trip',
      tag: 'Top Rated'
    },
    {
      name: 'Bali, Indonesia',
      category: 'Beach',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
      rating: 4.7,
      price: '$750/trip',
      tag: 'Backpacking'
    },
    {
      name: 'Santorini, Greece',
      category: 'Romantic',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      price: '$1,600/trip',
      tag: 'Must Visit'
    }
  ];

  const filteredDestinations = selectedCategory === 'All'
    ? popularDestinations
    : popularDestinations.filter(d => d.category === selectedCategory);

  const features = [
    {
      icon: <Sparkles className="w-7 h-7 text-brand-cyan" />,
      title: 'AI Itinerary Architect',
      description: 'Generates hour-by-hour schedules customized to your precise dates, budget tier, and unique vibe.'
    },
    {
      icon: <Plane className="w-7 h-7 text-brand-purple" />,
      title: 'Smart Transport Recommender',
      description: 'Calculates side-by-side cost, time, pros, cons, and fuel tolls for Flights, Trains, Buses, and Cars.'
    },
    {
      icon: <Compass className="w-7 h-7 text-brand-emerald" />,
      title: 'Interactive OpenStreetMap',
      description: 'Visualize your daily activity spots, handpicked hotels, and dining recommendations on interactive maps.'
    },
    {
      icon: <DollarSign className="w-7 h-7 text-amber-400" />,
      title: 'Real-Time Expense Logger',
      description: 'Track spending against budget limits with automated category breakdowns and visual charts.'
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-rose-400" />,
      title: 'Safety & Emergency Support',
      description: 'Access local emergency contacts, cultural etiquette, weather forecasts, and safety advisories.'
    },
    {
      icon: <Zap className="w-7 h-7 text-sky-400" />,
      title: 'PDF Export & Sharing',
      description: 'Export pristine PDF itineraries for offline travel or share live digital web links with your travel group.'
    }
  ];

  const testimonials = [
    {
      quote: "VibeTravel planned our 10-day trip to Goa with unbelievable accuracy. The Smart Transport comparison saved us over $300 on local transit!",
      author: "Sophia Martinez",
      title: "Digital Nomad",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "The glassmorphic design and instant Gemini itineraries feel lightyears ahead of any old-school travel app. Truly premium SaaS quality.",
      author: "David Chen",
      title: "Tech Lead & Explorer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Loved the packing checklist and expense logger. My friends and I kept our entire European road trip under budget without stress.",
      author: "Elena Rostova",
      title: "Travel Blogger",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    }
  ];

  return (
    <div className="space-y-28 pb-12 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-12 lg:pt-20 px-4 max-w-7xl mx-auto text-center space-y-8">
        
        {/* Animated Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-brand-cyan/30 text-brand-cyan text-xs sm:text-sm font-bold shadow-glow-cyan"
        >
          <Sparkles className="w-4 h-4 animate-spin-slow" />
          <span>Next-Gen Travel AI Powered by Google Gemini</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]"
        >
          Plan Your Dream Trip <br />
          <span className="gradient-text">Powered by AI Precision</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed font-normal"
        >
          Experience hyper-personalized day-by-day itineraries, smart multi-modal transport comparisons, interactive maps, and budget tracking tailored to your exact travel vibe.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <Link
            to="/create-trip"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-button-gradient text-white text-base font-extrabold shadow-glow-cyan hover:scale-105 transition-all flex items-center justify-center gap-3"
          >
            <Sparkles className="w-5 h-5 fill-white" />
            Generate My AI Trip
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/dashboard"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-slate-200 text-base font-bold transition-all flex items-center justify-center gap-2"
          >
            Explore Dashboard
          </Link>
        </motion.div>

        {/* Glass Mockup Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="pt-8 max-w-5xl mx-auto"
        >
          <div className="glass-panel p-3 border border-white/15 rounded-3xl shadow-2xl relative overflow-hidden group">
            <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-white/5 space-y-6 text-left">
              
              {/* Fake Window Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs text-slate-400 font-mono">vibetravel.ai / preview / goa-adventure</span>
                </div>
                <span className="text-xs font-bold text-brand-cyan bg-brand-cyan/10 px-3 py-1 rounded-full border border-brand-cyan/30">
                  ⚡ AI Recommended Transport: Flight (2.5 hrs)
                </span>
              </div>

              {/* Sample Preview Layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 glass-card p-4 space-y-3 border-l-4 border-brand-cyan">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-brand-cyan uppercase tracking-wider">Day 1 • Sunset & Coastal Gastronomy</span>
                    <span className="text-xs text-slate-400">$140 estimated</span>
                  </div>
                  <h4 className="text-lg font-bold text-white">Exploring North Goa's Beaches & Night Market</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Morning cliff walk at Vagator followed by authentic Goan fish curry lunch. Evening sunset cruise & night bazaar exploration.
                  </p>
                </div>
                <div className="glass-card p-4 space-y-2 border-l-4 border-brand-purple">
                  <span className="text-xs font-bold text-brand-purple uppercase tracking-wider">Smart Budget Breakdown</span>
                  <div className="text-2xl font-extrabold text-white">$1,200 <span className="text-xs text-slate-400 font-normal">total</span></div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-cyan to-brand-purple w-[75%]" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </motion.div>

      </section>

      {/* Feature Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Engineered for <span className="gradient-text">Unrivaled Travel</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Every feature is crafted to remove trip planning friction and deliver a seamless SaaS experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <GlassCard key={idx} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-white/10 w-fit">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-white">{feat.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feat.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Popular Destinations Showcase */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Popular <span className="gradient-text">Global Destinations</span>
            </h2>
            <p className="text-slate-400 text-sm">
              Discover top-rated destinations ready for instant AI itinerary generation.
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {['All', 'Beach', 'Mountains', 'Culture', 'Romantic'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-button-gradient text-white shadow-glow-cyan'
                    : 'bg-slate-900 border border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Destination Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest, idx) => (
            <GlassCard key={idx} className="group p-0 overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                <span className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-brand-cyan border border-brand-cyan/30">
                  {dest.tag}
                </span>

                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <h3 className="text-xl font-extrabold text-white">{dest.name}</h3>
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold mt-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{dest.rating}</span>
                      <span className="text-slate-400 font-normal ml-1">({dest.category})</span>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-emerald-400">{dest.price}</span>
                </div>
              </div>

              <div className="p-5 flex items-center justify-between">
                <span className="text-xs text-slate-400">Generate 3-7 day itinerary instantly</span>
                <button
                  onClick={() => navigate(`/create-trip?destination=${encodeURIComponent(dest.name)}`)}
                  className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-brand-cyan hover:bg-brand-cyan hover:text-slate-950 font-bold text-xs flex items-center gap-1 transition-all"
                >
                  Plan Trip <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Loved by <span className="gradient-text">Global Travelers</span>
          </h2>
          <p className="text-slate-400 text-sm">See how VibeTravel transforms travel planning worldwide.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <GlassCard key={idx} className="space-y-4">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed italic">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <img src={t.avatar} alt={t.author} className="w-10 h-10 rounded-full object-cover border border-brand-cyan/40" />
                <div>
                  <h4 className="text-sm font-bold text-white">{t.author}</h4>
                  <p className="text-xs text-slate-400">{t.title}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="glass-panel p-8 sm:p-12 text-center space-y-6 border border-brand-cyan/30 relative overflow-hidden bg-gradient-to-r from-brand-purple/20 via-slate-900 to-brand-cyan/20">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Ready for Your Next Great Vibe?
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto text-base">
            Join thousands of travelers creating instant luxury itineraries with Gemini AI.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-button-gradient text-white font-extrabold text-base shadow-glow-cyan hover:scale-105 transition-all"
          >
            Start Planning Free <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}
