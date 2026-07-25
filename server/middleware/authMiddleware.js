const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { getIsConnected } = require('../config/db');

// Memory store fallback user cache
const memoryUsers = [];

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'vibetravel_secret_jwt_key_2026_super_secure');

      if (getIsConnected()) {
        req.user = await User.findById(decoded.id).select('-password');
      } else {
        const found = memoryUsers.find(u => u._id.toString() === decoded.id);
        req.user = found || {
          _id: decoded.id,
          name: decoded.name || 'Demo User',
          email: decoded.email || 'demo@vibetravel.com',
          role: decoded.role || 'user',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'
        };
      }

      if (!req.user) {
        return res.status(401).json({ message: 'User account not found' });
      }

      next();
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, invalid token' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, token missing' });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: Admin privileges required' });
  }
};

module.exports = { protect, adminOnly, memoryUsers };
