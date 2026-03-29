import Link from 'next/link'
import { Share2, ExternalLink } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-[#242424]">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 pb-16 border-b border-[#242424]">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="font-serif text-2xl font-bold text-white mb-4">
              BUNNER<span className="text-[#C8A96E]">.</span>
            </div>
            <p className="text-sm leading-[1.7] text-[#555555] max-w-xs mb-8">
              Druck · Design · Verlag — Meisterwerke auf Papier und Pixel seit 2008.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Share2,      label: 'Instagram' },
                { icon: ExternalLink, label: 'LinkedIn'  },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex size-9 items-center justify-center border border-[#242424] text-[#555555] hover:border-[#C8A96E] hover:text-[#C8A96E] transition-colors duration-200">
                  <Icon className="size-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <div className="font-mono text-[0.64rem] tracking-[0.18em] uppercase text-[#C8A96E] mb-6">Leistungen</div>
            <ul className="space-y-3">
              {['Druckproduktion', 'Grafikdesign', 'Verlagsservice', 'Veredelungen', 'Großformat'].map((item) => (
                <li key={item}>
                  <Link href="#services" className="text-sm text-[#555555] hover:text-[#F2EDE4] transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[0.64rem] tracking-[0.18em] uppercase text-[#C8A96E] mb-6">Agentur</div>
            <ul className="space-y-3">
              {[
                { label: 'Über uns',    href: '#about' },
                { label: 'Prozess',     href: '#process' },
                { label: 'Portfolio',   href: '#portfolio' },
                { label: 'Referenzen', href: '#testimonials' },
                { label: 'Kontakt',     href: '#contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-[#555555] hover:text-[#F2EDE4] transition-colors duration-200">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 md:flex-row">
          <span className="font-mono text-[0.64rem] tracking-[0.1em] text-[#555555]">
            © 2025 Bunner GmbH · Alle Rechte vorbehalten
          </span>
          <nav className="flex gap-8" aria-label="Rechtliche Links">
            {['Impressum', 'Datenschutz', 'AGB'].map((item) => (
              <a key={item} href="#" className="font-mono text-[0.64rem] tracking-[0.1em] uppercase text-[#555555] hover:text-[#888888] transition-colors duration-200">
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
