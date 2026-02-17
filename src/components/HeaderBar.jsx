import React from 'react'
import { FaRegMessage } from "react-icons/fa6";

const HeaderBar = () => {
  return (
    <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 mb-2 sm:mb-1">

      {/* LEFT */}
      <div className="flex items-center gap-2 sm:gap-3">
        <FaRegMessage className="text-xl sm:text-2xl text-[#E7EE73]" />
        <h1 className="text-sm sm:text-base tracking-[0.25em] sm:tracking-widest text-white">
          BrainAI
        </h1>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2 sm:gap-3">

        <button className="text-xs sm:text-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-white/80 hover:text-white transition">
          Sign in
        </button>

        <button className="text-xs sm:text-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-[#E7EE73] text-[#E7EE73] hover:bg-[#E7EE73]/10 transition">
          Train me
        </button>

      </div>
    </div>
  )
}

export default HeaderBar
