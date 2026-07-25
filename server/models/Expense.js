const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  trip: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trip',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Transport', 'Stay', 'Food', 'Activities', 'Shopping', 'Miscellaneous'],
    default: 'Food'
  },
  amount: {
    type: Number,
    required: true
  },
  date: {
    type: String,
    default: () => new Date().toISOString().split('T')[0]
  },
  notes: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Expense', expenseSchema);
