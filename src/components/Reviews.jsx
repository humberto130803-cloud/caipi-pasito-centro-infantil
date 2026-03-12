import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

const avatarColors = ['bg-[#4DACD6]', 'bg-[#6BCB77]', 'bg-[#FF6B6B]']

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="relative py-20 px-4 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${siteConfig.images.reviewsBg})` }}
      />
      <div className="absolute inset-0 bg-[#F0F9FF]/95" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-[#FFD93D]/30 text-[#1A2550] font-semibold text-sm px-4 py-1.5 rounded-full mb-4"
          >
            Familias felices
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl text-[#1A2550] mb-4"
            style={{ fontFamily: 'Fredoka One, sans-serif' }}
          >
            Lo que dicen los <span className="text-[#4DACD6]">papás</span>
          </motion.h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < 4 ? 'text-[#FFD93D] text-2xl' : 'text-[#FFD93D]/60 text-2xl'}>
                ★
              </span>
            ))}
          </div>
          <p className="text-gray-500 text-sm">4.5 / 5 en Google Maps</p>
        </div>

        {/* Review cards — chat bubble style */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-white rounded-3xl p-6 shadow-lg flex flex-col gap-4"
            >
              {/* Chat bubble tail */}
              <div className="absolute -bottom-3 left-8 w-6 h-6 bg-white rotate-45 rounded-sm shadow-sm" />

              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(r.stars)].map((_, si) => (
                  <span key={si} className="text-[#FFD93D]">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed italic flex-1">
                &ldquo;{r.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-2">
                <div
                  className={`w-10 h-10 rounded-full ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white font-bold text-base`}
                >
                  {r.initial}
                </div>
                <div>
                  <p className="font-semibold text-[#1A2550] text-sm">{r.name}</p>
                  <p className="text-gray-400 text-xs">Papá / Mamá · Google</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
