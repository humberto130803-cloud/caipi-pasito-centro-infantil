const siteConfig = {
  name: 'Caipi Pasito a Pasito',
  fullName: 'Caipi Pasito a Pasito Centro Infantil',
  tagline: 'Donde cada niño crece a su propio ritmo',
  description:
    'Centro infantil en Panamá con cuidado personalizado, estimulación temprana y un ambiente seguro y afectuoso para bebés y niños de 0 a 5 años.',
  phone: '6580-7676',
  whatsapp: 'https://wa.me/50765807676?text=Hola%2C%20me%20interesa%20m%C3%A1s%20informaci%C3%B3n%20sobre%20el%20Centro%20Infantil%20Caipi.',
  address: 'Panamá',
  rating: 4.5,

  hours: [
    { day: 'Lunes – Viernes', time: '7:00 a.m. – 5:45 p.m.' },
    { day: 'Sábado', time: 'Cerrado' },
    { day: 'Domingo', time: 'Cerrado' },
  ],

  services: [
    {
      icon: '🍼',
      title: 'Cuidado Diurno',
      desc: 'Atención especializada para bebés y niños pequeños con supervisión constante y cariñosa durante todo el día.',
    },
    {
      icon: '🧠',
      title: 'Estimulación Temprana',
      desc: 'Actividades diseñadas para potenciar el desarrollo cognitivo, motor y emocional de cada niño según su etapa.',
    },
    {
      icon: '🎨',
      title: 'Actividades Lúdicas',
      desc: 'Juegos, arte y exploración creativa que despiertan la curiosidad y el pensamiento en cada pequeño.',
    },
    {
      icon: '📚',
      title: 'Acompañamiento Pedagógico',
      desc: 'Guía educativa adaptada a las necesidades individuales de cada niño para un desarrollo integral y significativo.',
    },
    {
      icon: '🥗',
      title: 'Alimentación Balanceada',
      desc: 'Meriendas nutritivas y saludables que acompañan el crecimiento y la energía de los niños durante su jornada.',
    },
    {
      icon: '🛡️',
      title: 'Ambiente Seguro',
      desc: 'Instalaciones supervisadas, limpias y adaptadas para que los padres estén tranquilos mientras trabajan.',
    },
  ],

  steps: [
    {
      num: '01',
      title: 'El primer paso',
      desc: 'Con amor y paciencia, recibimos a cada niño en un ambiente cálido donde se siente seguro desde el primer día.',
    },
    {
      num: '02',
      title: 'Explorar y descubrir',
      desc: 'Actividades lúdicas y creativas que despiertan la curiosidad y el aprendizaje de manera natural y divertida.',
    },
    {
      num: '03',
      title: 'Crecer con confianza',
      desc: 'Cada logro se celebra. Acompañamos el desarrollo con refuerzo positivo y comunicación constante con la familia.',
    },
    {
      num: '04',
      title: 'Listos para el mundo',
      desc: 'Niños seguros, felices y con habilidades sólidas para enfrentar los retos del jardín y la vida.',
    },
  ],

  reviews: [
    {
      name: 'Enilsa Sánchez',
      stars: 5,
      text: '¡Excelente experiencia! Mi hija llegó nerviosa el primer día y a la semana ya no quería irse. El equipo es increíble.',
      initial: 'E',
    },
    {
      name: 'Alejandro Vivas',
      stars: 5,
      text: 'Excelente atención. Se nota que los cuidan con mucho amor. Me siento tranquilo dejando a mi hijo aquí cada mañana.',
      initial: 'A',
    },
    {
      name: 'Alejandra Camejo',
      stars: 5,
      text: '¡Los mejores! El ambiente es muy acogedor y los niños están siempre felices y bien atendidos. ¡100% recomendado!',
      initial: 'A',
    },
  ],

  faqs: [
    {
      q: '¿Qué edades atienden?',
      a: 'Atendemos a bebés y niños desde 0 hasta 5 años de edad.',
    },
    {
      q: '¿Cuál es el horario de atención?',
      a: 'Atendemos de lunes a viernes de 7:00 a.m. a 5:45 p.m. Los fines de semana estamos cerrados.',
    },
    {
      q: '¿Cómo puedo inscribir a mi hijo?',
      a: 'Escríbenos por WhatsApp o llámanos al 6580-7676 para agendar una visita y conocer el espacio.',
    },
    {
      q: '¿Ofrecen alimentación?',
      a: 'Sí, ofrecemos meriendas nutritivas durante la jornada. Contáctanos para conocer el menú y las opciones.',
    },
    {
      q: '¿El ambiente es seguro para los niños?',
      a: 'Absolutamente. Nuestras instalaciones están supervisadas, limpias y adaptadas para la seguridad de cada niño.',
    },
  ],

  images: {
    hero: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1600&q=80',
    about: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=1200&q=80',
    cta: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?w=1200&q=80',
    reviewsBg: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1200&q=80',
    local: '/maps_photo_1.jpg',
  },
}

export default siteConfig
