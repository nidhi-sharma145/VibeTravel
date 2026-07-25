import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Globe, Github, Twitter, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-slate-950/80 backdrop-blur-xl mt-20 pt-16 pb-12 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand info */}
        <div className="space-y-4 md:col-span-1">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-cyan via-brand-blue to-brand-purple p-[2px]">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-brand-cyan" />
              </div>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white">
              Vibe<span className="gradient-text">Travel</span>
            </span>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed">
            Crafting luxury AI-powered travel itineraries, smart transport analytics, and unforgettable journeys across the globe.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="#" className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-brand-cyan hover:border-brand-cyan/40 transition-all">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-brand-purple hover:border-brand-purple/40 transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold text-base mb-4">Navigation</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><Link to="/dashboard" className="hover:text-brand-cyan transition-colors">Dashboard</Link></li>
            <li><Link to="/create-trip" className="hover:text-brand-cyan transition-colors">AI Trip Creator</Link></li>
            <li><Link to="/wishlist" className="hover:text-brand-cyan transition-colors">Saved Wishlist</Link></li>
            <li><Link to="/profile" className="hover:text-brand-cyan transition-colors">User Profile</Link></li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h4 className="text-white font-bold text-base mb-4">Core Features</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><span className="hover:text-white transition-colors">Gemini AI Itineraries</span></li>
            <li><span className="hover:text-white transition-colors">Smart Transport Matcher</span></li>
            <li><span className="hover:text-white transition-colors">Interactive OpenStreetMap</span></li>
            <li><span className="hover:text-white transition-colors">Expense & Packing Tracker</span></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-4">
          <h4 className="text-white font-bold text-base">Stay Inspired</h4>
          <p className="text-slate-400 text-sm">
            Subscribe for curated luxury travel itineraries & destination drops.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="glass-input px-3.5 py-2.5 text-sm w-full focus:ring-0"
            />
            <button className="px-4 py-2.5 rounded-xl bg-button-gradient text-white text-sm font-bold shadow-glow-cyan hover:scale-105 transition-transform">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-slate-500 text-sm gap-4">
        <p>© 2026 VibeTravel SaaS Inc. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> for global adventurers
        </p>
      </div>
    </footer>
  );
}
