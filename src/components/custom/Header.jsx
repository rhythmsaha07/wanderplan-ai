import React, { useState } from 'react'
import { Button } from '../ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { googleLogout, useGoogleLogin } from '@react-oauth/google'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog"
import { FcGoogle } from "react-icons/fc"
import { Moon, Sun, LogOut, MapPin } from 'lucide-react'
import { useTheme } from 'next-themes'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Header() {
  const user = JSON.parse(localStorage.getItem('user'))
  const [openDialog, setOpenDialog] = useState(false)
  const { theme, setTheme } = useTheme()

  const login = useGoogleLogin({
    onSuccess: (res) => GetUserProfile(res),
    onError: (error) => console.error(error),
    scope: 'openid email profile',
  })

  const GetUserProfile = (tokenInfo) => {
    axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo.access_token}`, {
      headers: {
        Authorization: `Bearer ${tokenInfo.access_token}`,
        Accept: 'application/json',
      },
    }).then((resp) => {
      localStorage.setItem('user', JSON.stringify(resp.data))
      setOpenDialog(false)
      window.location.reload()
    }).catch((error) => {
      console.error("Error fetching user profile:", error)
    })
  }

  return (
    <div className='sticky top-0 z-50 shadow-sm flex justify-between items-center px-6 py-3 bg-white/80 backdrop-blur-md border-b border-gray-100 dark:bg-gray-900/80 dark:border-gray-700'>
      {/* Logo */}
      <Link to="/" className='flex items-center gap-1.5 group'>
        <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-[#f56551] to-[#ff8c69] flex items-center justify-center group-hover:scale-105 transition-transform'>
          <MapPin className='h-4 w-4 text-white' />
        </div>
        <span className='text-xl font-extrabold text-[#f56551]'>WanderPlan</span>
        <span className='text-xl font-extrabold dark:text-white'>AI</span>
      </Link>

      {/* Right side */}
      <div className='flex items-center gap-3'>
        {/* Dark mode toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className='rounded-full hover:bg-orange-50 dark:hover:bg-gray-800'
        >
          {theme === 'dark'
            ? <Sun className='h-5 w-5 text-yellow-400' />
            : <Moon className='h-5 w-5' />
          }
        </Button>

        {user ? (
          <div className='flex items-center gap-3'>
            <Link to="/create-trip">
              <Button variant="outline" className="rounded-full hover:bg-[#f56551] hover:text-white border-[#f56551] text-[#f56551] dark:border-gray-600 transition-colors">
                + Create Trip
              </Button>
            </Link>
            <Link to="/my-trips">
              <Button variant="outline" className="rounded-full dark:border-gray-600 dark:text-white hover:bg-orange-50 dark:hover:bg-gray-800">
                My Trips
              </Button>
            </Link>
            <Popover>
              <PopoverTrigger>
                {user?.picture ? (
                  <img
                    src={user.picture}
                    alt="profile"
                    referrerPolicy="no-referrer"
                    className='h-[38px] w-[38px] rounded-full cursor-pointer object-cover border-2 border-[#f56551] hover:scale-105 transition-transform'
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextElementSibling.style.display = 'flex'
                    }}
                  />
                ) : null}
                <div
                  className='h-[38px] w-[38px] rounded-full bg-gradient-to-br from-[#f56551] to-[#ff8c69] text-white items-center justify-center font-bold cursor-pointer hover:scale-105 transition-transform'
                  style={{ display: user?.picture ? 'none' : 'flex' }}
                >
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </div>
              </PopoverTrigger>
              <PopoverContent className='w-48'>
                <div className='flex flex-col gap-2'>
                  <div className='px-2 py-1'>
                    <p className='font-semibold text-sm truncate'>{user?.name}</p>
                    <p className='text-xs text-gray-500 truncate'>{user?.email}</p>
                  </div>
                  <div className='border-t pt-2'>
                    <button
                      className='flex items-center gap-2 w-full text-left px-2 py-1.5 rounded-md text-sm cursor-pointer hover:bg-red-50 hover:text-red-500 transition-colors'
                      onClick={() => {
                        googleLogout()
                        localStorage.clear()
                        window.location.reload()
                      }}
                    >
                      <LogOut className='h-4 w-4' /> Logout
                    </button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        ) : (
          <Button
            onClick={() => setOpenDialog(true)}
            className='rounded-full bg-[#f56551] hover:bg-[#e04830] shadow-md hover:shadow-lg transition-all px-6'
          >
            Sign In
          </Button>
        )}
      </div>

      {/* Sign In Dialog */}
      <Dialog open={openDialog} onOpenChange={(isOpen) => setOpenDialog(isOpen)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogDescription>
              <div className='flex flex-col items-center text-center gap-3 py-2'>
                <div className='w-14 h-14 rounded-2xl bg-gradient-to-br from-[#f56551] to-[#ff8c69] flex items-center justify-center'>
                  <MapPin className='h-7 w-7 text-white' />
                </div>
                <div className='text-2xl font-extrabold text-[#f56551]'>WanderPlan AI</div>
                <h2 className='font-bold text-lg text-gray-900'>Sign In to check out your travel plan</h2>
                <p className='text-gray-500 text-sm'>Sign in to the App with Google authentication securely</p>
                <Button
                  onClick={login}
                  className="w-full mt-2 flex gap-3 items-center justify-center bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 shadow-sm py-6 rounded-xl"
                >
                  <FcGoogle className="h-6 w-6" /> Sign in With Google
                </Button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Header