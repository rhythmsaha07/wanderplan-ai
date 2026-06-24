import React from 'react'
import { Button } from '../ui/button'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Hotel, CalendarDays, MapPin as MapPinIcon } from 'lucide-react'

function Hero() {
  return (
    <div className='flex flex-col items-center mx-auto gap-9 px-5 gradient-bg'>

      {/* Hero Text Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className='flex flex-col items-center gap-6 mt-20 max-w-4xl text-center'
      >
       <motion.span
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className='inline-flex items-center gap-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 font-semibold text-sm px-4 py-1.5 rounded-full pulse-soft'
      >
  <Sparkles className='h-4 w-4' /> Powered by Groq AI
</motion.span>

        <h1 className='font-extrabold text-5xl md:text-6xl leading-tight text-gray-900 dark:text-white'>
          Plan Your Perfect Trip
          <span className='block gradient-text mt-2'>in Seconds, Not Hours</span>
        </h1>

        <p className='text-xl text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed'>
          Tell us your destination, budget, and travel style.
          Our AI builds your complete hotel list and day-by-day
          itinerary — instantly and for free.
        </p>

        <div className='flex gap-4 flex-wrap justify-center mt-2'>
          <Link to={'/create-trip'}>
            <Button className='px-8 py-6 text-lg rounded-full bg-[#f56551] hover:bg-[#e04830] text-white font-bold shadow-lg hover:shadow-2xl hover:shadow-orange-200 hover:scale-105 transition-all'>
              📖 Plan My Trip — Free
            </Button>
          </Link>
          <Link to={'/my-trips'}>
            <Button variant='outline' className='px-8 py-6 text-lg rounded-full border-2 font-bold hover:bg-gray-50 hover:scale-105 transition-all dark:border-gray-600 dark:text-white'>
              View My Trips
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Feature Cards */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-4'>
        {[
          { icon: Sparkles, title: 'AI-Generated Plans', desc: 'AI creates a personalized itinerary based on your preferences', bg: 'bg-orange-50 dark:bg-orange-950/30', iconBg: 'bg-orange-100 dark:bg-orange-900/50', color: 'text-orange-500' },
          { icon: Hotel, title: 'Real Hotel Recommendations', desc: 'Get real hotel options with ratings, prices, and locations', bg: 'bg-blue-50 dark:bg-blue-950/30', iconBg: 'bg-blue-100 dark:bg-blue-900/50', color: 'text-blue-500' },
          { icon: CalendarDays, title: 'Day-by-Day Itinerary', desc: 'Complete schedule with places, restaurants, timings and prices', bg: 'bg-green-50 dark:bg-green-950/30', iconBg: 'bg-green-100 dark:bg-green-900/50', color: 'text-green-500' },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className={`${item.bg} rounded-2xl p-6 text-center card-hover`}
          >
            <div className={`w-12 h-12 rounded-xl ${item.iconBg} flex items-center justify-center mx-auto mb-3`}>
              <item.icon className={`h-6 w-6 ${item.color}`} />
            </div>
            <h3 className='font-bold text-lg text-gray-800 dark:text-gray-100 mb-2'>{item.title}</h3>
            <p className='text-gray-500 dark:text-gray-400 text-sm'>{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* How It Works */}
      <div className='w-full max-w-5xl mt-6 mb-16'>
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className='text-center font-bold text-3xl text-gray-800 dark:text-white mb-10'
        >
          How It Works
        </motion.h2>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
          {[
            { step: '1', icon: <MapPinIcon className='h-6 w-6' />, title: 'Pick Destination', desc: 'Search any city in the world' },
            { step: '2', icon: '📆', title: 'Set Duration', desc: 'Choose how many days' },
            { step: '3', icon: '💰', title: 'Select Budget', desc: 'Cheap, Moderate, or Luxury' },
            { step: '4', icon: '✨', title: 'Get Your Plan', desc: 'AI generates everything instantly' },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className='flex flex-col items-center text-center p-4'
            >
              <div className='w-12 h-12 bg-gradient-to-br from-[#f56551] to-[#ff8c69] text-white rounded-full flex items-center justify-center font-bold text-lg mb-3 shadow-lg shadow-orange-200'>
                {item.step}
              </div>
              <div className='text-2xl mb-2'>{item.icon}</div>
              <h4 className='font-bold text-gray-800 dark:text-gray-100 mb-1'>{item.title}</h4>
              <p className='text-gray-500 dark:text-gray-400 text-sm'>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Hero