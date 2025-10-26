import React from 'react'

export default function Hero(){
  return (
    <section id="home" className="pt-12 pb-1 text-center">
      <div className="fade-up max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">Stellaria</h1>
        <p className="mt-4 text-lg text-white/80">Memujudkan ide jadi realitas digital</p>
        <div className="mt-8 flex justify-center gap-10">
          <a href="#services" className="px-6 py-3 bg-white text-stellaria rounded-md font-medium hover:scale-105 transition">Lihat Layanan</a>
          <a href="#contact" className="px-6 py-3 border border-white/10 rounded-md text-white/90 hover:bg-white/6 transition">Kontak</a>
        </div>
      </div>
    </section>
  )
}
