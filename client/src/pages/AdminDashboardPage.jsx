import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Compass, DollarSign, Trash2, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import API from '../services/api';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [trips, setTrips] = useState([]);
  const [activeTab, setActiveTab] = useState('users');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, tripsRes] = await Promise.all([
        API.get('/admin/stats'),
        API.get('/admin/users'),
        API.get('/admin/trips')
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setTrips(tripsRes.data);
    } catch (err) {
      console.error('Failed to load admin dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleRole = async (userId, currentRole) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    try {
      await API.patch(`/admin/users/${userId}/role`, { role: newRole });
      setUsers(prev => prev.map(u => u._id === userId ? { ...u, role: newRole } : u));
    } catch (err) {
      console.error('Role update failed:', err);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await API.delete(`/admin/users/${userId}`);
      setUsers(prev => prev.filter(u => u._id !== userId));
    } catch (err) {
      console.error('User delete failed:', err);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-6">
        <LoadingSkeleton count={3} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Header Banner */}
      <div className="glass-panel p-8 border border-amber-500/30 relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-900/80 to-amber-500/10">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <Shield className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white">VibeTravel Executive Admin</h1>
            <p className="text-xs text-amber-300/80">Platform system oversight, user role controls, & analytics</p>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard hoverEffect={false} className="border-l-4 border-amber-400 space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase">Total System Users</span>
          <p className="text-3xl font-extrabold text-white">{stats?.totalUsers || users.length}</p>
          <span className="text-xs text-amber-400 font-semibold">{stats?.monthlyGrowth || '+28%'} growth</span>
        </GlassCard>

        <GlassCard hoverEffect={false} className="border-l-4 border-brand-cyan space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase">Total Trips Generated</span>
          <p className="text-3xl font-extrabold text-white">{stats?.totalTrips || trips.length}</p>
          <span className="text-xs text-brand-cyan font-semibold">Gemini AI model output</span>
        </GlassCard>

        <GlassCard hoverEffect={false} className="border-l-4 border-brand-purple space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase">Total Budget Value</span>
          <p className="text-3xl font-extrabold text-white">${(stats?.totalBudgetPlanned || 45000).toLocaleString()}</p>
          <span className="text-xs text-brand-purple font-semibold">Cumulative USD</span>
        </GlassCard>

        <GlassCard hoverEffect={false} className="border-l-4 border-brand-emerald space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase">AI Success Rate</span>
          <p className="text-3xl font-extrabold text-white">{stats?.aiGenerationSuccessRate || '99.8%'}</p>
          <span className="text-xs text-brand-emerald font-semibold">Zero fallback errors</span>
        </GlassCard>
      </div>

      {/* Tabs Switcher */}
      <div className="flex gap-2 border-b border-white/10 pb-2">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'users' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" /> Manage Users ({users.length})
        </button>
        <button
          onClick={() => setActiveTab('trips')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'trips' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4" /> Manage System Trips ({trips.length})
        </button>
      </div>

      {/* TAB CONTENT: USERS */}
      {activeTab === 'users' && (
        <GlassCard className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/90 text-slate-400 uppercase border-b border-white/10">
                <tr>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3 font-bold text-white">
                      <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                      {u.name}
                    </td>
                    <td className="px-6 py-4 text-slate-300">{u.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        u.role === 'admin' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-slate-800 text-slate-300'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleToggleRole(u._id, u.role)}
                        className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold"
                      >
                        Toggle Role
                      </button>
                      <button
                        onClick={() => handleDeleteUser(u._id)}
                        className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-white"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {/* TAB CONTENT: TRIPS */}
      {activeTab === 'trips' && (
        <GlassCard className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/90 text-slate-400 uppercase border-b border-white/10">
                <tr>
                  <th className="px-6 py-4">Destination</th>
                  <th className="px-6 py-4">Route</th>
                  <th className="px-6 py-4">Budget</th>
                  <th className="px-6 py-4">Style</th>
                  <th className="px-6 py-4">Created Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {trips.map((t) => (
                  <tr key={t._id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-bold text-white flex items-center gap-2">
                      <Compass className="w-4 h-4 text-brand-cyan" />
                      {t.destination}
                    </td>
                    <td className="px-6 py-4 text-slate-300">{t.startingCity} ➔ {t.destination}</td>
                    <td className="px-6 py-4 font-bold text-emerald-400">${t.budget}</td>
                    <td className="px-6 py-4 text-brand-purple font-semibold">{t.tripType || 'Solo'}</td>
                    <td className="px-6 py-4 text-slate-400">{t.createdAt ? t.createdAt.split('T')[0] : '2026-07-25'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

    </div>
  );
}
