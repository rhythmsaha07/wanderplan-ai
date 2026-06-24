import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { getPhotoForPlace } from '@/service/GlobalApi'
import { Share2, Check, Calendar, Wallet, Users } from 'lucide-react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'

function InfoSection({ trip }) {
  const [photoUrl, setPhotoUrl] = useState('/placeholder.jpg')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const location = trip?.userSelection?.location?.label
    if (!location) return
    getPhotoForPlace(location).then(url => {
      if (url) setPhotoUrl(url)
    })
  }, [trip])

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    toast('Trip link copied to clipboard!')
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className='relative overflow-hidden rounded-2xl group'>
        <img
          src={photoUrl}
          alt={trip?.userSelection?.location?.label}
          className='h-[340px] w-full object-cover group-hover:scale-105 transition-transform duration-700'
          onError={(e) => { e.target.src = '/placeholder.jpg' }}
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent' />
        <div className='absolute bottom-4 left-5 text-white'>
          <h2 className='font-bold text-3xl drop-shadow-lg'>
            {trip?.userSelection?.location?.label}
          </h2>
        </div>
        {/* Share button */}
        <Button
          variant='outline'
          onClick={handleShare}
          className='absolute top-4 right-4 flex gap-2 items-center
                     bg-white/90 dark:bg-gray-800/90
                     hover:bg-white dark:hover:bg-gray-700
                     text-gray-800 dark:text-gray-100
                     border-none shadow-lg backdrop-blur-sm'
        >
          {copied
            ? <><Check className='h-4 w-4 text-green-500' /> Copied!</>
            : <><Share2 className='h-4 w-4' /> Share</>
          }
        </Button>
      </div>

      <div className='my-5 flex gap-3 flex-wrap'>
        {[
          { icon: Calendar, label: `${trip?.userSelection?.noOfDays} Day${trip?.userSelection?.noOfDays > 1 ? 's' : ''}`, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/30' },
          { icon: Wallet, label: `${trip?.userSelection?.budget} Budget`, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/30' },
          { icon: Users, label: trip?.userSelection?.traveler, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/30' },
        ].map((item, i) => (
          <div key={i} className={`flex items-center gap-2 px-4 py-2 ${item.bg} rounded-full text-sm font-medium dark:text-gray-200`}>
            <item.icon className={`h-4 w-4 ${item.color}`} />
            {item.label}
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default InfoSection