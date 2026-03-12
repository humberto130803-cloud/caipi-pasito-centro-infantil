import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

const colors = ['#FFD93D', '#6BCB77', '#4DACD6', '#FF6B6B']

export default function Timeline() {
  return (
    <section className="bg-[#1A2550] py-20 px-4 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#4DACD6]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#6BCB77]/10 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-white/10 text-[#FFD93D] font-semibold text-sm px-4 py-1.5 rounded-full mb-4"
          >
            Nuestra Filosofía
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl text-white mb-4"
            style={{ fontFamily: 'Fredoka One, sans-serif' }}
          >
            El camino de <span className="text-[#FFD93D]">cada niño</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/60 max-w-xl mx-auto"
          >
            Acompañamos cada etapa del desarrollo con paciencia, amor y dedicación personalizada.
          </motion.p>
        </div>

        {/* Timeline steps */}
        <div className="grid md:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-white/10 z-0" />

          {siteConfig.steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative z-10 text-center flex flex-col items-center"
            >
              {/* Number circle */}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-5 text-[#1A2550] font-bold text-2xl shadow-lg"
                style={{
                  backgroundColor: colors[i],
                  fontFamily: 'Fredoka One, sans-serif',
                }}
              >
                {step.num}
              </div>
              <h3
                className="text-white text-lg font-bold mb-2"
                style={{ fontFamily: 'Fredoka One, sans-serif' }}
              >
                {step.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
