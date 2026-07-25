const express = require('express');
const router = express.Router();
const {
  getUserTrips,
  getTripById,
  createTrip,
  toggleSaveTrip,
  deleteTrip,
  togglePackingItem,
  addJournalNote,
  getTripExpenses,
  addTripExpense
} = require('../controllers/tripController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getUserTrips)
  .post(protect, createTrip);

router.route('/:id')
  .get(protect, getTripById)
  .delete(protect, deleteTrip);

router.patch('/:id/save', protect, toggleSaveTrip);
router.patch('/:id/packing', protect, togglePackingItem);
router.post('/:id/journal', protect, addJournalNote);

router.route('/:id/expenses')
  .get(protect, getTripExpenses)
  .post(protect, addTripExpense);

module.exports = router;
