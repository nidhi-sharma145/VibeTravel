const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { getIsConnected } = require('../config/db');
const { memoryUsers } = require('../middleware/authMiddleware');

// Seed default admin and user in memory for non-mongo environments
if (memoryUsers.length === 0) {
  memoryUsers.push({
    _id: 'user_1',
    name: 'Alex Rivera',
    email: 'alex@vibetravel.com',
    passwordHash: bcrypt.hashSync('password123', 10),
    role: 'user',
    bio: 'Wanderlust Explorer & Digital Nomad',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    preferredCurrency: 'USD',
    savedTrips: []
  });
  memoryUsers.push({
    _id: 'admin_1',
    name: 'Admin Vibe',
    email: 'admin@vibetravel.com',
    passwordHash: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    bio: 'System Administrator',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    preferredCurrency: 'USD',
    savedTrips: []
  });
}

const generateToken = (id, name, email, role) => {
  return jwt.sign(
    { id, name, email, role },
    process.env.JWT_SECRET || 'vibetravel_secret_jwt_key_2026_super_secure',
    { expiresIn: '30d' }
  );
};

// @desc    Register a new user
// @route   POST /api/auth/register
exports.registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please enter all required fields' });
    }

    if (getIsConnected()) {
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({ message: 'User with this email already exists' });
      }

      const user = await User.create({
        name,
        email,
        password,
        role: role === 'admin' ? 'admin' : 'user'
      });

      return res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        bio: user.bio,
        token: generateToken(user._id, user.name, user.email, user.role)
      });
    } else {
      const existing = memoryUsers.find(u => u.email === email.toLowerCase());
      if (existing) {
        return res.status(400).json({ message: 'User with this email already exists' });
      }

      const newUser = {
        _id: `user_${Date.now()}`,
        name,
        email: email.toLowerCase(),
        passwordHash: bcrypt.hashSync(password, 10),
        role: role === 'admin' ? 'admin' : 'user',
        bio: 'Wanderlust Explorer',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        preferredCurrency: 'USD',
        savedTrips: []
      };
      memoryUsers.push(newUser);

      return res.status(201).json({
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        avatar: newUser.avatar,
        bio: newUser.bio,
        token: generateToken(newUser._id, newUser.name, newUser.email, newUser.role)
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
exports.loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    if (getIsConnected()) {
      const user = await User.findOne({ email }).select('+password');
      if (user && (await user.matchPassword(password))) {
        return res.json({
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          bio: user.bio,
          token: generateToken(user._id, user.name, user.email, user.role)
        });
      } else {
        return res.status(401).json({ message: 'Invalid email or password' });
      }
    } else {
      const user = memoryUsers.find(u => u.email === email.toLowerCase());
      if (user && bcrypt.compareSync(password, user.passwordHash)) {
        return res.json({
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          bio: user.bio,
          token: generateToken(user._id, user.name, user.email, user.role)
        });
      } else {
        return res.status(401).json({ message: 'Invalid email or password' });
      }
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
exports.getUserProfile = async (req, res, next) => {
  try {
    res.json(req.user);
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
exports.updateUserProfile = async (req, res, next) => {
  try {
    const { name, bio, avatar, preferredCurrency } = req.body;

    if (getIsConnected()) {
      const user = await User.findById(req.user._id);
      if (user) {
        user.name = name || user.name;
        user.bio = bio || user.bio;
        user.avatar = avatar || user.avatar;
        user.preferredCurrency = preferredCurrency || user.preferredCurrency;
        const updatedUser = await user.save();
        return res.json({
          _id: updatedUser._id,
          name: updatedUser.name,
          email: updatedUser.email,
          role: updatedUser.role,
          avatar: updatedUser.avatar,
          bio: updatedUser.bio,
          preferredCurrency: updatedUser.preferredCurrency
        });
      }
    } else {
      const userIdx = memoryUsers.findIndex(u => u._id === req.user._id);
      if (userIdx !== -1) {
        memoryUsers[userIdx].name = name || memoryUsers[userIdx].name;
        memoryUsers[userIdx].bio = bio || memoryUsers[userIdx].bio;
        memoryUsers[userIdx].avatar = avatar || memoryUsers[userIdx].avatar;
        memoryUsers[userIdx].preferredCurrency = preferredCurrency || memoryUsers[userIdx].preferredCurrency;
        return res.json(memoryUsers[userIdx]);
      }
    }
    res.status(404).json({ message: 'User not found' });
  } catch (error) {
    next(error);
  }
};

// @desc    Forgot Password Mock Handler
// @route   POST /api/auth/forgot-password
exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    res.json({ message: `Password reset instructions sent to ${email} (Demo feature)` });
  } catch (error) {
    next(error);
  }
};
