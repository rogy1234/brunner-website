const values = [
  { title: 'Qualität',     text: 'Kompromisslose Standards bei jedem Auftrag — unabhängig von Größe oder Budget.' },
  { title: 'Partnerschaft', text: 'Wir denken mit. Langfristige Beziehungen statt einmaliger Transaktionen.' },
  { title: 'Handwerk',     text: 'Tradition trifft Technologie. Druck ist für uns ein Handwerk mit Geschichte.' },
  { title: 'Innovation',   text: 'Neue Technologien und Verfahren eingesetzt, wo sie wirklich einen Unterschied machen.' },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-[#080808] py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">

          {/* Visual */}
          <div className="relative">
            <div className="relative aspect-[3/4] bg-[#161616] overflow-hidden">
              {/* Big decorative letter */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="font-serif font-bold italic select-none"
                  style={{ fontSize: '22rem', lineHeight: 1, color: 'rgba(200,169,110,0.05)', letterSpacing: '-0.05em' }}
                  aria-hidden>
                  B
                </span>
              </div>
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 to-transparent" />
            </div>

            {/* Gold badge */}
            <div className="absolute -bottom-5 -right-5 bg-[#C8A96E] p-7 text-[#080808]">
              <span className="font-serif text-4xl font-bold leading-none block">2008</span>
              <span className="font-mono text-[0.6rem] tracking-[0.14em] uppercase block mt-1 opacity-80">Gegründet</span>
            </div>

            {/* Border deco */}
            <div className="absolute top-5 left-5 right-[-20px] bottom-[-20px] border border-[#242424] -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="mb-6 flex items-center gap-4 font-mono text-[0.65rem] tracking-[0.22em] uppercase text-[#C8A96E]">
              <span className="inline-block h-px w-8 bg-[#C8A96E]" />
              Über uns
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.1] text-white lg:text-5xl mb-8">
              Mehr als eine<br />
              <em className="italic text-[#C8A96E]">Agentur</em>
            </h2>

            <p className="text-base leading-[1.85] text-[#888888] mb-6">
              <strong className="text-[#F2EDE4] font-medium">Bunner wurde 2008 von Thomas und Lena Brunner gegründet</strong> — mit der Überzeugung, dass gutes Design nicht nur schön aussieht, sondern Botschaften trägt, Vertrauen schafft und Marken unvergesslich macht.
            </p>
            <p className="text-base leading-[1.85] text-[#888888] mb-12">
              Was als kleines Druckstudio in München begann, ist heute eine vollintegrierte Agentur für Druck, Design und Verlag mit einem Team aus 24 Spezialisten.
            </p>

            <div className="grid grid-cols-2 gap-5">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="border border-[#242424] p-6 hover:border-[#C8A96E]/30 transition-colors duration-200">
                  <h4 className="font-serif text-lg text-white mb-2">{v.title}</h4>
                  <p className="text-sm leading-[1.6] text-[#555555]">{v.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
