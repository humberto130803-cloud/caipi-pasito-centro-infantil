import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

const cardColors = [
  'from-[#FFD93D]/20 to-[#FFD93D]/5 border-[#FFD93D]/40',
  'from-[#6BCB77]/20 to-[#6BCB77]/5 border-[#6BCB77]/40',
  'from-[#4DACD6]/20 to-[#4DACD6]/5 border-[#4DACD6]/40',
  'from-[#FF6B6B]/20 to-[#FF6B6B]/5 border-[#FF6B6B]/40',
  'from-[#C084FC]/20 to-[#C084FC]/5 border-[#C084FC]/40',
  'from-[#FFD93D]/20 to-[#6BCB77]/5 border-[#FFD93D]/40',
]

export default function Services() {
  return (
    <section id="servicios" className="bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-[#4DACD6]/15 text-[#2E8FB5] font-semibold text-sm px-4 py-1.5 rounded-full mb-4"
          >
            Lo que ofrecemos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl text-[#1A2550] mb-4"
            style={{ fontFamily: 'Fredoka One, sans-serif' }}
          >
            Servicios con <span className="text-[#FF6B6B]">corazón</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-500 max-w-xl mx-auto"
          >
            Cada servicio está diseñado para acompañar el desarrollo integral de tu pequeño
            en un ambiente seguro y afectuoso.
          </motion.p>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {siteConfig.services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-3xl border bg-gradient-to-br ${cardColors[i % cardColors.length]} p-6 flex flex-col gap-3 hover:shadow-lg transition-shadow ${
                i === 0 ? 'md:col-span-2' : ''
              } ${i === 3 ? 'md:col-span-2' : ''}`}
            >
              <div className="text-5xl">{s.icon}</div>
              <h3
                className="text-xl text-[#1A2550] font-bold"
                style={{ fontFamily: 'Fredoka One, sans-serif' }}
              >
                {s.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
