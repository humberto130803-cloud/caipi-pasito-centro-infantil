import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function About() {
  return (
    <section id="nosotros" className="bg-[#F0F9FF] py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
            <img
              src={siteConfig.images.about}
              alt="Niños en el centro infantil"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A2550]/30 to-transparent" />
          </div>
          {/* Decorative card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute -bottom-6 -right-6 bg-[#FFD93D] rounded-2xl p-4 shadow-xl"
          >
            <p className="text-[#1A2550] font-bold text-xl" style={{ fontFamily: 'Fredoka One, sans-serif' }}>
              ❤️ Con amor
            </p>
            <p className="text-[#1A2550]/70 text-xs mt-0.5">y dedicación</p>
          </motion.div>
          {/* Decorative blob */}
          <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full bg-[#6BCB77]/30 -z-10" />
        </motion.div>

        {/* Text side */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-[#6BCB77]/20 text-[#4CAF58] font-semibold text-sm px-4 py-1.5 rounded-full mb-4"
          >
            Nuestra Historia
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl text-[#1A2550] mb-6 leading-tight"
            style={{ fontFamily: 'Fredoka One, sans-serif' }}
          >
            Un lugar donde{' '}
            <span className="text-[#4DACD6]">cada niño</span>{' '}
            importa
          </motion.h2>

          {[
            'En Caipi Pasito a Pasito creemos que cada niño tiene su propio ritmo de crecimiento. Nuestro nombre no es casualidad — refleja nuestra filosofía: acompañar a cada pequeño de manera paciente, amorosa y personalizada.',
            'Somos un centro infantil en Panamá donde los bebés y niños de 0 a 5 años reciben atención especializada en un ambiente seguro, estimulante y lleno de calidez.',
            'Los padres confían en nosotros porque sabemos que dejar a un hijo al cuidado de otros es un acto de fe. Nos tomamos esa responsabilidad con toda la seriedad y el amor que merece.',
          ].map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="text-gray-600 mb-4 leading-relaxed"
            >
              {p}
            </motion.p>
          ))}

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#4DACD6] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#2E8FB5] transition-all hover:scale-105 shadow-lg shadow-[#4DACD6]/30 mt-2"
          >
            Conoce nuestro centro →
          </motion.a>
        </div>
      </div>
    </section>
  )
}
