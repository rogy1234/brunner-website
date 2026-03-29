import { HeroSection }        from '@/components/blocks/hero-section'
import { ServicesSection }    from '@/components/blocks/services-section'
import { PortfolioSection }   from '@/components/blocks/portfolio-section'
import { ProcessSection }     from '@/components/blocks/process-section'
import { AboutSection }       from '@/components/blocks/about-section'
import { TestimonialsSection } from '@/components/blocks/testimonials-section'
import { ContactSection }     from '@/components/blocks/contact-section'
import { Footer }             from '@/components/blocks/footer'

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Stats Bar */}
      <div className="grid grid-cols-2 border-t border-b border-[#242424] md:grid-cols-4">
        {[
          { num: '16', sup: '+', label: 'Jahre Erfahrung' },
          { num: '840', sup: '+', label: 'Projekte realisiert' },
          { num: '320', sup: '+', label: 'Zufriedene Kunden' },
          { num: '12', sup: '×', label: 'Auszeichnungen' },
        ].map((s, i) => (
          <div
            key={s.label}
            className={`relative px-10 py-10 ${i < 3 ? 'border-r border-[#242424]' : ''} group overflow-hidden`}>
            <div className="absolute bottom-0 left-0 h-px w-0 bg-[#C8A96E] transition-all duration-500 group-hover:w-full" />
            <div className="font-serif text-4xl font-semibold leading-none text-white">
              {s.num}<sup className="text-base text-[#C8A96E]">{s.sup}</sup>
            </div>
            <div className="mt-2.5 font-mono text-[0.65rem] tracking-[0.16em] uppercase text-[#555555]">{s.label}</div>
          </div>
        ))}
      </div>

      <ServicesSection />
      <PortfolioSection />
      <ProcessSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </>
  )
}
