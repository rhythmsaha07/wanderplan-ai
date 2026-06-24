import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, MapPin, IndianRupee } from 'lucide-react'

function HotelCard({ hotel, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <Link to={hotel.mapsUrl} target='_blank'>
        <div className='card-hover rounded-2xl overflow-hidden border dark:border-gray-700 shadow-sm bg-white dark:bg-gray-800 group'>
          <div className='relative overflow-hidden'>
            <img
              src={hotel.photo}
              alt={hotel.name}
              className='h-[180px] w-full object-cover group-hover:scale-110 transition-transform duration-500'
              onError={(e) => { e.target.src = '/placeholder.jpg' }}
            />
            <div className='absolute top-2 right-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1 text-xs font-bold'>
              <Star className='h-3 w-3 fill-yellow-400 text-yellow-400' /> {hotel.rating}
            </div>
          </div>
          <div className='p-3 flex flex-col gap-1.5'>
            <h2 className='font-bold text-base line-clamp-1 dark:text-white'>{hotel.name}</h2>
            <h2 className='text-xs text-gray-500 dark:text-gray-400 line-clamp-2 flex items-start gap-1'>
              <MapPin className='h-3 w-3 mt-0.5 flex-shrink-0' /> {hotel.address}
            </h2>
            <div className='flex justify-between items-center mt-1 pt-2 border-t dark:border-gray-700'>
              <span className='text-sm font-bold text-[#f56551] flex items-center'>
                <IndianRupee className='h-3.5 w-3.5' />{hotel.price}
              </span>
              <span className='text-xs bg-orange-50 dark:bg-orange-900/30 text-orange-600 px-2 py-1 rounded-full'>
                View on Maps →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function HotelSkeleton() {
  return (
    <div className='rounded-2xl overflow-hidden border dark:border-gray-700'>
      <div className='h-[180px] shimmer' />
      <div className='p-3 flex flex-col gap-2'>
        <div className='h-4 shimmer rounded w-3/4' />
        <div className='h-3 shimmer rounded w-full' />
        <div className='h-3 shimmer rounded w-1/2' />
      </div>
    </div>
  )
}

function Hotels({ trip, realHotels, loading }) {
  return (
    <div>
      <h2 className='font-bold text-2xl mt-10 mb-1 dark:text-white'>🏨 Hotel Recommendations</h2>
      <p className='text-sm text-gray-400 mb-5'>
        Real hotels near {trip?.userSelection?.location?.label} · Powered by Foursquare
      </p>

      {loading ? (
        <div className='grid grid-cols-2 md:grid-cols-3 gap-5'>
          {[1, 2, 3, 4, 5, 6].map((i) => <HotelSkeleton key={i} />)}
        </div>
      ) : realHotels.length > 0 ? (
        <div className='grid grid-cols-2 md:grid-cols-3 gap-5'>
          {realHotels.map((hotel, index) => (
            <HotelCard key={index} hotel={hotel} index={index} />
          ))}
        </div>
      ) : (
        <div className='grid grid-cols-2 md:grid-cols-3 gap-5'>
          {trip?.tripData?.hotel_options?.map((hotel, index) => (
            <Link
              key={index}
              to={'https://www.google.com/maps/search/?api=1&query=' +
                encodeURIComponent((hotel?.hotelName || hotel?.name || ''))}
              target='_blank'
            >
              <div className='card-hover rounded-2xl overflow-hidden border dark:border-gray-700 p-3 bg-white dark:bg-gray-800'>
                <img src='/placeholder.jpg' className='h-[180px] w-full object-cover rounded-xl' />
                <h2 className='font-bold mt-2 dark:text-white'>{hotel?.hotelName || hotel?.name}</h2>
                <h2 className='text-xs text-gray-500'>📍 {hotel?.hotelAddress || hotel?.address}</h2>
                <h2 className='text-sm'>💰 {hotel?.price}</h2>
                <h2 className='text-sm'>⭐ {hotel?.rating}</h2>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Hotels