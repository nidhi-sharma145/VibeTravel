import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, CheckCircle2, AlertCircle, Save } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';

export default function ProfilePage() {
  const { user, updateUserProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || 'Global Traveler & Explorer');
  const [avatar, setAvatar] = useState(user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300');
  const [currency, setCurrency] = useState(user?.preferredCurrency || 'USD');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const sampleAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await updateUserProfile({
        name,
        bio,
        avatar,
        preferredCurrency: currency
      });
      setMessage('Profile updated successfully!');
    } catch (err) {
      setMessage('Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-white">Account Settings & Vibe Profile</h1>
        <p className="text-sm text-slate-400">Manage your personal information and travel preferences</p>
      </div>

      <GlassCard hoverEffect={false} className="p-8 border border-white/10 space-y-6">
        
        {message && (
          <div className="p-3.5 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Avatar Selector */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300">Choose Profile Avatar</label>
            <div className="flex items-center gap-4">
              <img src={avatar} alt="Selected Avatar" className="w-16 h-16 rounded-full object-cover border-2 border-brand-cyan shadow-glow-cyan" />
              <div className="flex gap-2">
                {sampleAvatars.map((av, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAvatar(av)}
                    className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all ${
                      avatar === av ? 'border-brand-cyan scale-110' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={av} alt="Avatar option" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="glass-input w-full px-3.5 py-2.5 text-sm"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Email Address (Read Only)</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="glass-input w-full px-3.5 py-2.5 text-sm opacity-60 bg-slate-900"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Bio</label>
            <textarea
              rows="3"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="glass-input w-full px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Preferred Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="glass-input w-full px-3.5 py-2.5 text-sm bg-slate-900"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="INR">INR (₹)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Role Status</label>
              <div className="px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-bold text-slate-300 flex items-center gap-2">
                <Shield className="w-4 h-4 text-brand-purple" />
                <span className="capitalize">{user?.role || 'User'}</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3.5 rounded-xl bg-button-gradient text-white font-bold text-sm shadow-glow-cyan flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Profile Changes'}
          </button>
        </form>

      </GlassCard>
    </div>
  );
}
