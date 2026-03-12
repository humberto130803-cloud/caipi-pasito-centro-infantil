import { motion } from 'framer-motion'
import { FiClock, FiMapPin, FiPhone } from 'react-icons/fi'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="horario" className="bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Info side */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-[#FF6B6B]/15 text-[#FF6B6B] font-semibold text-sm px-4 py-1.5 rounded-full mb-4"
          >
            Encuéntranos
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl text-[#1A2550] mb-8"
            style={{ fontFamily: 'Fredoka One, sans-serif' }}
          >
            Horario y <span className="text-[#6BCB77]">ubicación</span>
          </motion.h2>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#F0F9FF] rounded-3xl p-6 mb-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <FiClock className="text-[#4DACD6]" size={20} />
              <h3 className="font-bold text-[#1A2550] text-lg" style={{ fontFamily: 'Fredoka One, sans-serif' }}>
                Horario de atención
              </h3>
            </div>
            <div className="space-y-3">
              {siteConfig.hours.map((h) => (
                <div key={h.day} className="flex justify-between items-center border-b border-[#4DACD6]/10 pb-2 last:border-0 last:pb-0">
                  <span className="text-gray-600 font-medium">{h.day}</span>
                  <span
                    className={`font-semibold text-sm px-3 py-1 rounded-full ${
                      h.time === 'Cerrado'
                        ? 'bg-gray-100 text-gray-400'
                        : 'bg-[#6BCB77]/20 text-[#4CAF58]'
                    }`}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Address & Phone */}
          <div className="space-y-4">
            {[
              { icon: <FiMapPin className="text-[#FF6B6B]" size={20} />, label: 'Dirección', value: 'Panamá, Ciudad de Panamá' },
              { icon: <FiPhone className="text-[#4DACD6]" size={20} />, label: 'Teléfono', value: siteConfig.phone },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="w-10 h-10 bg-[#F0F9FF] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{item.label}</p>
                  <p className="text-[#1A2550] font-semibold">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#FFD93D] text-[#1A2550] px-6 py-3 rounded-full font-bold mt-8 hover:bg-[#FFC200] transition-all hover:scale-105 shadow-lg shadow-[#FFD93D]/30"
          >
            💬 ¡Agenda una visita!
          </motion.a>
        </div>

        {/* Photo side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
            <img
              src={siteConfig.images.local}
              alt="Caipi Pasito a Pasito Centro Infantil"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-[#FFD93D]/20 blur-2xl pointer-events-none" />
        </motion.div>
      </div>
    </section>
  )
}
