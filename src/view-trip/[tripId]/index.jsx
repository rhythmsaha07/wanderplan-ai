import { db } from '@/service/firebaseConfig'
import { doc, getDoc } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import InfoSection from '../components/InfoSection'
import Hotels from '../components/Hotels'
import PlacesToVisit from '../components/PlacesToVisit'
import Footer from '../components/Footer'
import { getRealHotels, getRealAttractions } from '@/service/PlacesService'

function Viewtrip() {
  const { tripId } = useParams()
  const [trip, setTrip] = useState(null)
  const [realHotels, setRealHotels] = useState([])
  const [realAttractions, setRealAttractions] = useState([])
  const [hotelsLoading, setHotelsLoading] = useState(true)
  const [attractionsLoading, setAttractionsLoading] = useState(true)

  useEffect(() => {
    if (tripId) getTripData()
  }, [tripId])

  const getTripData = async () => {
    const docRef = doc(db, 'AITrips', tripId)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      const tripData = docSnap.data()
      setTrip(tripData)
      fetchRealData(tripData)
    }
  }

  const fetchRealData = async (tripData) => {
    const destination = tripData?.userSelection?.location?.label
    if (!destination) return

    // Fetch real hotels and attractions in parallel
    setHotelsLoading(true)
    setAttractionsLoading(true)

    const [hotels, attractions] = await Promise.all([
      getRealHotels(destination),
      getRealAttractions(destination),
    ])

    setRealHotels(hotels)
    setHotelsLoading(false)

    setRealAttractions(attractions)
    setAttractionsLoading(false)
  }

  if (!trip) {
    return (
      <div className='flex items-center justify-center min-h-[60vh]'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-[#f56551] mx-auto mb-4' />
          <p className='text-gray-500'>Loading your trip...</p>
        </div>
      </div>
    )
  }

  return (
    <div className='p-10 md:px-20 lg:px-44 xl:px-56'>
      <InfoSection trip={trip} />
      <Hotels
        trip={trip}
        realHotels={realHotels}
        loading={hotelsLoading}
      />
      <PlacesToVisit
        trip={trip}
        realAttractions={realAttractions}
        loading={attractionsLoading}
      />
      <Footer />
    </div>
  )
}

export default Viewtrip