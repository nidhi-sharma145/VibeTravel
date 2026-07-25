const User = require('../models/User');
const Trip = require('../models/Trip');
const { getIsConnected } = require('../config/db');
const { memoryUsers } = require('../middleware/authMiddleware');
const { memoryTrips } = require('./tripController');

// @desc    Get Admin Overview Analytics
// @route   GET /api/admin/stats
exports.getAdminStats = async (req, res, next) => {
  try {
    if (getIsConnected()) {
      const totalUsers = await User.countDocuments();
      const totalTrips = await Trip.countDocuments();

      const trips = await Trip.find().select('budget destination createdAt');
      const totalBudgetPlanned = trips.reduce((acc, t) => acc + (t.budget || 0), 0);

      res.json({
        totalUsers,
        totalTrips,
        totalBudgetPlanned,
        activeDestinationsCount: 42,
        aiGenerationSuccessRate: '99.4%',
        monthlyGrowth: '+28.5%'
      });
    } else {
      const totalUsers = memoryUsers.length;
      const totalTrips = memoryTrips.length;
      const totalBudgetPlanned = memoryTrips.reduce((acc, t) => acc + (t.budget || 0), 0);

      res.json({
        totalUsers,
        totalTrips,
        totalBudgetPlanned,
        activeDestinationsCount: 24,
        aiGenerationSuccessRate: '99.8%',
        monthlyGrowth: '+34.2%'
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registered users (Admin only)
// @route   GET /api/admin/users
exports.getAllUsers = async (req, res, next) => {
  try {
    if (getIsConnected()) {
      const users = await User.find().select('-password').sort({ createdAt: -1 });
      res.json(users);
    } else {
      res.json(memoryUsers.map(u => ({
        _id: u._id,
        name: u.name,
        email: u.email,
        role: u.role,
        bio: u.bio,
        avatar: u.avatar,
        createdAt: u.createdAt || new Date().toISOString()
      })));
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update user role (Admin only)
// @route   PATCH /api/admin/users/:id/role
exports.updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (getIsConnected()) {
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).json({ message: 'User not found' });
      user.role = role || user.role;
      await user.save();
      return res.json(user);
    } else {
      const user = memoryUsers.find(u => u._id === req.params.id);
      if (!user) return res.status(404).json({ message: 'User not found' });
      user.role = role || user.role;
      return res.json(user);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete User (Admin only)
// @route   DELETE /api/admin/users/:id
exports.deleteUser = async (req, res, next) => {
  try {
    if (getIsConnected()) {
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).json({ message: 'User not found' });
      await user.deleteOne();
      return res.json({ message: 'User removed by admin' });
    } else {
      const idx = memoryUsers.findIndex(u => u._id === req.params.id);
      if (idx !== -1) {
        memoryUsers.splice(idx, 1);
        return res.json({ message: 'User removed by admin' });
      }
      return res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get all trips system-wide (Admin only)
// @route   GET /api/admin/trips
exports.getAllTripsAdmin = async (req, res, next) => {
  try {
    if (getIsConnected()) {
      const trips = await Trip.find().populate('user', 'name email').sort({ createdAt: -1 });
      res.json(trips);
    } else {
      res.json(memoryTrips);
    }
  } catch (error) {
    next(error);
  }
};
