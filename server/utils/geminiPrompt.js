const { GoogleGenerativeAI } = require('@google/generative-ai');
const { generateMockTrip } = require('./mockAiGenerator');

/**
 * Generates dynamic travel itinerary using Google Gemini API or fallback generator
 */
async function generateTripItinerary(tripData) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey === 'YOUR_GEMINI_API_KEY') {
    console.log('Gemini API key not configured. Using VibeTravel Dynamic AI Generator.');
    return generateMockTrip(tripData);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const prompt = `You are a world-class luxury & adventure travel architect AI.
Generate a complete, highly structured, production-ready travel itinerary JSON object for the following trip specs:
- Starting City: ${tripData.startingCity}
- Destination: ${tripData.destination}
- Travel Dates: ${tripData.startDate} to ${tripData.endDate}
- Budget: $${tripData.budget} USD
- Travelers: ${tripData.travelers} person(s)
- Trip Style/Type: ${tripData.tripType}
- Interests: ${tripData.interests ? tripData.interests.join(', ') : 'General'}
- Preferred Transport: ${tripData.transportPreference}
- Priority: ${tripData.priority}

Return ONLY a valid JSON object without markdown formatting wrappers:
{
  "itinerary": [
    {
      "day": 1,
      "title": "Day 1 Title",
      "summary": "Day summary",
      "activities": [
        {
          "timeSlot": "Morning",
          "title": "Activity name",
          "description": "Activity detail",
          "location": "Location name",
          "estimatedCost": 25,
          "lat": 15.2993,
          "lng": 74.1240,
          "category": "Sightseeing"
        }
      ]
    }
  ],
  "hotels": [
    {
      "name": "Hotel Name",
      "rating": 4.7,
      "pricePerNight": 120,
      "address": "Address",
      "description": "Description",
      "highlights": ["Free Wifi", "Pool"],
      "image": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      "lat": 15.3000,
      "lng": 74.1200,
      "bookingLink": "https://booking.com"
    }
  ],
  "budgetBreakdown": {
    "stay": 400,
    "transport": 200,
    "food": 180,
    "activities": 100,
    "miscellaneous": 70,
    "estimatedTotalCost": 950
  },
  "packingList": [
    { "id": "p1", "item": "Passport & ID", "category": "Documents", "packed": false }
  ],
  "localFoodSuggestions": [
    { "dish": "Dish Name", "description": "Desc", "recommendedSpot": "Spot", "priceRange": "$10-$15" }
  ],
  "safetyTips": ["Tip 1", "Tip 2"],
  "emergencyContacts": [
    { "title": "Helpline", "number": "+1 800-123-4567" }
  ],
  "weather": {
    "summary": "Sunny with light breeze",
    "temperatureRange": "22C - 28C",
    "rainProbability": "10%",
    "bestTimeToVisit": "Oct - Mar"
  }
}`;

    const result = await model.generateContent(prompt);
    const rawText = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim();
    const parsedData = JSON.parse(rawText);

    // Combine with smart transport and base fields
    const mockFull = generateMockTrip(tripData);
    return {
      ...mockFull,
      ...parsedData,
      startingCity: tripData.startingCity,
      destination: tripData.destination,
      startDate: tripData.startDate,
      endDate: tripData.endDate,
      budget: Number(tripData.budget),
      travelers: Number(tripData.travelers),
      tripType: tripData.tripType,
      interests: tripData.interests
    };
  } catch (err) {
    console.error('Gemini API call failed, falling back to internal AI generator:', err.message);
    return generateMockTrip(tripData);
  }
}

module.exports = { generateTripItinerary };
