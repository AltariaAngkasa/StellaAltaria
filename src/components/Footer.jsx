import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-12 border-t border-white/6 py-6">
      <div className="max-w-6xl mx-auto px-6 text-sm text-white/60 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>© {new Date().getFullYear()} Stellaria — All rights reserved.</div>
        <div>Built with ♥ by Angkasa — <span className="text-white/80">Freelance Creative</span></div>
      </div>
    </footer>
  )
}
