import React from 'react'
import { Mail, Instagram, MessageCircle } from 'lucide-react'

export default function Contact() {
  const contacts = [
    {
      name: 'WhatsApp',
      icon: <MessageCircle className="w-6 h-6 text-green-400" />,
      desc: 'Hubungi langsung melalui WhatsApp untuk konsultasi cepat.',
      link: 'https://wa.me/62895400701554'
    },
    {
      name: 'Email',
      icon: <Mail className="w-6 h-6 text-blue-400" />,
      desc: 'Kirim pesan profesional untuk kerja sama atau pertanyaan proyek.',
      link: 'mailto:stellaltariastudio@gmail.com'
    },
    {
      name: 'Instagram',
      icon: <Instagram className="w-6 h-6 text-pink-400" />,
      desc: 'Lihat portofolio visual dan update terbaru kami di Instagram.',
      link: 'https://instagram.com/altariasky'
    }
  ]

  return (
    <section id="contact" className="py-20 text-white">
      <div className="text-center mb-12">
        <h3 className="text-2xl font-semibold">Kontak</h3>
        <p className="mt-2 text-white/70 max-w-lg mx-auto">
          Terhubung lebih mudah melalui platform pilihan Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto px-6">
        {contacts.map((item, i) => (
          <a
            key={i}
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 flex flex-col items-center text-center transition hover:bg-white/20 hover:scale-105"
          >
            <div className="p-3 rounded-full bg-white/10 mb-4">
              {item.icon}
            </div>
            <h4 className="text-lg font-medium mb-2">{item.name}</h4>
            <p className="text-white/70 text-sm">{item.desc}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
