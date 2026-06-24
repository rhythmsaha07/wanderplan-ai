import React from 'react'
import { MapPin } from 'lucide-react'

function Footer() {
  return (
    <div className='my-12 border-t dark:border-gray-700 pt-6 flex flex-col items-center gap-2'>
      <div className='flex items-center gap-2'>
        <div className='w-7 h-7 rounded-lg bg-gradient-to-br from-[#f56551] to-[#ff8c69] flex items-center justify-center'>
          <MapPin className='h-3.5 w-3.5 text-white' />
        </div>
        <span className='font-bold text-[#f56551]'>WanderPlan</span>
        <span className='font-bold dark:text-white'>AI</span>
      </div>
      <p className='text-center text-gray-400 text-sm'>
        Built with ❤️ by <b className='dark:text-gray-300'>Rhythm</b>
      </p>
    </div>
  )
}

export default Footer