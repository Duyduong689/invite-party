'use client'

import GraduationCap from './GraduationCap'
import Diploma from './Diploma'

export default function GraduationInvitation() {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Decorative Border */}
      <div className="absolute inset-0 border-8 border-transparent">
        {/* Top Border */}
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-yellow-600 via-yellow-500 to-transparent">
          <div className="absolute top-0 left-0 w-0 h-0 border-l-[40px] border-l-transparent border-b-[40px] border-b-red-600"></div>
          <div className="absolute top-0 right-0 w-0 h-0 border-r-[40px] border-r-transparent border-b-[40px] border-b-red-600"></div>
          <div className="absolute top-0 left-[40px] w-0 h-0 border-l-[30px] border-l-transparent border-b-[30px] border-b-black"></div>
          <div className="absolute top-0 right-[40px] w-0 h-0 border-r-[30px] border-r-transparent border-b-[30px] border-b-black"></div>
        </div>
        
        {/* Bottom Border */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-yellow-600 via-yellow-500 to-transparent">
          <div className="absolute bottom-0 left-0 w-0 h-0 border-l-[40px] border-l-transparent border-t-[40px] border-t-red-600"></div>
          <div className="absolute bottom-0 right-0 w-0 h-0 border-r-[40px] border-r-transparent border-t-[40px] border-t-red-600"></div>
          <div className="absolute bottom-0 left-[40px] w-0 h-0 border-l-[30px] border-l-transparent border-t-[30px] border-t-black"></div>
          <div className="absolute bottom-0 right-[40px] w-0 h-0 border-r-[30px] border-r-transparent border-t-[30px] border-t-black"></div>
        </div>
        
        {/* Left Border */}
        <div className="absolute left-0 top-16 bottom-16 w-8">
          <div className="h-full bg-red-600"></div>
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-500"></div>
          <div className="absolute left-2 top-0 bottom-0 w-1 bg-yellow-500"></div>
          <div className="absolute left-4 top-0 bottom-0 w-2 bg-black"></div>
        </div>
        
        {/* Right Border */}
        <div className="absolute right-0 top-16 bottom-16 w-8">
          <div className="h-full bg-red-600"></div>
          <div className="absolute right-0 top-0 bottom-0 w-1 bg-yellow-500"></div>
          <div className="absolute right-2 top-0 bottom-0 w-1 bg-yellow-500"></div>
          <div className="absolute right-4 top-0 bottom-0 w-2 bg-black"></div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative bg-white p-8 md:p-12 mt-16 mb-16 ml-8 mr-8">
        {/* Congratulations Text */}
        <div className="text-center mb-6">
          <p className="text-black text-sm md:text-base tracking-widest uppercase font-light">
            CONGRATULATIONS
          </p>
        </div>

        {/* Graduation Cap and Diploma */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <GraduationCap />
          <Diploma />
        </div>

        {/* Main Title */}
        <div className="text-center mb-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-script text-red-600 mb-2">
            Graduation
          </h1>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-red-600 uppercase tracking-tight">
            PARTY
          </h2>
        </div>

        {/* Descriptive Text */}
        <div className="text-center mb-8 px-4">
          <p className="text-black text-sm md:text-base leading-relaxed font-serif">
            Students, we are classmates for a few years, although it is a rival, but it is a friend. 
            In the days when we are going to leave, let us cherish the remaining time. 
            Graduation is just around the corner. Welcome to our graduation party. 
            Let&apos;s spend the last good time together.
          </p>
        </div>

        {/* Class of 2024 Banner */}
        <div className="flex justify-center mb-8">
          <div className="bg-red-600 px-8 py-3 transform -skew-x-12 shadow-lg">
            <p className="text-white text-xl md:text-2xl font-bold uppercase tracking-wide transform skew-x-12">
              CLASS OF 2024
            </p>
          </div>
        </div>

        {/* Date and Time Section */}
        <div className="text-center">
          {/* Top Decorative Line */}
          <div className="relative mb-4">
            <div className="absolute left-1/2 top-0 transform -translate-x-1/2 w-3/4 h-0.5 bg-red-600"></div>
            <div className="absolute left-1/2 top-0 transform -translate-x-1/2 w-0.5 h-4 bg-red-600"></div>
          </div>

          {/* Date */}
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-red-600 uppercase mb-2">
            JUNE 26TH
          </h3>

          {/* Time */}
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-red-600 mb-4">
            6:00PM - 10:00PM
          </p>

          {/* Bottom Decorative Line */}
          <div className="relative mt-4">
            <div className="absolute left-1/2 top-0 transform -translate-x-1/2 w-3/4 h-0.5 bg-red-600"></div>
            <div className="absolute left-1/2 top-0 transform -translate-x-1/2 w-0.5 h-4 bg-red-600"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

