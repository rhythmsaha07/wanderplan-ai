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

export const AI_PROMPT = 'Generate a travel plan for {location}, {totalDays} days, {traveler}, {budget} budget. Return JSON with: hotel_options array of 3 hotels each with hotelName, hotelAddress, price, rating, description, geoCoordinates. And itinerary array of exactly {totalDays} day objects each with day number and plan array of exactly 4 items — 2 places and 2 restaurants. Each plan item must have placeName, placeDetails, ticketPricing, rating, timeToVisit as specific clock time like 9AM-1PM, geoCoordinates, type as place or restaurant. Ensure all {totalDays} days are included. JSON only.'