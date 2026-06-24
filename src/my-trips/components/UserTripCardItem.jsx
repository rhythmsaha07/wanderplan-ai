import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteDoc, doc } from 'firebase/firestore'
import { db } from '@/service/firebaseConfig'
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner'

// Fallback pool — only used for OLD trips that were saved before this fix
const TRAVEL_PHOTOS = [
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800',
  'https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800',
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
  'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800',
  'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
  'https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=800',
  'https://images.unsplash.com/photo-1504150558240-0b4fd8946624?w=800',
]

const getFallbackPhoto = (name = '') => {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return TRAVEL_PHOTOS[Math.abs(hash) % TRAVEL_PHOTOS.length]
}

function UserTripCardItem({ trip, onDelete }) {
  const [deleting, setDeleting] = useState(false)

  // Use the saved destination photo if available, otherwise fallback
  const photoUrl =
    trip?.destinationPhoto ||
    getFallbackPhoto(trip?.userSelection?.location?.label || 'travel')

  const handleDelete = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!window.confirm('Delete this trip? This cannot be undone.')) return
    try {
      setDeleting(true)
      await deleteDoc(doc(db, 'AITrips', trip.id))
      toast('Trip deleted successfully')
      if (onDelete) onDelete(trip.id)
    } catch (err) {
      console.error(err)
      toast('Failed to delete trip')
      setDeleting(false)
    }
  }

  return (
    <Link to={`/view-trip/${trip?.id}`}>
      <div className='hover:scale-105 transition-all cursor-pointer relative group rounded-2xl overflow-hidden border dark:border-gray-700 shadow-sm bg-white dark:bg-gray-800'>

        <button
          onClick={handleDelete}
          disabled={deleting}
          className='absolute top-2 right-2 z-10 bg-red-500 text-white rounded-full p-2
                     opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600
                     hover:scale-110 disabled:opacity-50 shadow-lg'
          title='Delete trip'
        >
          <Trash2 className='h-4 w-4' />
        </button>

        <img
          src={photoUrl}
          alt={trip?.userSelection?.location?.label}
          className='object-cover h-[200px] w-full group-hover:scale-105 transition-transform duration-500'
          onError={(e) => { e.target.src = '/placeholder.jpg' }}
        />

        <div className='p-3'>
          <h2 className='font-bold text-base dark:text-white line-clamp-1'>
            {trip?.userSelection?.location?.label}
          </h2>
          <h2 className='text-sm text-gray-500 dark:text-gray-400 mt-0.5'>
            📅 {trip?.userSelection?.noOfDays} Days &nbsp;·&nbsp;
            💰 {trip?.userSelection?.budget} Budget
          </h2>
        </div>

      </div>
    </Link>
  )
}

export default UserTripCardItem