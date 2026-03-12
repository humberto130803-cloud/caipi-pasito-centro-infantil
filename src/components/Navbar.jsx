import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiPhone } from 'react-icons/fi'
import siteConfig from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Horario', href: '#horario' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        {/* Logo/Brand */}
        <a href="#inicio" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#FFD93D] flex-shrink-0">
            <img src="/maps_photo_1.jpg" alt="Caipi" className="w-full h-full object-cover" />
          </div>
          <span
            className={`font-heading text-lg leading-tight transition-colors ${
              scrolled ? 'text-[#1A2550]' : 'text-white'
            }`}
            style={{ fontFamily: 'Fredoka One, sans-serif' }}
          >
            Caipi
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-[#4DACD6] ${
                scrolled ? 'text-[#1A2550]' : 'text-white'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#FFD93D] text-[#1A2550] px-4 py-2 rounded-full font-semibold text-sm hover:bg-[#FFC200] transition-colors flex items-center gap-1"
          >
            <FiPhone size={14} />
            {siteConfig.phone}
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden p-2 rounded-lg transition-colors ${
            scrolled ? 'text-[#1A2550]' : 'text-white'
          }`}
          aria-label="Menú"
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-[#1A2550] font-medium py-2 border-b border-gray-100 hover:text-[#4DACD6] transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FFD93D] text-[#1A2550] px-4 py-3 rounded-full font-semibold text-center mt-2 hover:bg-[#FFC200] transition-colors"
              >
                ¡Escríbenos por WhatsApp!
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
