import { Printer, Palette, BookOpen } from 'lucide-react'

const services = [
  {
    num: '01',
    icon: Printer,
    title: 'Druckproduktion',
    text: 'Präzision bis ins letzte Detail. Von Visitenkarten bis Großformatdruck — wir produzieren mit industrieller Qualität und handwerklicher Sorgfalt.',
    items: ['Offsetdruck & Digitaldruck', 'Großformat & Werbetechnik', 'Veredelungen (Lack, Prägung)', 'Buchbinderei & Weiterverarbeitung', 'Musterdrucke & Proof'],
  },
  {
    num: '02',
    icon: Palette,
    title: 'Grafikdesign',
    text: 'Visuelles Denken, das Marken formt. Wir entwickeln Identitäten, die in Erinnerung bleiben und Botschaften übermitteln, die wirken.',
    items: ['Markenidentität & Logo', 'Corporate Design Systeme', 'Verpackungsdesign', 'Editorial & Printlayouts', 'Digitale Assets & Web'],
  },
  {
    num: '03',
    icon: BookOpen,
    title: 'Verlagsservice',
    text: 'Von der Idee zum Buch. Wir begleiten Autoren, Unternehmen und Institutionen durch den gesamten Publikationsprozess — professionell und leidenschaftlich.',
    items: ['Buchgestaltung & Satz', 'Kataloge & Magazine', 'Lektorat & Korrektorat', 'ISBN & Distribution', 'E-Book Konvertierung'],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-[#111111] py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-20 mb-20 items-end">
          <div>
            <p className="mb-6 flex items-center gap-4 font-mono text-[0.65rem] tracking-[0.22em] uppercase text-[#C8A96E]">
              <span className="inline-block h-px w-8 bg-[#C8A96E]" />
              Leistungen
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.1] text-white lg:text-5xl">
              Drei Disziplinen,<br />
              <em className="italic text-[#C8A96E]">eine Vision</em>
            </h2>
          </div>
          <p className="text-base leading-[1.8] text-[#888888] max-w-sm">
            Von der ersten Idee bis zum fertigen Produkt bieten wir alles aus einer Hand — mit dem Anspruch, dass jedes Ergebnis für sich spricht.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-0.5 md:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon
            return (
              <div
                key={s.num}
                className="group relative bg-[#161616] p-14 overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                {/* Top border animation */}
                <div className="absolute top-0 left-0 h-0.5 w-0 bg-gradient-to-r from-transparent via-[#C8A96E] to-transparent transition-all duration-500 group-hover:w-full" />

                <div className="font-mono text-[0.64rem] tracking-[0.2em] text-[#555555] mb-10">{s.num}</div>
                <Icon className="mb-8 size-12 text-[#C8A96E]" strokeWidth={1.2} />
                <h3 className="font-serif text-2xl font-normal leading-snug text-white mb-4">{s.title}</h3>
                <p className="text-sm leading-[1.75] text-[#888888] mb-10">{s.text}</p>
                <ul className="space-y-2.5">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 font-mono text-[0.68rem] tracking-[0.1em] uppercase text-[#555555] transition-colors duration-200 group-hover:text-[#888888]">
                      <span className="inline-block h-px w-4 bg-[#C8A96E] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
