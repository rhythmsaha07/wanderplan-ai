import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, MapPin, Clock, Ticket, Utensils, Landmark } from 'lucide-react'

function AttractionCard({ place, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Link to={place.mapsUrl} target='_blank'>
        <div className='card-hover shadow-sm border dark:border-gray-700 rounded-2xl p-3 flex gap-4 bg-white dark:bg-gray-800 group'>
          <div className='overflow-hidden rounded-xl flex-shrink-0'>
            <img
              src={place.photo}
              alt={place.name}
              className='w-[120px] h-[120px] object-cover group-hover:scale-110 transition-transform duration-500'
              onError={(e) => { e.target.src = '/placeholder.jpg' }}
            />
          </div>
          <div className='flex flex-col gap-1 justify-center'>
            <span className='text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-600 px-2 py-0.5 rounded-full w-fit'>
              {place.category}
            </span>
            <h2 className='font-bold text-base line-clamp-1 dark:text-white'>{place.name}</h2>
            <h2 className='text-xs text-gray-500 dark:text-gray-400 line-clamp-2 flex items-start gap-1'>
              <MapPin className='h-3 w-3 mt-0.5 flex-shrink-0' /> {place.address}
            </h2>
            <h2 className='text-xs text-orange-600 font-medium flex items-center gap-1'>
              <Star className='h-3 w-3 fill-yellow-400 text-yellow-400' /> {place.rating}
            </h2>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function AttractionSkeleton() {
  return (
    <div className='border dark:border-gray-700 rounded-2xl p-3 flex gap-4'>
      <div className='w-[120px] h-[120px] rounded-xl shimmer flex-shrink-0' />
      <div className='flex flex-col gap-2 flex-1 justify-center'>
        <div className='h-3 shimmer rounded w-1/3' />
        <div className='h-4 shimmer rounded w-3/4' />
        <div className='h-3 shimmer rounded w-full' />
        <div className='h-3 shimmer rounded w-1/4' />
      </div>
    </div>
  )
}

// Day-by-day itinerary item — handles both "place" and "restaurant" types
function ItineraryItem({ item, index }) {
  const isRestaurant = item?.type === 'restaurant'
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Link
        to={'https://www.google.com/maps/search/?api=1&query=' +
          encodeURIComponent(item?.placeName || item?.place || '')}
        target='_blank'
      >
        <div className='card-hover border dark:border-gray-700 rounded-2xl p-4 bg-white dark:bg-gray-800 h-full'>
          <div className='flex justify-between items-start mb-2'>
            <span className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 font-medium
              ${isRestaurant
                ? 'bg-green-100 dark:bg-green-900/30 text-green-600'
                : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600'}`}>
              {isRestaurant ? <Utensils className='h-3 w-3' /> : <Landmark className='h-3 w-3' />}
              {isRestaurant ? 'Restaurant' : 'Attraction'}
            </span>
            <span className='text-xs text-gray-400 flex items-center gap-1'>
              <Clock className='h-3 w-3' /> {item?.timeToVisit || item?.time}
            </span>
          </div>
          <h2 className='font-bold text-sm dark:text-white mb-1'>
            {item?.placeName || item?.place}
          </h2>
          <p className='text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-2'>
            {item?.placeDetails || item?.details}
          </p>
          <div className='flex gap-3 pt-2 border-t dark:border-gray-700'>
            <span className='text-xs flex items-center gap-1 text-gray-500'>
              <Ticket className='h-3 w-3' /> {item?.ticketPricing || item?.ticket_pricing || 'Free'}
            </span>
            <span className='text-xs flex items-center gap-1 text-orange-500'>
              <Star className='h-3 w-3 fill-yellow-400 text-yellow-400' /> {item?.rating}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function PlacesToVisit({ trip, realAttractions, loading }) {
  const destination = trip?.userSelection?.location?.label

  return (
    <div>
      <h2 className='font-bold text-2xl mt-10 mb-1 dark:text-white'>📍 Places to Visit</h2>
      <p className='text-sm text-gray-400 mb-5'>
        Real attractions near {destination} · Powered by Foursquare
      </p>

      {loading ? (
        <div className='grid md:grid-cols-2 gap-3'>
          {[1, 2, 3, 4, 5, 6].map((i) => <AttractionSkeleton key={i} />)}
        </div>
      ) : realAttractions.length > 0 ? (
        <div className='grid md:grid-cols-2 gap-3'>
          {realAttractions.map((place, index) => (
            <AttractionCard key={index} place={place} index={index} />
          ))}
        </div>
      ) : null}

      {/* AI Itinerary — places AND restaurants */}
      {trip?.tripData?.itinerary && trip.tripData.itinerary.length > 0 && (
        <div className='mt-12'>
          <h2 className='font-bold text-2xl mb-1 dark:text-white'>📅 Your Day-by-Day Plan</h2>
          <p className='text-sm text-gray-400 mb-6'>
            {trip.tripData.itinerary.length}-day custom itinerary with places to visit and dining recommendations
          </p>

          {trip.tripData.itinerary.map((dayItem, dayIndex) => (
            <motion.div
              key={dayIndex}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className='mb-8'
            >
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-9 h-9 rounded-full bg-gradient-to-br from-[#f56551] to-[#ff8c69] text-white flex items-center justify-center font-bold text-sm shadow-md shadow-orange-200'>
                  {dayItem?.day || dayIndex + 1}
                </div>
                <h2 className='font-bold text-lg dark:text-white'>Day {dayItem?.day || dayIndex + 1}</h2>
                <div className='flex-1 h-px bg-gray-200 dark:bg-gray-700' />
              </div>
              <div className='grid md:grid-cols-2 gap-3'>
                {dayItem?.plan?.map((item, itemIndex) => (
                  <ItineraryItem key={itemIndex} item={item} index={itemIndex} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PlacesToVisit