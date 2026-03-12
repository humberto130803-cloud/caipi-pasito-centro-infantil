import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-24 px-4 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${siteConfig.images.cta})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A2550]/90 via-[#1A2550]/80 to-[#4DACD6]/60" />

      {/* Decorative shapes */}
      <motion.div
        className="absolute top-10 left-10 w-24 h-24 rounded-full bg-[#FFD93D]/20"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-16 h-16 rounded-2xl bg-[#6BCB77]/20"
        animate={{ rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-6xl mb-6">🌟</div>
          <h2
            className="text-4xl md:text-6xl text-white mb-6 leading-tight"
            style={{ fontFamily: 'Fredoka One, sans-serif' }}
          >
            ¡El primer paso <br />
            <span className="text-[#FFD93D]">empieza hoy!</span>
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Agenda una visita sin compromiso y conoce el espacio donde tu hijo
            crecerá feliz, seguro y rodeado de amor.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-3 bg-[#FFD93D] text-[#1A2550] px-8 py-4 rounded-full font-bold text-lg shadow-2xl shadow-[#FFD93D]/30 hover:bg-[#FFC200] transition-colors"
            >
              <span>💬</span>
              ¡Escríbenos por WhatsApp!
            </motion.a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              📞 {siteConfig.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
