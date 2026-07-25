/**
 * Smart Transport Recommender Utility
 * Calculates realistic transport options between startingCity and destination
 * and selects the optimal "AI Recommended" option based on user priorities.
 */

function calculateSmartTransport(startingCity, destination, budget, travelers, priority = 'Balanced', preferredType = 'Any') {
  // Normalize strings
  const from = (startingCity || 'Jaipur').trim();
  const to = (destination || 'Goa').trim();

  // Pseudo distance estimator based on hash/length for realistic simulation
  const distHash = Math.abs(
    (from.toLowerCase().split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) * 17) +
    (to.toLowerCase().split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) * 31)
  ) % 1200 + 400; // 400km - 1600km range

  // Base costs per traveler
  const flightBaseCost = Math.round(distHash * 6.5 + 40);
  const flightTimeHours = Math.round((distHash / 500) * 10) / 10 + 1.2;

  const trainBaseCost = Math.round(distHash * 2.2 + 15);
  const trainTimeHours = Math.round(distHash / 65);

  const busBaseCost = Math.round(distHash * 1.6 + 10);
  const busTimeHours = Math.round(distHash / 45);

  // Car fuel and tolls for total group
  const carFuelCost = Math.round(distHash * 4.5);
  const carTolls = Math.round(distHash * 1.1);
  const carTotalCost = carFuelCost + carTolls;
  const carTimeHours = Math.round(distHash / 55);

  const options = [
    {
      type: 'Flight',
      estimatedCost: flightBaseCost * travelers,
      estimatedTime: `${flightTimeHours} hrs direct/1-stop`,
      durationHours: flightTimeHours,
      pros: ['Ultra fast travel time', 'Maximum comfort & complimentary snacks', 'Panoramic aerial views'],
      cons: ['Higher ticket cost', 'Airport security wait times', 'Luggage weight restrictions'],
      fuelCost: 0,
      tolls: 0,
      drivingTime: 'N/A',
      isRecommended: false,
      recommendationReason: ''
    },
    {
      type: 'Train',
      estimatedCost: trainBaseCost * travelers,
      estimatedTime: `${trainTimeHours} hrs scenic rail`,
      durationHours: trainTimeHours,
      pros: ['Scenic countryside landscapes', 'Comfortable sleeper berths', 'Generous baggage allowance'],
      cons: ['Longer travel duration', 'Potential timetable delays', 'Requires booking in advance'],
      fuelCost: 0,
      tolls: 0,
      drivingTime: 'N/A',
      isRecommended: false,
      recommendationReason: ''
    },
    {
      type: 'Bus',
      estimatedCost: busBaseCost * travelers,
      estimatedTime: `${busTimeHours} hrs luxury sleeper bus`,
      durationHours: busTimeHours,
      pros: ['Most economical option', 'Overnight sleeper saves 1 night hotel', 'Frequent departures'],
      cons: ['Vulnerable to highway traffic', 'Less legroom on long routes', 'Frequent rest stops'],
      fuelCost: 0,
      tolls: 0,
      drivingTime: 'N/A',
      isRecommended: false,
      recommendationReason: ''
    },
    {
      type: 'Car',
      estimatedCost: carTotalCost,
      estimatedTime: `${carTimeHours} hrs self-drive road trip`,
      durationHours: carTimeHours,
      pros: ['100% schedule flexibility', 'Great for group bonding', 'Explore hidden gems en-route'],
      cons: ['Driver fatigue on long runs', 'Fuel & toll expenses', 'City parking navigation'],
      fuelCost: carFuelCost,
      tolls: carTolls,
      drivingTime: `${carTimeHours} hours`,
      isRecommended: false,
      recommendationReason: ''
    }
  ];

  // Logic to determine AI Recommended choice
  let recommendedIdx = 0; // Default Flight

  if (preferredType !== 'Any') {
    const prefIdx = options.findIndex(o => o.type.toLowerCase() === preferredType.toLowerCase());
    if (prefIdx !== -1) recommendedIdx = prefIdx;
  } else {
    if (priority === 'Cheapest') {
      // Find cheapest total option
      let minCost = Infinity;
      options.forEach((opt, idx) => {
        if (opt.estimatedCost < minCost) {
          minCost = opt.estimatedCost;
          recommendedIdx = idx;
        }
      });
    } else if (priority === 'Fastest') {
      recommendedIdx = 0; // Flight
    } else if (priority === 'Comfort') {
      recommendedIdx = travelers > 2 ? 3 : 0; // Car or Flight
    } else {
      // Balanced priority
      if (budget < 400) {
        recommendedIdx = 1; // Train
      } else if (travelers >= 3 && carTotalCost < flightBaseCost * travelers) {
        recommendedIdx = 3; // Car
      } else {
        recommendedIdx = 0; // Flight
      }
    }
  }

  const rec = options[recommendedIdx];
  rec.isRecommended = true;
  rec.recommendationReason = getReasonText(rec.type, priority, travelers, from, to);

  return options;
}

function getReasonText(type, priority, travelers, from, to) {
  switch (type) {
    case 'Flight':
      return `Recommended by Vibe AI: Fastest & most comfortable way to connect from ${from} to ${to}, saving key travel hours for your trip itinerary.`;
    case 'Train':
      return `Recommended by Vibe AI: Optimal budget-to-comfort balance with scenic vistas along the route. Perfect for relaxed travel.`;
    case 'Bus':
      return `Recommended by Vibe AI: Most cost-effective option for your budget parameters. Overnight bus saves hotel cost!`;
    case 'Car':
      return `Recommended by Vibe AI: Ideal choice for a group of ${travelers} travelers. Sharing fuel & toll costs yields high comfort and maximum detour flexibility.`;
    default:
      return `Recommended by Vibe AI based on your travel preferences.`;
  }
}

module.exports = { calculateSmartTransport };
