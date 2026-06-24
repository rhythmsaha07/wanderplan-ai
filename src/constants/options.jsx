export const SelectTravelesList = [
  {
    id: 1,
    title: 'Just Me',
    desc: 'A solo traveler exploring the world',
    icon: '✈️',
    people: '1 person'
  },
  {
    id: 2,
    title: 'A Couple',
    desc: 'Two travelers on an adventure',
    icon: '🥂',
    people: '2 people'
  },
  {
    id: 3,
    title: 'Family',
    desc: 'A fun trip with the family',
    icon: '🏡',
    people: '3 to 5 People'
  },
  {
    id: 4,
    title: 'Friends',
    desc: 'A fun bunch of friends',
    icon: '⛵',
    people: '5 to 10 people'
  },
]

export const SelectBudgetOptions = [
  {
    id: 1,
    title: 'Cheap',
    desc: 'Stay conscious of costs',
    icon: '💵',
  },
  {
    id: 2,
    title: 'Moderate',
    desc: 'Keep cost on the average side',
    icon: '💰',
  },
  {
    id: 3,
    title: 'Luxury',
    desc: 'Dont worry about cost',
    icon: '💎',
  },
]

export const AI_PROMPT = 'Generate a detailed travel plan for Location: {location}, for EXACTLY {totalDays} Days, for {traveler}, with a {budget} budget. The itinerary array MUST contain EXACTLY {totalDays} day objects — do not skip or merge days. Give me a Hotels options list with 3 hotels, each having: hotelName, hotelAddress, price, rating, description, geoCoordinates. Also give itinerary with EXACTLY {totalDays} entries, each day having: day (number), plan (array of 4 items — mix of places to visit AND restaurants for meals), each plan item having: placeName, placeDetails, ticketPricing, rating, timeToVisit, geoCoordinates, type (either "place" or "restaurant"). Respond ONLY in valid JSON format with keys: hotel_options and itinerary. The itinerary array length must equal {totalDays}.'