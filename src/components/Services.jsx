import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

const services = [
  {
    title: 'Desain Grafis',
    desc: 'Desain poster, konten sosial media, retouch foto, dan template photobooth estetik untuk kebutuhan visualmu.',
    price: 'Mulai dari Rp100.000'
  },
  {
    title: 'Web Developer (Front-end)',
    desc: 'Pembuatan landing page, company profile, atau portofolio responsif menggunakan teknologi modern.',
    price: 'Mulai dari Rp300.000'
  },
  {
    title: 'Branding & UI/UX',
    desc: 'Perancangan identitas brand, guideline warna, dan desain UI yang berfokus pada pengalaman pengguna.',
    price: 'Mulai dari Rp250.000'
  },
  {
    title: 'Joki Tugas',
    desc: 'Bantuan pengerjaan tugas kuliah dengan hasil profesional dan tepat waktu.',
    price: 'Mulai dari Rp50.000'
  }
]

export default function Services(){
  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  return (
    <section id="services" className="py-20">
      <div className="text-center mb-10">
        <h3 className="text-2xl font-semibold">Layanan</h3>
        <p className="mt-2 text-white/80">Beragam layanan digital yang disesuaikan dengan kebutuhan proyekmu.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((s, i) => (
          <div
            key={i}
            data-aos="fade-up"
            data-aos-delay={i * 150}
            className="relative p-8 rounded-2xl border border-white/20 backdrop-blur-xl bg-white/10 transition hover:bg-white/20 hover:scale-[1.03]"
          >
            <h4 className="text-xl font-semibold">{s.title}</h4>
            <p className="mt-3 text-white/70 leading-relaxed">{s.desc}</p>

            <div className="mt-5">
              <span className="inline-block text-sm font-medium bg-white/15 px-4 py-1 rounded-md text-white/90">
                💰 {s.price}
              </span>
            </div>

            <div className="mt-6">
              <a
                href="#contact"
                className="inline-block px-5 py-2 rounded-md bg-white text-stellaria font-medium hover:scale-105 transition"
              >
                Pesan Sekarang
              </a>
            </div>

            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
          </div>
        ))}
      </div>
    </section>
  )
}
