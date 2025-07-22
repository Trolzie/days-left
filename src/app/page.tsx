'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    years: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const targetDate = new Date()
    targetDate.setFullYear(targetDate.getFullYear() + 40)

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const target = targetDate.getTime()
      const difference = target - now

      if (difference > 0) {
        const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365))
        const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)

        setTimeLeft({ years, days, hours, minutes, seconds })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tight">
          Days Left
        </h1>
        
        <div className="grid grid-cols-5 gap-4 md:gap-8 mb-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 border border-white/20">
            <div className="text-3xl md:text-5xl font-bold text-white">
              {timeLeft.years}
            </div>
            <div className="text-sm md:text-lg text-white/70 uppercase tracking-wider">
              Years
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 border border-white/20">
            <div className="text-3xl md:text-5xl font-bold text-white">
              {timeLeft.days}
            </div>
            <div className="text-sm md:text-lg text-white/70 uppercase tracking-wider">
              Days
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 border border-white/20">
            <div className="text-3xl md:text-5xl font-bold text-white">
              {timeLeft.hours}
            </div>
            <div className="text-sm md:text-lg text-white/70 uppercase tracking-wider">
              Hours
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 border border-white/20">
            <div className="text-3xl md:text-5xl font-bold text-white">
              {timeLeft.minutes}
            </div>
            <div className="text-sm md:text-lg text-white/70 uppercase tracking-wider">
              Minutes
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 border border-white/20">
            <div className="text-3xl md:text-5xl font-bold text-white">
              {timeLeft.seconds}
            </div>
            <div className="text-sm md:text-lg text-white/70 uppercase tracking-wider">
              Seconds
            </div>
          </div>
        </div>
        
        <p className="text-white/70 text-lg md:text-xl">
          Until {new Date(new Date().setFullYear(new Date().getFullYear() + 40)).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>
    </main>
  )
}