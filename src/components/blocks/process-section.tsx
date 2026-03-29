const steps = [
  { num: '01', title: 'Briefing & Analyse',       text: 'Wir hören zu, stellen die richtigen Fragen und verstehen Ihr Ziel, Ihre Zielgruppe und Ihren Kontext vollständig.' },
  { num: '02', title: 'Konzept & Strategie',       text: 'Aus Ihrer Vision entwickeln wir ein klares Konzept — mit Moodboards, Typografieauswahl und Farbkonzept.' },
  { num: '03', title: 'Design & Gestaltung',       text: 'Unsere Designer setzen das Konzept um — druckfertig, pixelgenau und bis ins letzte Detail verfeinert.' },
  { num: '04', title: 'Freigabe & Produktion',     text: 'Nach Ihrer Freigabe gehen wir in die Produktion — mit Qualitätssicherung auf jedem Schritt.' },
  { num: '05', title: 'Auslieferung & Betreuung', text: 'Termingerechte Lieferung. Und auch danach sind wir für Sie da — für Anpassungen, Nachdrucke und neue Ideen.' },
]

export function ProcessSection() {
  return (
    <section id="process" className="bg-[#111111] py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-start">

          {/* Left: heading + circle visual */}
          <div>
            <p className="mb-6 flex items-center gap-4 font-mono text-[0.65rem] tracking-[0.22em] uppercase text-[#C8A96E]">
              <span className="inline-block h-px w-8 bg-[#C8A96E]" />
              Prozess
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.1] text-white lg:text-5xl mb-16">
              Wie wir<br />
              <em className="italic text-[#C8A96E]">arbeiten</em>
            </h2>

            {/* Circle visual */}
            <div className="relative hidden lg:flex items-center justify-center" style={{ height: 360, width: 360 }}>
              <div className="absolute inset-0 rounded-full border border-[#242424]" />
              <div
                className="absolute rounded-full border border-[#C8A96E]/20"
                style={{ inset: 28, animation: 'spin-slow 30s linear infinite' }}
              />
              <div className="text-center">
                <div className="font-serif text-8xl font-light text-[#C8A96E]/10 leading-none">05</div>
                <div className="font-mono text-[0.64rem] tracking-[0.2em] uppercase text-[#555555] mt-2">Schritte</div>
              </div>
            </div>
          </div>

          {/* Right: steps */}
          <div className="divide-y divide-[#242424] border-t border-[#242424]">
            {steps.map((s) => (
              <div
                key={s.num}
                className="group flex gap-8 py-9 transition-all duration-300 hover:pl-4">
                <span className="font-mono text-[0.65rem] tracking-[0.1em] text-[#C8A96E]/60 flex-shrink-0 pt-1 w-7">{s.num}</span>
                <div>
                  <h3 className="font-serif text-xl font-normal text-white mb-2">{s.title}</h3>
                  <p className="text-sm leading-[1.7] text-[#555555]">{s.text}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  )
}
