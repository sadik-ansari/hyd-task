import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HeaderBar from './components/HeaderBar'
import Footer from './components/Footer'
import UserData from './components/UserData'

function App() {

  return (
    <>
      <div className="relative min-h-dvh bg-[#0f0f14] overflow-hidden text-white">

        {/* Background glows */}
        <div className="absolute -top-82 -left-82 w-[900px] h-[900px]
        bg-[radial-gradient(circle,rgba(34,197,94,0.22)_0%,rgba(34,197,94,0.15)_30%,transparent_75%)]
        blur-[160px] pointer-events-none" />

        <div className="absolute -top-56 -right-56 w-[750px] h-[750px]
        bg-[radial-gradient(circle,rgba(249,115,22,0.30)_0%,rgba(249,115,22,0.18)_22%,transparent_55%)]
        blur-[140px] pointer-events-none" />

        <div className="absolute inset-0 pointer-events-none
        bg-[linear-gradient(120deg,transparent_55%,rgba(42,33,27,0.6)_70%,rgba(62,48,38,0.75)_90%)]" />

        {/* CENTER WRAPPER */}
        <main className="relative z-10 min-h-dvh flex items-start sm:items-center justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-16">
          <div className="w-full max-w-[1450px]">
            <HeaderBar />
            <UserData />
            <Footer />
          </div>
        </main>

      </div>
    </>
  )
}

export default App
