import React from 'react'
import Logo from '../assets/logo-dark-rm.png'

export default function About(){
  return (
    <section id="about" className="py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-1 flex justify-center">
          <img src={Logo} alt="logo" className="w-90 h-90 object-contain rounded-md" />
        </div>
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold">Tentang Stellaria</h2>
          <p className="mt-3 text-white/80 leading-relaxed">
           Sebuah tim kreatif yang memadukan desain modern dan pengembangan front-end untuk menghadirkan produk digital yang estetis sekaligus fungsional. 
           Fokus utama terletak pada detail, performa, dan pengalaman pengguna yang intuitif. Kami membantu menciptakan website elegan dan materi visual yang memikat, selaras dengan identitas dan tujuan brand Anda.
          </p>
        </div>
      </div>
    </section>
  )
}
