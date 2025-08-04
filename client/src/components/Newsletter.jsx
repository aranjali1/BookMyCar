import React from 'react'

const Newsletter = () => {
  return (
    <div className="w-full bg-[#0f172a] py-20 px-4">
      <div className="flex flex-col items-center w-full max-w-5xl mx-auto rounded-2xl px-6 bg-gray-800 py-14 md:py-20 text-white shadow-lg">
        
        {/* Title & Subtitle */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold">Stay Inspired</h1>
          <p className="text-sm md:text-base text-gray-400 mt-3 max-w-2xl">
            Join our newsletter and be the first to discover new updates, exclusive offers, and inspiration.
          </p>
        </div>

        {/* Input + Button */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8 w-full px-4 md:px-0">
          <input
            type="email"
            placeholder="Enter your email"
            className="bg-white/10 text-white placeholder-gray-400 px-5 py-3 rounded-lg w-full max-w-md border border-white/20 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <button className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 px-6 py-3 rounded-lg font-medium transition-all active:scale-95">
            Subscribe
            <svg className="w-5 h-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m14 0-4 4m4-4-4-4" />
            </svg>
          </button>
        </div>

        {/* Disclaimer */}
        <p className="text-gray-500 text-xs text-center mt-6 px-6">
          By subscribing, you agree to our Privacy Policy and consent to receive updates.
        </p>
      </div>
    </div>
  )
}

export default Newsletter
