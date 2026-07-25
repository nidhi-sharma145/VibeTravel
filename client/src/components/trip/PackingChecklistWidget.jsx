import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Square, Luggage, Plus, CheckCircle2 } from 'lucide-react';
import API from '../../services/api';

export default function PackingChecklistWidget({ tripId, initialList = [] }) {
  const [items, setItems] = useState(initialList);
  const [newItemText, setNewItemText] = useState('');

  const packedCount = items.filter(i => i.packed).length;
  const progressPercent = items.length > 0 ? Math.round((packedCount / items.length) * 100) : 0;

  const toggleItem = async (id) => {
    // Optimistic UI update
    setItems(prev => prev.map(item => item.id === id ? { ...item, packed: !item.packed } : item));
    try {
      await API.patch(`/trips/${tripId}/packing`, { itemId: id });
    } catch (err) {
      console.error('Failed to sync packing toggle:', err);
    }
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemText.trim()) return;

    const newItem = {
      id: `p_${Date.now()}`,
      item: newItemText.trim(),
      category: 'Custom',
      packed: false
    };

    setItems([newItem, ...items]);
    setNewItemText('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Luggage className="w-5 h-5 text-brand-purple" />
            Interactive Packing Checklist
          </h3>
          <p className="text-xs text-slate-400">
            {packedCount} of {items.length} items packed ({progressPercent}%)
          </p>
        </div>

        <div className="w-full sm:w-48 h-2.5 bg-slate-900 rounded-full overflow-hidden border border-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            className="h-full bg-gradient-to-r from-brand-cyan to-brand-emerald"
          />
        </div>
      </div>

      {/* Add Custom Item */}
      <form onSubmit={handleAddItem} className="flex gap-2">
        <input
          type="text"
          placeholder="Add extra item (e.g. Camera Tripod)"
          value={newItemText}
          onChange={(e) => setNewItemText(e.target.value)}
          className="glass-input px-3.5 py-2 text-sm flex-grow"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-brand-cyan font-bold text-sm flex items-center gap-1.5 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>

      {/* Checklist List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item) => (
          <motion.div
            key={item.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggleItem(item.id)}
            className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
              item.packed
                ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                : 'bg-slate-900/60 border-white/10 text-slate-200 hover:border-white/20'
            }`}
          >
            <div className="flex items-center gap-3">
              {item.packed ? (
                <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0" />
              ) : (
                <Square className="w-5 h-5 text-slate-500 shrink-0" />
              )}
              <span className={`text-sm ${item.packed ? 'line-through opacity-80' : ''}`}>
                {item.item}
              </span>
            </div>
            <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-400">
              {item.category}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
