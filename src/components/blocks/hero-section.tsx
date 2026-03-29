'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Mail, Menu, SendHorizonal, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const menuItems = [
  { name: 'Leistungen', href: '#services' },
  { name: 'Portfolio',  href: '#portfolio' },
  { name: 'Prozess',    href: '#process' },
  { name: 'Über uns',   href: '#about' },
]

export function HeroSection() {
  const [menuState, setMenuState] = useState(false)

  return (
    <>
      {/* ── Navigation ─────────────────────────────────────── */}
      <header>
        <nav
          data-state={menuState ? 'active' : undefined}
          className="group fixed z-20 w-full border-b border-dashed border-[#242424] bg-[#080808]/90 backdrop-blur">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-wrap items-center justify-between gap-6 py-4 lg:gap-0 lg:py-5">

              {/* Logo */}
              <div className="flex w-full justify-between lg:w-auto">
                <Link href="/" aria-label="Bunner — Startseite" className="flex items-center">
                  <span className="font-serif text-2xl font-bold tracking-widest text-white">
                    BUNNER<span className="text-[#C8A96E]">.</span>
                  </span>
                </Link>

                <button
                  onClick={() => setMenuState(!menuState)}
                  aria-label={menuState ? 'Menü schließen' : 'Menü öffnen'}
                  className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden">
                  <Menu className="group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200 text-[#F2EDE4]" />
                  <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200 text-[#F2EDE4]" />
                </button>
              </div>

              {/* Links */}
              <div className="group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-2xl border border-[#242424] bg-[#111111] p-6 shadow-2xl md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
                <div className="lg:pr-4">
                  <ul className="space-y-6 text-base lg:flex lg:gap-8 lg:space-y-0 lg:text-sm">
                    {menuItems.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-[#888888] hover:text-[#F2EDE4] transition-colors duration-150">
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit lg:border-l lg:border-[#242424] lg:pl-6">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-[#C8A96E] text-[#C8A96E] bg-transparent hover:bg-[#C8A96E] hover:text-[#080808] rounded-none font-mono text-[0.7rem] tracking-widest uppercase">
                    <Link href="#portfolio">Portfolio</Link>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    className="bg-[#C8A96E] text-[#080808] hover:bg-[#E2C990] rounded-none font-mono text-[0.7rem] tracking-widest uppercase font-bold">
                    <Link href="#contact">Anfrage</Link>
                  </Button>
                </div>
              </div>

            </div>
          </div>
        </nav>
      </header>

      {/* ── Hero ───────────────────────────────────────────── */}
      <main>
        <section className="overflow-hidden bg-[#080808]">
          <div className="relative mx-auto max-w-6xl px-6 pt-36 pb-28 lg:pt-32 lg:pb-24">
            <div className="lg:flex lg:items-center lg:gap-16">

              {/* Left: Content */}
              <div className="relative z-10 mx-auto max-w-xl text-center lg:ml-0 lg:w-1/2 lg:text-left">

                {/* Badge */}
                <Link
                  href="#services"
                  className="mx-auto mb-10 flex w-fit items-center gap-2 rounded-full border border-[#242424] bg-[#111111] px-1 py-1 pr-3 lg:ml-0 hover:border-[#C8A96E]/40 transition-colors">
                  <span className="rounded-full bg-[#C8A96E]/10 px-3 py-1 font-mono text-[0.65rem] tracking-wider text-[#C8A96E] uppercase">
                    Neu
                  </span>
                  <span className="font-mono text-[0.72rem] text-[#888888] tracking-wide">
                    Verlags-Service 2025
                  </span>
                  <span className="mx-1 block h-3 w-px bg-[#242424]" />
                  <ArrowRight className="size-3.5 text-[#888888]" />
                </Link>

                {/* Headline */}
                <h1 className="font-serif text-balance text-5xl font-light leading-[1.05] tracking-tight text-white md:text-6xl xl:text-7xl">
                  Meisterwerk<br />
                  auf{' '}
                  <em className="font-serif font-light italic text-[#C8A96E]">Papier</em>
                  <br />und Pixel
                </h1>

                <p className="mt-8 text-base leading-[1.8] text-[#888888] max-w-md lg:max-w-none">
                  Bunner steht für Handwerkskunst im Druck, visionäres Design und verlegerische
                  Exzellenz — wo Ideen zu unvergesslichen Erscheinungen werden.
                </p>

                <div>
                  {/* Email form */}
                  <form
                    onSubmit={(e) => e.preventDefault()}
                    className="mx-auto my-10 max-w-sm lg:my-12 lg:ml-0 lg:mr-auto">
                    <div className="relative grid grid-cols-[1fr_auto] items-center rounded-2xl border border-[#242424] bg-[#111111] pr-1 shadow shadow-black/30 focus-within:border-[#C8A96E]/40 transition-colors">
                      <Mail className="pointer-events-none absolute inset-y-0 left-5 my-auto size-4 text-[#555555]" />
                      <input
                        placeholder="Ihre E-Mail-Adresse"
                        className="h-14 w-full bg-transparent pl-12 text-sm text-[#F2EDE4] placeholder:text-[#555555] focus:outline-none"
                        type="email"
                        aria-label="E-Mail-Adresse"
                      />
                      <div className="md:pr-1.5 lg:pr-0">
                        <Button
                          aria-label="Anfrage absenden"
                          className="bg-[#C8A96E] text-[#080808] hover:bg-[#E2C990] rounded-xl font-bold font-mono text-[0.7rem] tracking-wider uppercase">
                          <span className="hidden md:block">Projekt starten</span>
                          <SendHorizonal className="relative mx-auto size-4 md:hidden" strokeWidth={2} />
                        </Button>
                      </div>
                    </div>
                  </form>

                  {/* Feature list */}
                  <ul className="space-y-2.5 text-left">
                    {['16+ Jahre Erfahrung', 'Premium Druckqualität', '100% aus einer Hand'].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 font-mono text-[0.72rem] tracking-[0.1em] uppercase text-[#888888]">
                        <span className="inline-block h-px w-4 bg-[#C8A96E] flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Visual */}
              <div className="relative mt-16 hidden lg:mt-0 lg:block lg:w-1/2">
                {/* Decorative geometric art */}
                <div className="relative flex items-center justify-center" style={{ height: 520 }}>
                  {/* Outer ring */}
                  <div className="absolute inset-0 rounded-full border border-[#242424]" style={{ margin: 20 }} />
                  {/* Spinning gold ring */}
                  <div
                    className="absolute rounded-full border border-[#C8A96E]/20"
                    style={{ inset: 50, animation: 'spin 40s linear infinite' }}
                  />
                  {/* Radial glow */}
                  <div
                    className="absolute rounded-full"
                    style={{
                      inset: 60,
                      background: 'radial-gradient(circle at 40% 40%, rgba(200,169,110,0.12) 0%, rgba(200,169,110,0.04) 50%, transparent 70%)',
                      animation: 'breathe 8s ease-in-out infinite',
                    }}
                  />
                  {/* Large typographic B */}
                  <span
                    className="font-serif font-bold italic select-none"
                    style={{
                      fontSize: '18rem',
                      lineHeight: 1,
                      color: 'rgba(200,169,110,0.06)',
                      letterSpacing: '-0.05em',
                    }}
                    aria-hidden>
                    B
                  </span>
                  {/* Stats floating card */}
                  <div className="absolute bottom-12 right-8 border border-[#242424] bg-[#111111] p-5">
                    <div className="font-serif text-3xl font-semibold text-white leading-none">840<sup className="text-sm text-[#C8A96E]">+</sup></div>
                    <div className="mt-1.5 font-mono text-[0.6rem] tracking-[0.18em] uppercase text-[#555555]">Projekte realisiert</div>
                  </div>
                  {/* Second floating card */}
                  <div className="absolute top-16 right-6 border border-[#242424] bg-[#111111] p-4">
                    <div className="font-serif text-2xl font-semibold text-white leading-none">16<sup className="text-sm text-[#C8A96E]">+</sup></div>
                    <div className="mt-1 font-mono text-[0.6rem] tracking-[0.16em] uppercase text-[#555555]">Jahre Erfahrung</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
      `}</style>
    </>
  )
}
