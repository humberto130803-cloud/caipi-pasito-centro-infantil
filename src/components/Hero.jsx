import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${siteConfig.images.hero})` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A2550]/85 via-[#1A2550]/70 to-[#4DACD6]/50" />

      {/* Decorative blobs */}
      <div className="absolute top-[-80px] right-[-80px] w-80 h-80 rounded-full bg-[#FFD93D]/25 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-60px] left-[-60px] w-72 h-72 rounded-full bg-[#6BCB77]/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-[#FF6B6B]/15 blur-2xl pointer-events-none" />

      {/* Floating shapes */}
      <motion.div
        className="absolute top-24 right-12 w-16 h-16 rounded-2xl bg-[#FFD93D]/40 hidden md:block"
        animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-32 right-24 w-10 h-10 rounded-full bg-[#6BCB77]/50 hidden md:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute top-40 left-[15%] w-8 h-8 rounded-full bg-[#FF6B6B]/40 hidden md:block"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="text-[#FFD93D] text-lg">⭐</span>
            <span className="text-white text-sm font-medium">4.5 en Google · Centro Infantil en Panamá</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl text-white mb-4 leading-tight"
            style={{ fontFamily: 'Fredoka One, sans-serif' }}
          >
            Pasito <br />
            <span className="text-[#FFD93D]">a Pasito</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/85 mb-3 font-light"
          >
            {siteConfig.tagline}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base text-white/70 mb-8 max-w-lg"
          >
            Atención personalizada con amor, paciencia y dedicación para bebés y niños de 0 a 5 años.
            Lunes a viernes de 7:00 a.m. a 5:45 p.m.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FFD93D] text-[#1A2550] px-7 py-3.5 rounded-full font-bold text-base hover:bg-[#FFC200] transition-all hover:scale-105 shadow-lg shadow-[#FFD93D]/30"
            >
              <span>💬</span>
              ¡Escríbenos hoy!
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/40 text-white px-7 py-3.5 rounded-full font-semibold text-base hover:bg-white/25 transition-all"
            >
              Ver servicios →
            </a>
          </motion.div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 80" className="w-full fill-white" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  )
}
