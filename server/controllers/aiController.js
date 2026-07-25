const { generateTripItinerary } = require('../utils/geminiPrompt');
const { calculateSmartTransport } = require('../utils/transportCalculator');

// @desc    Direct AI Itinerary Preview route
// @route   POST /api/ai/generate-preview
exports.generateTripPreview = async (req, res, next) => {
  try {
    const { startingCity, destination, startDate, endDate, budget, travelers, tripType, interests, transportPreference, priority } = req.body;

    const result = await generateTripItinerary({
      startingCity: startingCity || 'Jaipur',
      destination: destination || 'Goa',
      startDate: startDate || '2026-08-10',
      endDate: endDate || '2026-08-14',
      budget: budget || 1000,
      travelers: travelers || 2,
      tripType: tripType || 'Solo',
      interests: interests || ['Beaches', 'Food'],
      transportPreference: transportPreference || 'Any',
      priority: priority || 'Balanced'
    });

    res.json(result);
  } catch (error) {
    next(error);
  }
};

// @desc    Get Smart Transport Recommendations directly
// @route   POST /api/ai/smart-transport
exports.getSmartTransport = async (req, res, next) => {
  try {
    const { startingCity, destination, budget, travelers, priority, transportPreference } = req.body;
    const options = calculateSmartTransport(startingCity, destination, budget, travelers, priority, transportPreference);
    res.json(options);
  } catch (error) {
    next(error);
  }
};
