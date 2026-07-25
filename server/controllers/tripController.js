const Trip = require('../models/Trip');
const Expense = require('../models/Expense');
const { getIsConnected } = require('../config/db');
const { generateTripItinerary } = require('../utils/geminiPrompt');
const { generateMockTrip } = require('../utils/mockAiGenerator');

// Memory store fallback for trips and expenses
const memoryTrips = [
  {
    _id: 'demo_trip_1',
    user: 'user_1',
    startingCity: 'Jaipur',
    destination: 'Goa',
    startDate: '2026-08-10',
    endDate: '2026-08-14',
    numberOfDays: 4,
    budget: 1200,
    travelers: 2,
    tripType: 'Adventure',
    interests: ['Beaches', 'Food', 'Nightlife'],
    transportPreference: 'Any',
    priority: 'Balanced',
    isSaved: true,
    createdAt: new Date().toISOString(),
    ...generateMockTrip({
      startingCity: 'Jaipur',
      destination: 'Goa',
      startDate: '2026-08-10',
      endDate: '2026-08-14',
      budget: 1200,
      travelers: 2,
      tripType: 'Adventure',
      interests: ['Beaches', 'Food', 'Nightlife']
    })
  },
  {
    _id: 'demo_trip_2',
    user: 'user_1',
    startingCity: 'New York',
    destination: 'Paris',
    startDate: '2026-09-01',
    endDate: '2026-09-06',
    numberOfDays: 5,
    budget: 2500,
    travelers: 2,
    tripType: 'Luxury',
    interests: ['History', 'Food', 'Photography'],
    transportPreference: 'Flight',
    priority: 'Comfort',
    isSaved: false,
    createdAt: new Date().toISOString(),
    ...generateMockTrip({
      startingCity: 'New York',
      destination: 'Paris',
      startDate: '2026-09-01',
      endDate: '2026-09-06',
      budget: 2500,
      travelers: 2,
      tripType: 'Luxury',
      interests: ['History', 'Food', 'Photography']
    })
  }
];

const memoryExpenses = [];

// @desc    Get user's trips
// @route   GET /api/trips
exports.getUserTrips = async (req, res, next) => {
  try {
    if (getIsConnected()) {
      const trips = await Trip.find({ user: req.user._id }).sort({ createdAt: -1 });
      res.json(trips);
    } else {
      const userTrips = memoryTrips.filter(t => t.user === req.user._id.toString() || t.user === 'user_1');
      res.json(userTrips);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get trip by ID
// @route   GET /api/trips/:id
exports.getTripById = async (req, res, next) => {
  try {
    if (getIsConnected()) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ message: 'Trip not found' });
      res.json(trip);
    } else {
      const trip = memoryTrips.find(t => t._id === req.params.id);
      if (!trip) return res.status(404).json({ message: 'Trip not found' });
      res.json(trip);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create AI Generated Trip
// @route   POST /api/trips
exports.createTrip = async (req, res, next) => {
  try {
    const { startingCity, destination, startDate, endDate, budget, travelers, tripType, interests, transportPreference, priority } = req.body;

    if (!startingCity || !destination || !startDate || !endDate || !budget) {
      return res.status(400).json({ message: 'Please provide all required trip fields' });
    }

    // Call AI Generation Engine
    const generatedData = await generateTripItinerary({
      startingCity,
      destination,
      startDate,
      endDate,
      budget,
      travelers: travelers || 1,
      tripType: tripType || 'Solo',
      interests: interests || ['Nature', 'Food'],
      transportPreference: transportPreference || 'Any',
      priority: priority || 'Balanced'
    });

    if (getIsConnected()) {
      const trip = await Trip.create({
        user: req.user._id,
        ...generatedData
      });
      return res.status(201).json(trip);
    } else {
      const newTrip = {
        _id: `trip_${Date.now()}`,
        user: req.user._id.toString(),
        isSaved: true,
        createdAt: new Date().toISOString(),
        ...generatedData
      };
      memoryTrips.unshift(newTrip);
      return res.status(201).json(newTrip);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle Save/Wishlist status
// @route   PATCH /api/trips/:id/save
exports.toggleSaveTrip = async (req, res, next) => {
  try {
    if (getIsConnected()) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ message: 'Trip not found' });
      trip.isSaved = !trip.isSaved;
      await trip.save();
      return res.json({ isSaved: trip.isSaved });
    } else {
      const trip = memoryTrips.find(t => t._id === req.params.id);
      if (!trip) return res.status(404).json({ message: 'Trip not found' });
      trip.isSaved = !trip.isSaved;
      return res.json({ isSaved: trip.isSaved });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete trip
// @route   DELETE /api/trips/:id
exports.deleteTrip = async (req, res, next) => {
  try {
    if (getIsConnected()) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ message: 'Trip not found' });
      await trip.deleteOne();
      return res.json({ message: 'Trip deleted successfully' });
    } else {
      const idx = memoryTrips.findIndex(t => t._id === req.params.id);
      if (idx !== -1) {
        memoryTrips.splice(idx, 1);
        return res.json({ message: 'Trip deleted successfully' });
      }
      return res.status(404).json({ message: 'Trip not found' });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle packing list item
// @route   PATCH /api/trips/:id/packing
exports.togglePackingItem = async (req, res, next) => {
  try {
    const { itemId } = req.body;
    if (getIsConnected()) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ message: 'Trip not found' });
      const item = trip.packingList.find(p => p.id === itemId);
      if (item) item.packed = !item.packed;
      await trip.save();
      return res.json(trip.packingList);
    } else {
      const trip = memoryTrips.find(t => t._id === req.params.id);
      if (!trip) return res.status(404).json({ message: 'Trip not found' });
      const item = trip.packingList.find(p => p.id === itemId);
      if (item) item.packed = !item.packed;
      return res.json(trip.packingList);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Add Journal Note to trip
// @route   POST /api/trips/:id/journal
exports.addJournalNote = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    const newNote = {
      id: `j_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      title: title || 'New Memory',
      content: content || ''
    };

    if (getIsConnected()) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ message: 'Trip not found' });
      trip.journalNotes.push(newNote);
      await trip.save();
      return res.status(201).json(trip.journalNotes);
    } else {
      const trip = memoryTrips.find(t => t._id === req.params.id);
      if (!trip) return res.status(404).json({ message: 'Trip not found' });
      trip.journalNotes.push(newNote);
      return res.status(201).json(trip.journalNotes);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get Expenses for trip
// @route   GET /api/trips/:id/expenses
exports.getTripExpenses = async (req, res, next) => {
  try {
    if (getIsConnected()) {
      const expenses = await Expense.find({ trip: req.params.id }).sort({ createdAt: -1 });
      res.json(expenses);
    } else {
      const tripExpenses = memoryExpenses.filter(e => e.trip === req.params.id);
      res.json(tripExpenses);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Add Custom Expense to trip
// @route   POST /api/trips/:id/expenses
exports.addTripExpense = async (req, res, next) => {
  try {
    const { title, category, amount, notes, date } = req.body;

    if (!title || !amount) {
      return res.status(400).json({ message: 'Expense title and amount are required' });
    }

    if (getIsConnected()) {
      const expense = await Expense.create({
        trip: req.params.id,
        user: req.user._id,
        title,
        category: category || 'Food',
        amount: Number(amount),
        notes: notes || '',
        date: date || new Date().toISOString().split('T')[0]
      });
      return res.status(201).json(expense);
    } else {
      const newExpense = {
        _id: `exp_${Date.now()}`,
        trip: req.params.id,
        user: req.user._id.toString(),
        title,
        category: category || 'Food',
        amount: Number(amount),
        notes: notes || '',
        date: date || new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString()
      };
      memoryExpenses.unshift(newExpense);
      return res.status(201).json(newExpense);
    }
  } catch (error) {
    next(error);
  }
};

module.exports.memoryTrips = memoryTrips;
