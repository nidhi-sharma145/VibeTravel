const mongoose = require('mongoose');

const dayScheduleSchema = new mongoose.Schema({
  day: Number,
  title: String,
  summary: String,
  activities: [{
    timeSlot: { type: String, enum: ['Morning', 'Afternoon', 'Evening', 'Night'] },
    title: String,
    description: String,
    location: String,
    estimatedCost: Number,
    lat: Number,
    lng: Number,
    category: String
  }]
});

const hotelSchema = new mongoose.Schema({
  name: String,
  rating: Number,
  pricePerNight: Number,
  address: String,
  description: String,
  highlights: [String],
  image: String,
  lat: Number,
  lng: Number,
  bookingLink: String
});

const transportOptionSchema = new mongoose.Schema({
  type: { type: String, enum: ['Flight', 'Train', 'Bus', 'Car'] },
  estimatedCost: Number,
  estimatedTime: String,
  durationHours: Number,
  pros: [String],
  cons: [String],
  fuelCost: Number,
  tolls: Number,
  drivingTime: String,
  isRecommended: Boolean,
  recommendationReason: String
});

const tripSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startingCity: {
    type: String,
    required: true
  },
  destination: {
    type: String,
    required: true
  },
  startDate: {
    type: String,
    required: true
  },
  endDate: {
    type: String,
    required: true
  },
  numberOfDays: {
    type: Number,
    default: 3
  },
  budget: {
    type: Number,
    required: true
  },
  travelers: {
    type: Number,
    default: 1
  },
  tripType: {
    type: String,
    enum: ['Solo', 'Couple', 'Friends', 'Family', 'Luxury', 'Backpacking', 'Adventure', 'Business'],
    default: 'Solo'
  },
  interests: [{
    type: String
  }],
  transportPreference: {
    type: String,
    enum: ['Any', 'Flight', 'Train', 'Bus', 'Car'],
    default: 'Any'
  },
  priority: {
    type: String,
    enum: ['Cheapest', 'Fastest', 'Comfort', 'Balanced'],
    default: 'Balanced'
  },
  coverImage: {
    type: String,
    default: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'
  },
  itinerary: [dayScheduleSchema],
  hotels: [hotelSchema],
  smartTransport: [transportOptionSchema],
  budgetBreakdown: {
    stay: Number,
    transport: Number,
    food: Number,
    activities: Number,
    miscellaneous: Number,
    estimatedTotalCost: Number
  },
  packingList: [{
    id: String,
    item: String,
    category: String,
    packed: Boolean
  }],
  localFoodSuggestions: [{
    dish: String,
    description: String,
    recommendedSpot: String,
    priceRange: String
  }],
  safetyTips: [String],
  emergencyContacts: [{
    title: String,
    number: String
  }],
  weather: {
    summary: String,
    temperatureRange: String,
    rainProbability: String,
    bestTimeToVisit: String
  },
  journalNotes: [{
    id: String,
    date: String,
    title: String,
    content: String
  }],
  isSaved: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['draft', 'generated', 'completed'],
    default: 'generated'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Trip', tripSchema);
