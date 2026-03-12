import { motion } from 'framer-motion'

const stats = [
  { icon: '⭐', value: '4.5', label: 'Calificación Google' },
  { icon: '👶', value: '0–5', label: 'Años de edad' },
  { icon: '🕐', value: '10h45m', label: 'Horario extendido' },
  { icon: '❤️', value: '100%', label: 'Atención personalizada' },
]

export default function TrustBar() {
  return (
    <section className="bg-white py-10 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="text-4xl mb-2">{s.icon}</div>
            <div
              className="text-3xl font-bold text-[#1A2550] mb-0.5"
              style={{ fontFamily: 'Fredoka One, sans-serif' }}
            >
              {s.value}
            </div>
            <div className="text-sm text-gray-500 font-medium">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
