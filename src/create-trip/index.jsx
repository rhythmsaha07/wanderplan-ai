import React, { useState } from 'react'
import AsyncSelect from 'react-select/async'
import { Input } from '@/components/ui/input'
import { AI_PROMPT, SelectBudgetOptions, SelectTravelesList } from '@/constants/options'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { chatSession } from '@/service/AIModel'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog"
import { FcGoogle } from "react-icons/fc"
import { useGoogleLogin } from '@react-oauth/google'
import axios from 'axios'
import { doc, setDoc } from 'firebase/firestore'
import { db } from '@/service/firebaseConfig'
import { useNavigate } from 'react-router-dom'

function CreateTrip() {
  const [place, setPlace] = useState(null)
  const [formData, setFormData] = useState({})
  const [openDialog, setOpenDialog] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleInputChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // ── Free location search using OpenStreetMap Nominatim ──────────────────────
  const loadLocationOptions = async (inputValue) => {
    if (!inputValue || inputValue.length < 2) return []

    try {
      const response = await axios.get(
        'https://nominatim.openstreetmap.org/search',
        {
          params: {
            q: inputValue,
            format: 'json',
            addressdetails: 1,
            limit: 7,
          },
          headers: {
            // Nominatim requires a User-Agent header
            'Accept-Language': 'en',
          },
        }
      )

      return response.data.map((item) => ({
        label: item.display_name,
        value: {
          lat: item.lat,
          lon: item.lon,
          display_name: item.display_name,
        },
      }))
    } catch (error) {
      console.error('Location search failed:', error)
      return []
    }
  }

  // Custom styles to match your app's design
  const selectStyles = {
    control: (provided, state) => ({
      ...provided,
      padding: '6px',
      borderRadius: '8px',
      border: state.isFocused ? '2px solid #f56551' : '1px solid #e2e8f0',
      boxShadow: 'none',
      '&:hover': { border: '1px solid #f56551' },
      backgroundColor: 'white',
    }),
    menu: (provided) => ({
      ...provided,
      borderRadius: '8px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
      zIndex: 9999,
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected
        ? '#f56551'
        : state.isFocused
        ? '#fff5f4'
        : 'white',
      color: state.isSelected ? 'white' : '#374151',
      padding: '10px 14px',
      cursor: 'pointer',
      fontSize: '14px',
    }),
    placeholder: (provided) => ({
      ...provided,
      color: '#9ca3af',
      fontSize: '14px',
    }),
    singleValue: (provided) => ({
      ...provided,
      color: '#111827',
      fontSize: '14px',
    }),
  }

  const login = useGoogleLogin({
    onSuccess: (res) => GetUserProfile(res),
    onError: (error) => console.error(error),
  })

  const GetUserProfile = (tokenInfo) => {
    axios
      .get(
        `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo.access_token}`,
        {
          headers: {
            Authorization: `Bearer ${tokenInfo.access_token}`,
            Accept: 'application/json',
          },
        }
      )
      .then((resp) => {
        localStorage.setItem('user', JSON.stringify(resp.data))
        setOpenDialog(false)
        OnGenerateTrip()
      })
  }

  const OnGenerateTrip = async () => {
    const user = JSON.parse(localStorage.getItem('user'))
    if (!user) {
      setOpenDialog(true)
      return
    }

    if (!formData?.location || !formData?.noOfDays || !formData?.budget || !formData?.traveler) {
      toast('Please fill all the details!')
      return
    }
    if (parseInt(formData?.noOfDays) > 10) {
      toast('Maximum trip duration is 10 days')
      return
    }
    if (parseInt(formData?.noOfDays) < 1) {
      toast('Please enter at least 1 day')
      return
    }

    setLoading(true)
    toast('Generating your trip plan... ✈️')

    const FINAL_PROMPT = AI_PROMPT
  .replaceAll('{location}', formData?.location?.label)
  .replaceAll('{totalDays}', formData?.noOfDays)
  .replaceAll('{traveler}', formData?.traveler)
  .replaceAll('{budget}', formData?.budget)

    try {
      const result = await chatSession.sendMessage(FINAL_PROMPT)
      const rawText = result?.response?.text()
      const cleaned = rawText.replace(/```json|```/g, '').trim()
      const tripData = JSON.parse(cleaned)
      await SaveAiTrip(tripData)
    } catch (err) {
      console.error('FULL ERROR:', err)
      console.error('ERROR MESSAGE:', err.message)
      console.error('ERROR STACK:', err.stack)
      
      if (err.message?.includes('JSON')) {
        toast('AI returned invalid format. Trying again may help.')
      } else if (err.message?.includes('API_KEY') || err.message?.includes('API key')) {
        toast('Gemini API key issue — check your .env file')
      } else if (err.message?.includes('quota') || err.message?.includes('429')) {
        toast('API quota exceeded. Wait a minute and try again.')
      } else {
        toast(`Error: ${err.message}`)
      }
      setLoading(false)
    }
  }

 const SaveAiTrip = async (TripData) => {
    const user = JSON.parse(localStorage.getItem('user'))
    const docId = Date.now().toString()

    // Fetch the destination photo at save time so all cards show the same image
    let destinationPhoto = ''
    try {
      const cityOnly = formData?.location?.label?.split(',')[0].trim()
      const { getPhotoForPlace } = await import('@/service/GlobalApi')
      const url = await getPhotoForPlace(cityOnly, `${formData?.location?.label} travel destination`)
      if (url) destinationPhoto = url
    } catch (e) {
      // photo stays empty string, cards will use fallback
    }

    await setDoc(doc(db, 'AITrips', docId), {
      userSelection: formData,
      tripData: TripData,
      userEmail: user?.email,
      id: docId,
      destinationPhoto,
    })

    setLoading(false)
    navigate('/view-trip/' + docId)
  }

  return (
    <div className='sm:px-10 md:px-32 lg:px-56 xl:px-72 px-5 mt-10'>
      <h2 className='font-bold text-3xl'>Tell us your travel preferences 🏕️ 🌴</h2>
      <p className='mt-3 text-gray-500 text-xl'>
        Just provide some basic information, and our trip planner will generate a
        customized itinerary based on your preferences.
      </p>

      <div className='mt-20 flex flex-col gap-10'>

        {/* ── Destination ─────────────────────────────────────────────────── */}
        <div>
          <h2 className='text-xl my-3 font-medium'>What is your destination of choice?</h2>
          <AsyncSelect
            cacheOptions
            defaultOptions={false}
            loadOptions={loadLocationOptions}
            onChange={(v) => {
              setPlace(v)
              handleInputChange('location', v)
            }}
            value={place}
            placeholder='🔍  Search for a city, country, or place...'
            styles={selectStyles}
            noOptionsMessage={({ inputValue }) =>
              inputValue.length < 2
                ? 'Type at least 2 characters...'
                : 'No places found'
            }
            loadingMessage={() => 'Searching...'}
          />
          <p className='text-xs text-gray-400 mt-1'>
            Powered by OpenStreetMap · Free · No billing required
          </p>
        </div>

        {/* ── Days ────────────────────────────────────────────────────────── */}
        <div>
          <h2 className='text-xl my-3 font-medium'>How many days are you planning your trip?</h2>
          <Input
            placeholder='Ex. 4'
            type='number'
            min={1}
            max={10}
            onChange={(e) => handleInputChange('noOfDays', parseInt(e.target.value))}
            onWheel={(e) => e.target.blur()}
          />
        </div>

        {/* ── Budget ──────────────────────────────────────────────────────── */}
        <div>
          <h2 className='text-xl my-3 font-medium'>What is Your Budget?</h2>
          <div className='grid grid-cols-3 gap-5 mt-5'>
            {SelectBudgetOptions.map((item, index) => (
              <div
                key={index}
                onClick={() => handleInputChange('budget', item.title)}
                className={`p-4 border cursor-pointer rounded-lg hover:shadow-md transition-all
                  ${formData?.budget === item.title
                    ? 'border-[#f56551] shadow-md bg-orange-50'
                    : ''}`}
              >
                <h2 className='text-4xl'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>

        {/* ── Travelers ───────────────────────────────────────────────────── */}
        <div>
          <h2 className='text-xl my-3 font-medium'>
            Who do you plan on travelling with?
          </h2>
          <div className='grid grid-cols-3 gap-5 mt-5'>
            {SelectTravelesList.map((item, index) => (
              <div
                key={index}
                onClick={() => handleInputChange('traveler', item.people)}
                className={`p-4 border cursor-pointer rounded-lg hover:shadow-md transition-all
                  ${formData?.traveler === item.people
                    ? 'border-[#f56551] shadow-md bg-orange-50'
                    : ''}`}
              >
                <h2 className='text-4xl'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc}</h2>
                <h2 className='text-sm text-[#f56551] font-medium'>{item.people}</h2>
              </div>
            ))}
          </div>
        </div>

        {/* ── Generate Button ─────────────────────────────────────────────── */}
        <div className='my-10 flex justify-end'>
          <Button
            onClick={OnGenerateTrip}
            disabled={loading}
            className='px-8 py-6 text-lg rounded-full bg-[#f56551] hover:bg-[#e05541] text-white'
          >
            {loading ? 'Generating your trip... ⏳' : 'Generate Trip ✨'}
          </Button>
        </div>
      </div>

      {/* ── Sign In Dialog ───────────────────────────────────────────────── */}
      <Dialog open={openDialog} onOpenChange={(isOpen) => setOpenDialog(isOpen)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogDescription>
              <div className='text-2xl font-extrabold text-[#f56551] mb-2'>
                WanderPlan AI
              </div>
              <h2 className='font-bold text-lg text-gray-900'>Sign in to continue</h2>
              <p className='text-gray-500 text-sm mt-1'>
                Sign in with Google to save and view your trips
              </p>
              <Button onClick={login} className='w-full mt-6 flex gap-4 items-center'>
                <FcGoogle className='h-7 w-7' /> Sign in With Google
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default CreateTrip