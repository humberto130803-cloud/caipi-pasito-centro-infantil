import siteConfig from '../siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#1A2550] text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <h3
              className="text-2xl text-[#FFD93D] mb-3"
              style={{ fontFamily: 'Fredoka One, sans-serif' }}
            >
              Caipi Pasito a Pasito
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Centro infantil en Panamá donde cada niño crece a su propio ritmo con amor, paciencia y dedicación.
            </p>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#1aad52] transition-colors"
            >
              <span>💬</span> WhatsApp
            </a>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">
              Navegación
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Inicio', href: '#inicio' },
                { label: 'Nosotros', href: '#nosotros' },
                { label: 'Servicios', href: '#servicios' },
                { label: 'Reseñas', href: '#resenas' },
                { label: 'Horario', href: '#horario' },
                { label: 'Preguntas frecuentes', href: '#faq' },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/60 hover:text-[#FFD93D] transition-colors text-sm"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wide">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-white/60">
                <span>📍</span>
                <span>Panamá, Ciudad de Panamá</span>
              </li>
              <li className="flex items-start gap-2 text-white/60">
                <span>📞</span>
                <a href={`tel:${siteConfig.phone}`} className="hover:text-[#FFD93D] transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/60">
                <span>🕐</span>
                <span>Lun–Vie: 7:00 a.m. – 5:45 p.m.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {year} Caipi Pasito a Pasito Centro Infantil. Todos los derechos reservados.</p>
          <p>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FFD93D] hover:text-[#FFC200] transition-colors font-medium"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
