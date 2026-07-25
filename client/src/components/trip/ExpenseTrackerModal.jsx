import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Plus, Trash2, PieChart, ShoppingBag, Utensils, Bus, BedDouble, Activity } from 'lucide-react';
import API from '../../services/api';

export default function ExpenseTrackerModal({ tripId, initialBudget = 1000, initialExpenses = [], onExpenseAdded }) {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [loading, setLoading] = useState(false);

  const totalSpent = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const remainingBudget = initialBudget - totalSpent;
  const percentageSpent = Math.min(100, Math.round((totalSpent / initialBudget) * 100));

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    setLoading(true);
    try {
      const res = await API.post(`/trips/${tripId}/expenses`, {
        title,
        amount: Number(amount),
        category
      });
      setExpenses([res.data, ...expenses]);
      setTitle('');
      setAmount('');
      if (onExpenseAdded) onExpenseAdded(res.data);
    } catch (err) {
      // Fallback local append if offline
      const localExp = {
        _id: `temp_${Date.now()}`,
        title,
        amount: Number(amount),
        category,
        date: new Date().toISOString().split('T')[0]
      };
      setExpenses([localExp, ...expenses]);
      setTitle('');
      setAmount('');
    } finally {
      setLoading(false);
    }
  };

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'Food': return <Utensils className="w-4 h-4 text-emerald-400" />;
      case 'Transport': return <Bus className="w-4 h-4 text-cyan-400" />;
      case 'Stay': return <BedDouble className="w-4 h-4 text-purple-400" />;
      case 'Activities': return <Activity className="w-4 h-4 text-amber-400" />;
      default: return <ShoppingBag className="w-4 h-4 text-pink-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Budget Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-4 border-l-4 border-brand-cyan">
          <p className="text-xs text-slate-400">Total Planned Budget</p>
          <p className="text-2xl font-extrabold text-white">${initialBudget}</p>
        </div>
        <div className="glass-card p-4 border-l-4 border-emerald-400">
          <p className="text-xs text-slate-400">Total Expenses Logged</p>
          <p className="text-2xl font-extrabold text-emerald-400">${totalSpent}</p>
        </div>
        <div className={`glass-card p-4 border-l-4 ${remainingBudget < 0 ? 'border-rose-500' : 'border-brand-purple'}`}>
          <p className="text-xs text-slate-400">Remaining Balance</p>
          <p className={`text-2xl font-extrabold ${remainingBudget < 0 ? 'text-rose-400' : 'text-brand-purple'}`}>
            ${remainingBudget}
          </p>
        </div>
      </div>

      {/* Spending Progress Bar */}
      <div className="glass-card p-4 space-y-2">
        <div className="flex justify-between text-xs font-semibold">
          <span className="text-slate-300">Budget Usage</span>
          <span className={percentageSpent > 90 ? 'text-rose-400' : 'text-brand-cyan'}>
            {percentageSpent}% of ${initialBudget}
          </span>
        </div>
        <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentageSpent}%` }}
            className={`h-full rounded-full ${
              percentageSpent > 90
                ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                : 'bg-button-gradient'
            }`}
          />
        </div>
      </div>

      {/* Add New Expense Form */}
      <form onSubmit={handleAddExpense} className="glass-card p-5 border border-white/10 space-y-4">
        <h4 className="text-sm font-bold text-white flex items-center gap-2">
          <Plus className="w-4 h-4 text-brand-cyan" />
          Log New Spending
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Expense title (e.g. Seafood Dinner)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="glass-input px-3.5 py-2 text-sm"
            required
          />
          <input
            type="number"
            placeholder="Amount ($)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="glass-input px-3.5 py-2 text-sm"
            required
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="glass-input px-3.5 py-2 text-sm bg-slate-900 text-white"
          >
            <option value="Food">Food & Dining</option>
            <option value="Transport">Transport</option>
            <option value="Stay">Accommodation</option>
            <option value="Activities">Activities</option>
            <option value="Shopping">Shopping</option>
            <option value="Miscellaneous">Miscellaneous</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-xl bg-button-gradient text-white font-bold text-sm shadow-glow-cyan hover:scale-[1.01] transition-all"
        >
          {loading ? 'Logging...' : 'Add Expense'}
        </button>
      </form>

      {/* Expenses History List */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-slate-300">Expense Log History</h4>
        {expenses.length === 0 ? (
          <p className="text-xs text-slate-500 italic py-4 text-center">No expenses logged yet. Add your first spending above!</p>
        ) : (
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {expenses.map((item) => (
              <div
                key={item._id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-white/5 hover:border-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-800 border border-white/10">
                    {getCategoryIcon(item.category)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{item.title}</p>
                    <p className="text-xs text-slate-400">{item.category} • {item.date}</p>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-emerald-400">
                  +${item.amount}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
