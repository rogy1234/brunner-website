'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { MapPin, Phone, Mail } from 'lucide-react'

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const btn = (e.currentTarget.querySelector('[type=submit]') as HTMLButtonElement)
    btn.disabled = true
    btn.textContent = 'Wird gesendet …'
    setTimeout(() => setSubmitted(true), 1200)
  }

  return (
    <section id="contact" className="bg-[#080808] py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">

          {/* Info */}
          <div>
            <p className="mb-6 flex items-center gap-4 font-mono text-[0.65rem] tracking-[0.22em] uppercase text-[#C8A96E]">
              <span className="inline-block h-px w-8 bg-[#C8A96E]" />
              Kontakt
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.1] text-white lg:text-5xl mb-8">
              Lassen Sie uns<br />
              <em className="italic text-[#C8A96E]">sprechen</em>
            </h2>
            <p className="text-base leading-[1.8] text-[#888888] mb-14 max-w-sm">
              Haben Sie eine Idee, ein Projekt oder einfach eine Frage? Wir sind gespannt auf Ihr Vorhaben und melden uns innerhalb von 24 Stunden.
            </p>

            <div className="space-y-6">
              {[
                { icon: MapPin, label: 'Adresse', val: 'Maximilianstraße 42, 80539 München' },
                { icon: Phone, label: 'Telefon', val: '+49 (0)89 12 34 56 78' },
                { icon: Mail,  label: 'E-Mail',  val: 'hallo@bunner-agentur.de' },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="flex items-start gap-5">
                  <div className="flex size-10 flex-shrink-0 items-center justify-center border border-[#242424] text-[#C8A96E]">
                    <Icon className="size-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="font-mono text-[0.62rem] tracking-[0.16em] uppercase text-[#555555] mb-1">{label}</div>
                    <div className="text-sm text-[#F2EDE4]">{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          {submitted ? (
            <div className="flex flex-col items-start justify-center gap-4">
              <div className="text-4xl font-serif text-[#C8A96E]">✓</div>
              <h3 className="font-serif text-2xl text-white">Anfrage erhalten</h3>
              <p className="text-[#888888]">Wir melden uns innerhalb von 24 Stunden bei Ihnen.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="fname" className="font-mono text-[0.62rem] tracking-[0.14em] uppercase text-[#555555]">
                    Vorname <span className="text-[#C8A96E]" aria-label="Pflichtfeld">*</span>
                  </label>
                  <input id="fname" name="fname" type="text" placeholder="Thomas" required autoComplete="given-name"
                    className="h-12 border border-[#242424] bg-[#161616] px-4 text-sm text-[#F2EDE4] placeholder:text-[#555555] outline-none focus:border-[#C8A96E]/40 transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="lname" className="font-mono text-[0.62rem] tracking-[0.14em] uppercase text-[#555555]">
                    Nachname <span className="text-[#C8A96E]" aria-label="Pflichtfeld">*</span>
                  </label>
                  <input id="lname" name="lname" type="text" placeholder="Müller" required autoComplete="family-name"
                    className="h-12 border border-[#242424] bg-[#161616] px-4 text-sm text-[#F2EDE4] placeholder:text-[#555555] outline-none focus:border-[#C8A96E]/40 transition-colors" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-mono text-[0.62rem] tracking-[0.14em] uppercase text-[#555555]">
                  E-Mail <span className="text-[#C8A96E]" aria-label="Pflichtfeld">*</span>
                </label>
                <input id="email" name="email" type="email" placeholder="thomas@firma.de" required autoComplete="email"
                  className="h-12 border border-[#242424] bg-[#161616] px-4 text-sm text-[#F2EDE4] placeholder:text-[#555555] outline-none focus:border-[#C8A96E]/40 transition-colors" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="service" className="font-mono text-[0.62rem] tracking-[0.14em] uppercase text-[#555555]">
                  Gewünschte Leistung
                </label>
                <select id="service" name="service"
                  className="h-12 border border-[#242424] bg-[#161616] px-4 text-sm text-[#888888] outline-none focus:border-[#C8A96E]/40 transition-colors appearance-none">
                  <option value="" disabled>Bitte wählen …</option>
                  <option value="druck">Druckproduktion</option>
                  <option value="design">Grafikdesign &amp; Branding</option>
                  <option value="verlag">Verlagsservice</option>
                  <option value="kombi">Kombination mehrerer Leistungen</option>
                  <option value="other">Sonstiges</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-mono text-[0.62rem] tracking-[0.14em] uppercase text-[#555555]">
                  Ihre Nachricht <span className="text-[#C8A96E]" aria-label="Pflichtfeld">*</span>
                </label>
                <textarea id="message" name="message" required rows={5} placeholder="Erzählen Sie uns von Ihrem Projekt …"
                  className="resize-y border border-[#242424] bg-[#161616] px-4 py-3 text-sm text-[#F2EDE4] placeholder:text-[#555555] outline-none focus:border-[#C8A96E]/40 transition-colors min-h-[140px]" />
              </div>

              <Button
                type="submit"
                className="self-start rounded-none bg-[#C8A96E] text-[#080808] font-mono text-[0.75rem] tracking-[0.12em] uppercase font-bold hover:bg-[#E2C990] h-12 px-10 transition-colors duration-200">
                Anfrage absenden
              </Button>
            </form>
          )}

        </div>
      </div>
    </section>
  )
}
