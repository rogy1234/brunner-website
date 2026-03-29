'use client'

import { useState } from 'react'

const filters = ['Alle', 'Druck', 'Design', 'Verlag'] as const
type Filter = typeof filters[number]

const works = [
  { cat: 'Design', title: 'Merkur Architekten — Komplettes Corporate Design System', span: 'lg:col-span-7 lg:row-span-2', bg: 'from-[#1a1a1a] via-[#2a2010] to-[#1a1208]', label: 'Brand Identity', size: 'min-h-[480px]' },
  { cat: 'Verlag', title: 'Stadtgeschichte München — Bildbandgestaltung',            span: 'lg:col-span-5',             bg: 'from-[#0e1520] to-[#162030]',               label: 'Verlag',         size: '' },
  { cat: 'Druck',  title: 'Rosenfels Weingut — Etiketten & Kartonage',              span: 'lg:col-span-5',             bg: 'from-[#1a0e0e] to-[#2a1010]',               label: 'Premium Druck',  size: '' },
  { cat: 'Design', title: 'Grünwald Klinik — Markenidentität',                      span: 'lg:col-span-4',             bg: 'from-[#0e1a0e] to-[#101e10]',               label: 'Logo Design',    size: '' },
  { cat: 'Druck',  title: 'BMW Messe — Messesystem 360°',                           span: 'lg:col-span-4',             bg: 'from-[#1a1020] to-[#150e1a]',               label: 'Großformat',     size: '' },
  { cat: 'Verlag', title: 'Perspektive — Jahresmagazin Kunsthaus',                  span: 'lg:col-span-4',             bg: 'from-[#1a1510] to-[#201a0c]',               label: 'Editorial',      size: '' },
]

export function PortfolioSection() {
  const [active, setActive] = useState<Filter>('Alle')

  const visible = works.filter((w) => active === 'Alle' || w.cat === active)

  return (
    <section id="portfolio" className="bg-[#080808] py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="mb-6 flex items-center gap-4 font-mono text-[0.65rem] tracking-[0.22em] uppercase text-[#C8A96E]">
              <span className="inline-block h-px w-8 bg-[#C8A96E]" />
              Portfolio
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.1] text-white lg:text-5xl">
              Ausgewählte<br />
              <em className="italic text-[#C8A96E]">Arbeiten</em>
            </h2>
          </div>
          <a
            href="#contact"
            className="hidden font-mono text-[0.68rem] tracking-[0.14em] uppercase text-[#C8A96E] border-b border-[#C8A96E] pb-0.5 hover:text-[#E2C990] hover:border-[#E2C990] transition-colors md:block">
            Alle Projekte anfragen →
          </a>
        </div>

        {/* Filters */}
        <div className="flex gap-1 mb-12" role="group" aria-label="Portfolio-Filter">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`font-mono text-[0.64rem] tracking-[0.14em] uppercase px-5 py-2.5 border transition-all duration-200 ${
                active === f
                  ? 'border-[#C8A96E] text-[#C8A96E] bg-[#C8A96E]/5'
                  : 'border-[#242424] text-[#555555] hover:border-[#C8A96E]/50 hover:text-[#C8A96E]/70'
              }`}>
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {visible.map((w) => (
            <div
              key={w.title}
              className={`group relative overflow-hidden bg-[#161616] ${w.span}`}>
              <div className={`relative w-full aspect-[4/3] bg-gradient-to-br ${w.bg} flex items-center justify-center ${w.size}`}>
                <span className="font-serif text-6xl font-light italic text-[#C8A96E]/10 select-none">
                  {w.label.charAt(0)}
                </span>
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/40 to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-mono text-[0.62rem] tracking-[0.18em] uppercase text-[#C8A96E] mb-2">{w.label}</span>
                <h3 className="font-serif text-xl font-light text-white leading-snug">{w.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
