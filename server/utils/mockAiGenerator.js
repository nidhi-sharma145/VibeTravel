const { calculateSmartTransport } = require('./transportCalculator');

/**
 * Known Coordinates Lookup for major destinations worldwide
 */
const CITY_COORDS = {
  'goa': { lat: 15.2993, lng: 74.1240 },
  'jaipur': { lat: 26.9124, lng: 75.7873 },
  'paris': { lat: 48.8566, lng: 2.3522 },
  'tokyo': { lat: 35.6762, lng: 139.6503 },
  'bali': { lat: -8.4095, lng: 115.1889 },
  'new york': { lat: 40.7128, lng: -74.0060 },
  'dubai': { lat: 25.2048, lng: 55.2708 },
  'rome': { lat: 41.9028, lng: 12.4964 },
  'london': { lat: 51.5074, lng: -0.1278 },
  'swiss alps': { lat: 46.5601, lng: 8.5611 },
  'manali': { lat: 32.2432, lng: 77.1892 },
  'bangkok': { lat: 13.7563, lng: 100.5018 },
  'san francisco': { lat: 37.7749, lng: -122.4194 }
};

function getCityCoords(cityStr) {
  const key = (cityStr || '').toLowerCase().trim();
  for (const c in CITY_COORDS) {
    if (key.includes(c)) return CITY_COORDS[c];
  }
  // Default coordinates (Barcelona/Rome region default offset)
  return { lat: 20.5937, lng: 78.9629 };
}

function generateMockTrip(data) {
  const {
    startingCity = 'Jaipur',
    destination = 'Goa',
    startDate = '2026-08-10',
    endDate = '2026-08-13',
    budget = 1000,
    travelers = 2,
    tripType = 'Adventure',
    interests = ['Beaches', 'Food', 'Nightlife'],
    transportPreference = 'Any',
    priority = 'Balanced'
  } = data;

  // Calculate day count
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  const numberOfDays = Math.max(1, Math.min(10, Math.ceil(diffTime / (1000 * 60 * 60 * 24)))) || 3;

  const baseCoords = getCityCoords(destination);

  // Generate Day-wise Itinerary
  const itinerary = [];
  const activityThemes = [
    { morning: 'Sunrise View & Local Artisan Breakfast', afternoon: 'Historical Monument Tour & Cultural Center', evening: 'Scenic Sunset Walk & Beachside Café', night: 'Live Acoustic Music & Signature Seafood Dinner' },
    { morning: 'Guided Nature Trek & Waterfall Trail', afternoon: 'Artisan Spice Farm Tour & Buffet Lunch', evening: 'Handicrafts Market & Souvenir Shopping', night: 'Rooftop Lounge Cocktail Night' },
    { morning: 'Coastal Water Sports & Jet Skiing', afternoon: 'Local Heritage Fort & Panoramic Viewpoint', evening: 'Sunset Cruise with Cultural Performance', night: 'Night Market Exploration & Street Food Tasting' },
    { morning: 'Yoga Session & Botanical Gardens', afternoon: 'Museum & Architectural Heritage Walk', evening: 'Panoramic Sky Deck Sunset Experience', night: 'Gourmet Culinary Dining Experience' }
  ];

  for (let i = 1; i <= numberOfDays; i++) {
    const theme = activityThemes[(i - 1) % activityThemes.length];
    const offsetLat = (Math.random() - 0.5) * 0.08;
    const offsetLng = (Math.random() - 0.5) * 0.08;

    itinerary.push({
      day: i,
      title: `Day ${i}: Exploring ${destination}'s Iconic Vibe`,
      summary: `Immerse in local sights, vibrant culture, culinary delights, and curated activities around ${destination}.`,
      activities: [
        {
          timeSlot: 'Morning',
          title: `${theme.morning}`,
          description: `Kick off Day ${i} enjoying fresh local flavors and taking in scenic surroundings of ${destination}.`,
          location: `${destination} City Center`,
          estimatedCost: Math.round(budget * 0.03),
          lat: baseCoords.lat + offsetLat,
          lng: baseCoords.lng + offsetLng,
          category: 'Cultural'
        },
        {
          timeSlot: 'Afternoon',
          title: `${theme.afternoon}`,
          description: `Discover key historical landmarks, interact with local artisans, and sample authentic traditional lunch.`,
          location: `Old Town ${destination}`,
          estimatedCost: Math.round(budget * 0.05),
          lat: baseCoords.lat + offsetLat + 0.01,
          lng: baseCoords.lng + offsetLng - 0.01,
          category: 'Sightseeing'
        },
        {
          timeSlot: 'Evening',
          title: `${theme.evening}`,
          description: `Unwind with stunning golden hour views and vibrant evening atmosphere.`,
          location: `${destination} Promenade`,
          estimatedCost: Math.round(budget * 0.04),
          lat: baseCoords.lat + offsetLat - 0.01,
          lng: baseCoords.lng + offsetLng + 0.01,
          category: 'Relaxation'
        },
        {
          timeSlot: 'Night',
          title: `${theme.night}`,
          description: `Cap off your evening with fine local cuisine and immersive night energy.`,
          location: `${destination} Bay Club & Dining`,
          estimatedCost: Math.round(budget * 0.06),
          lat: baseCoords.lat + offsetLat + 0.005,
          lng: baseCoords.lng + offsetLng + 0.005,
          category: 'Dining'
        }
      ]
    });
  }

  // Generate Hotels
  const hotels = [
    {
      name: `Vibe Grand Resort & Spa ${destination}`,
      rating: 4.8,
      pricePerNight: Math.round(budget * 0.18),
      address: `101 Ocean Drive, ${destination}`,
      description: `Luxury beachfront stay featuring infinity pools, holistic wellness spa, and fine dining.`,
      highlights: ['Free Breakfast', 'Infinity Pool', 'Beach Access', 'High-Speed Wi-Fi', 'Spa'],
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      lat: baseCoords.lat + 0.015,
      lng: baseCoords.lng - 0.015,
      bookingLink: 'https://booking.com'
    },
    {
      name: `The Heritage Boutique Villa`,
      rating: 4.6,
      pricePerNight: Math.round(budget * 0.12),
      address: `45 Colonial Lane, ${destination}`,
      description: `Charming vintage boutique stay nestled in lush tropical surroundings with curated interior art.`,
      highlights: ['Garden Terrace', 'Organic Cafe', 'Bike Rentals', 'Pet Friendly'],
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
      lat: baseCoords.lat - 0.012,
      lng: baseCoords.lng + 0.018,
      bookingLink: 'https://booking.com'
    },
    {
      name: `Aura Sunset Suites`,
      rating: 4.5,
      pricePerNight: Math.round(budget * 0.09),
      address: `88 Horizon Ridge, ${destination}`,
      description: `Modern high-tech suites offering panoramic cliffside sunset views and sky bar access.`,
      highlights: ['Rooftop Bar', 'Airport Shuttle', '24/7 Room Service', 'Balcony Views'],
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
      lat: baseCoords.lat + 0.02,
      lng: baseCoords.lng + 0.02,
      bookingLink: 'https://booking.com'
    }
  ];

  // Smart Transport Options
  const smartTransport = calculateSmartTransport(
    startingCity,
    destination,
    budget,
    travelers,
    priority,
    transportPreference
  );

  // Budget Breakdown
  const totalCost = Math.round(budget * 0.88);
  const stayCost = Math.round(totalCost * 0.40);
  const transportCost = Math.round(totalCost * 0.25);
  const foodCost = Math.round(totalCost * 0.20);
  const activitiesCost = Math.round(totalCost * 0.10);
  const miscCost = totalCost - (stayCost + transportCost + foodCost + activitiesCost);

  const budgetBreakdown = {
    stay: stayCost,
    transport: transportCost,
    food: foodCost,
    activities: activitiesCost,
    miscellaneous: miscCost,
    estimatedTotalCost: totalCost
  };

  // Packing Checklist
  const packingList = [
    { id: 'p1', item: 'Valid Photo Identification / Passport & Driver License', category: 'Documents', packed: false },
    { id: 'p2', item: 'Universal Power Adapter & Power Bank (10,000mAh)', category: 'Electronics', packed: true },
    { id: 'p3', item: 'Breathable Cotton Clothing & UV Sun Hat', category: 'Clothing', packed: false },
    { id: 'p4', item: 'SPF 50+ Sunscreen & Rehydrating Lotion', category: 'Toiletries', packed: false },
    { id: 'p5', item: 'Comfortable Walking Sneakers & Flip Flops', category: 'Footwear', packed: false },
    { id: 'p6', item: 'Personal First Aid Kit & Prescription Medicines', category: 'Medical', packed: false },
    { id: 'p7', item: 'Polarized Sunglasses & Waterproof Phone Pouch', category: 'Accessories', packed: true }
  ];

  // Local Food Suggestions
  const localFoodSuggestions = [
    {
      dish: `Signature ${destination} Seafood Curry / Regional Specialty`,
      description: `Infused with coconut milk, aromatic roasted spices, and fresh herbs.`,
      recommendedSpot: `Fisherman's Wharf & Local Bistro`,
      priceRange: `$12 - $25 per plate`
    },
    {
      dish: `Artisan Street Bites & Savory Snacks`,
      description: `Crispy handmade snacks served with tangy mint tamarind chutneys.`,
      recommendedSpot: `Night Bazaar Food Alley`,
      priceRange: `$3 - $8`
    },
    {
      dish: `Tropical Fruit Infused Mocktails & Desserts`,
      description: `Freshly churned tropical ice cream topped with caramelized nuts.`,
      recommendedSpot: `Sunset Lounge & Bakery`,
      priceRange: `$5 - $10`
    }
  ];

  // Safety Tips & Emergency Contacts
  const safetyTips = [
    `Keep physical copies of your essential IDs separate from your digital phone wallet.`,
    `Use verified ride-hailing apps or standard metered cabs when traveling late at night.`,
    `Stay hydrated during outdoor excursions and carry reusable filtered water bottles.`,
    `Respect local cultural customs and dress appropriately near heritage religious sites.`
  ];

  const emergencyContacts = [
    { title: 'Local Tourist Helpline', number: '+1 800-555-0199' },
    { title: 'Police / Emergency Services', number: '112 / 911' },
    { title: '24/7 Medical Clinic Support', number: '+1 800-444-9988' }
  ];

  // Weather forecast
  const weather = {
    summary: `Pleasant & Sunny with soft coastal breeze`,
    temperatureRange: `24°C - 31°C (75°F - 88°F)`,
    rainProbability: `15% chance of light passing showers`,
    bestTimeToVisit: `October through March`
  };

  const coverImages = [
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80'
  ];
  const coverImage = coverImages[Math.abs(destination.length) % coverImages.length];

  return {
    startingCity,
    destination,
    startDate,
    endDate,
    numberOfDays,
    budget: Number(budget),
    travelers: Number(travelers),
    tripType,
    interests,
    transportPreference,
    priority,
    coverImage,
    itinerary,
    hotels,
    smartTransport,
    budgetBreakdown,
    packingList,
    localFoodSuggestions,
    safetyTips,
    emergencyContacts,
    weather,
    journalNotes: [
      {
        id: 'j1',
        date: startDate,
        title: `Arrival in ${destination}`,
        content: `Landed safely in ${destination}! The atmosphere is vibrant and warm. Looking forward to exploring tomorrow.`
      }
    ],
    status: 'generated'
  };
}

module.exports = { generateMockTrip };
