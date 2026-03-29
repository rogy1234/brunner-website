const testimonials = [
  {
    initials: 'MK',
    quote: 'Bunner hat unsere Unternehmensidentität komplett neu gedacht. Das Ergebnis übertrifft alles, was wir uns vorgestellt hatten — professionell, eigenständig und absolut zeitlos.',
    name: 'Markus Kellner',
    role: 'CEO · Kellner Immobilien GmbH',
  },
  {
    initials: 'SR',
    quote: 'Der Bildband ist einfach wunderschön geworden. Vom Layout bis zum Druck — jede Seite ein Genuss. Wir bekommen bis heute Komplimente von unseren Lesern.',
    name: 'Sabine Reimer',
    role: 'Leiterin · Kunsthaus Schwabing',
  },
  {
    initials: 'FW',
    quote: 'Schnell, verlässlich und immer einen Schritt voraus. Bunner versteht unsere Branche und liefert — auch unter Zeitdruck — auf höchstem Niveau.',
    name: 'Florian Wick',
    role: 'Marketingleiter · AutoGroup Bayern',
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#111111] border-t border-[#242424] py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-6 flex items-center gap-4 font-mono text-[0.65rem] tracking-[0.22em] uppercase text-[#C8A96E]">
          <span className="inline-block h-px w-8 bg-[#C8A96E]" />
          Kundenstimmen
        </p>
        <h2 className="font-serif text-4xl font-light leading-[1.1] text-white lg:text-5xl mb-16">
          Was unsere <em className="italic text-[#C8A96E]">Kunden sagen</em>
        </h2>

        <div className="grid grid-cols-1 gap-0.5 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="relative bg-[#161616] px-10 py-12">
              {/* Opening quote */}
              <span
                className="absolute top-6 left-9 font-serif text-8xl leading-none"
                style={{ color: 'rgba(200,169,110,0.12)' }}
                aria-hidden>
                &ldquo;
              </span>
              <p className="relative font-serif text-lg italic leading-[1.75] text-[#F2EDE4] mb-8 pt-6">
                {t.quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex size-11 items-center justify-center rounded-full border border-[#242424] font-serif text-base text-[#C8A96E]">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{t.name}</div>
                  <div className="font-mono text-[0.62rem] tracking-[0.12em] uppercase text-[#555555] mt-0.5">
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
