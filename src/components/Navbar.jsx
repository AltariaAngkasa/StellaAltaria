import React from 'react'
import Logo from '../assets/logo-dark-rm.png'

export default function Navbar(){
  return (
    <header className="bg-transparent sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between py-5 px-6">
        <div className="flex items-center gap-3">
          <img src={Logo} alt="Stellaria" className="w-10 h-10 object-contain" />
          <span className="text-white font-semibold tracking-wider">STELLARIA</span>
        </div>
        <ul className="hidden md:flex items-center gap-8 text-sm text-white/80">
          <li><a href="#home" className="hover:text-white transition">Home</a></li>
          <li><a href="#about" className="hover:text-white transition">About</a></li>
          <li><a href="#services" className="hover:text-white transition">Services</a></li>
          <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
        </ul>
        <a href="#contact" className="hidden md:inline-block px-4 py-2 rounded-md text-sm bg-white/8 backdrop-blur-sm border border-white/6 hover:bg-white/6 transition btn-glow">Hubungi</a>

        {/* mobile menu (simple) */}
        <div className="md:hidden text-white">☰</div>
      </nav>
    </header>
  )
}
