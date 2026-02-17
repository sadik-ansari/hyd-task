import React from 'react'

const Footer = () => {
  return (
    <footer className="w-full ">

      <div className="max-w-[1450px] mx-autopx-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row items-center md:items-start justify-between gap-3 sm:gap-4">

        {/* LEFT */}
        <p className="text-[12px] sm:text-[13px] md:text-[14px] tracking-wide sm:tracking-wider text-white/70 text-center md:text-left">
          Copyright © 2025 BrainAI — Developed by BrainAI
        </p>

        {/* RIGHT */}
        <div className="flex items-center gap-4 sm:gap-6 text-[12px] sm:text-[13px] md:text-[14px]">
          <a
            href="#"
            className="text-white/70 underline hover:text-white transition "
          >
            Terms
          </a>

          <a
            href="#"
            className="text-white/70 underline hover:text-white transition"
          >
            Policy
          </a>
        </div>

      </div>

    </footer>
  )
}

export default Footer
