'use client'

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const cafes = [
  {
    name: 'Anthracite Coffee',
    location: 'Hapjeong, Seoul',
    desc: 'A converted factory turned specialty roastery. Industrial arches, raw concrete, and the finest single-origin brews.',
    specialty: 'Single-Origin Pour-Over',
    vibe: 'Industrial · Artisan',
    rating: 4.9,
    drinks: ['Ethiopia Yirgacheffe', 'Colombia Huila', 'Cold Brew Tower'],
    hours: '10:00 — 22:00',
    since: '2009',
  },
  {
    name: 'Café Bora',
    location: 'Insadong, Seoul',
    desc: 'Famous for its inky purple soft-serve and traditional Korean teas. A harmony of past and present in a Hanok setting.',
    specialty: 'Purple Soft-Serve Latte',
    vibe: 'Traditional · Aesthetic',
    rating: 4.8,
    drinks: ['Butterfly Pea Latte', 'Dalgona Matcha', 'Sikhye'],
    hours: '11:00 — 21:00',
    since: '2016',
  },
  {
    name: 'Fritz Coffee Company',
    location: 'Mapo-gu, Seoul',
    desc: 'One of Seoul\'s most beloved independent roasters. Sourdough bread and specialty coffee in a warm, community-driven space.',
    specialty: 'Seasonal Blend Espresso',
    vibe: 'Cozy · Community',
    rating: 4.9,
    drinks: ['Fritz House Blend', 'Cortado', 'Seasonal Filter'],
    hours: '08:00 — 20:00',
    since: '2014',
  },
  {
    name: 'Osulloc Tea House',
    location: 'Jeju Island',
    desc: 'Surrounded by rolling green tea fields on the slopes of Hallasan. The purest expression of Jeju\'s terroir.',
    specialty: 'Jeju Green Tea Ceremony',
    vibe: 'Serene · Nature',
    rating: 4.9,
    drinks: ['Osulloc Green Tea', 'Barley Tea Latte', 'Jeju Citrus Blend'],
    hours: '09:00 — 18:00',
    since: '1979',
  },
]

function SteamAnimation() {
  return (
    <svg width="200" height="120" viewBox="0 0 200 120" className="absolute bottom-full left-1/2 -translate-x-1/2 mb-0">
      <g opacity="0.6">
        <path className="steam-path-1" d="M70,100 Q65,80 72,60 Q78,40 70,20" stroke="#d4cfc8" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path className="steam-path-2" d="M100,100 Q93,78 100,56 Q107,34 98,12" stroke="#d4cfc8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path className="steam-path-3" d="M130,100 Q137,80 129,60 Q121,40 131,20" stroke="#d4cfc8" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function CoffeeCupSVG() {
  return (
    <div className="relative flex justify-center">
      <SteamAnimation />
      <svg width="220" height="200" viewBox="0 0 220 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Saucer */}
        <ellipse cx="110" cy="178" rx="80" ry="14" fill="#1a1510" stroke="#3a3028" strokeWidth="1.5" />
        <ellipse cx="110" cy="172" rx="65" ry="8" fill="#222018" />

        {/* Cup body */}
        <path d="M45 80 Q50 165 75 168 H145 Q170 165 175 80 Z" fill="#1a1510" stroke="#3a3028" strokeWidth="1.5" />

        {/* Coffee surface */}
        <ellipse cx="110" cy="82" rx="64" ry="12" fill="#2C1506" />
        {/* Latte art heart */}
        <path d="M110 92 Q100 78 88 80 Q78 82 82 92 Q86 102 110 116 Q134 102 138 92 Q142 82 132 80 Q120 78 110 92Z" fill="#6B3A1F" opacity="0.6" />
        <path d="M110 92 Q104 84 97 85 Q92 86 94 92 Q96 98 110 108 Q124 98 126 92 Q128 86 123 85 Q116 84 110 92Z" fill="#8B4A2F" opacity="0.4" />

        {/* Cup shine */}
        <path d="M60 100 Q58 130 65 150" stroke="rgba(255,255,255,0.07)" strokeWidth="8" strokeLinecap="round" fill="none" />

        {/* Cup rim */}
        <ellipse cx="110" cy="80" rx="65" ry="13" fill="#1e1a14" stroke="#3a3028" strokeWidth="1.5" />

        {/* Handle */}
        <path d="M175 100 Q205 100 205 130 Q205 160 175 155" stroke="#3a3028" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M175 108 Q197 108 197 130 Q197 152 175 148" stroke="#2a2520" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  )
}

function CafeCard({ cafe, index }: { cafe: typeof cafes[0], index: number }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className="cafe-card glass relative p-7 cursor-none hover:border-white/15 transition-all duration-500 group"
      style={{ transitionDelay: `${index * 0.07}s` }}
    >
      {/* Top */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="label-num text-cream/30 mb-1.5">{cafe.location}</div>
          <h3 className="font-display text-2xl font-light text-cream">{cafe.name}</h3>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="label-num text-gold">{cafe.rating} ★</span>
          <span className="label-num text-cream/30">est. {cafe.since}</span>
        </div>
      </div>

      <p className="text-cream/50 text-xs leading-relaxed font-body mb-5">{cafe.desc}</p>

      {/* Specialty */}
      <div className="flex items-center gap-3 p-3 bg-gold/5 border border-gold/20 mb-5">
        <span className="text-gold text-lg">☕</span>
        <div>
          <div className="label-num text-gold text-xs">Signature</div>
          <div className="text-cream/80 text-xs font-body mt-0.5">{cafe.specialty}</div>
        </div>
      </div>

      {/* Vibe & Hours row */}
      <div className="flex items-center justify-between mb-4">
        <span className="label-num text-cream/30">{cafe.vibe}</span>
        <span className="label-num text-cream/30">{cafe.hours}</span>
      </div>

      {/* Expand drinks */}
      <button
        className="cursor-none w-full flex items-center justify-between label-num text-cream/30 hover:text-neon transition-colors duration-200"
        onClick={() => setExpanded(!expanded)}
      >
        <span>Menu Highlights</span>
        <svg
          width="12" height="8" viewBox="0 0 12 8" fill="currentColor"
          className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
        >
          <path d="M1 1L6 7L11 1" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      </button>

      <div className={`overflow-hidden transition-all duration-500 ${expanded ? 'max-h-40 mt-4' : 'max-h-0'}`}>
        <ul className="flex flex-col gap-2">
          {cafe.drinks.map(d => (
            <li key={d} className="flex items-center gap-2 text-xs text-cream/50 font-body">
              <span className="w-1 h-1 rounded-full bg-neon/50" />
              {d}
            </li>
          ))}
        </ul>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(212,168,67,0.06), transparent 70%)' }}
      />
    </div>
  )
}

export default function CafeSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.from('.cafe-heading', {
      y: 60, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.cafe-heading', start: 'top 85%' },
    })
    gsap.from('.coffee-visual', {
      y: 40, opacity: 0, scale: 0.9, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.coffee-visual', start: 'top 80%' },
    })
    gsap.from('.cafe-card', {
      y: 50, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '.cafe-card', start: 'top 85%' },
    })
    gsap.from('.brew-stat', {
      scale: 0.8, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'back.out(1.4)',
      scrollTrigger: { trigger: '.brew-stat', start: 'top 90%' },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="cafes" className="section bg-void py-32">
      <div className="max-w-[1400px] mx-auto px-8">

        {/* Header */}
        <div className="cafe-heading grid grid-cols-1 md:grid-cols-2 gap-10 items-end mb-20">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-px bg-gold" />
              <span className="label-num" style={{ color: '#D4A843' }}>Café Culture</span>
            </div>
            <h2 className="font-display text-[clamp(3rem,6vw,5rem)] font-light text-cream leading-none">
              Korea's café<br />
              <em style={{ color: '#D4A843' }} className="not-italic">scene is magic.</em>
            </h2>
          </div>
          <p className="text-cream/40 text-xs leading-loose font-body">
            Koreans have elevated café culture to an art form. Every neighbourhood
            has its own temple of coffee — from century-old Hanok teahouses to
            bleeding-edge specialty roasters. This is not just a drink, it's a ritual.
          </p>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Coffee visual */}
          <div className="coffee-visual lg:col-span-1 flex flex-col items-center">
            <div className="relative w-full max-w-[300px] mx-auto">
              <CoffeeCupSVG />
              {/* Glow */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-16 blur-3xl opacity-30 pointer-events-none"
                style={{ background: '#D4A843' }}
              />
            </div>

            {/* Coffee stats */}
            <div className="grid grid-cols-3 gap-3 w-full mt-10">
              {[
                { num: '8,000+', label: 'Cafés in Seoul' },
                { num: '#1', label: 'Coffee Culture Rank' },
                { num: '3rd', label: 'Most Coffee Consumed' },
              ].map(s => (
                <div key={s.num} className="brew-stat glass p-4 text-center">
                  <div className="font-display text-2xl text-gold mb-1">{s.num}</div>
                  <div className="label-num text-cream/30 text-[9px] leading-tight">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Korean quote */}
            <div className="mt-8 p-5 glass w-full text-center">
              <p className="korean-text text-xl text-cream/60 mb-2">커피 한 잔의 여유</p>
              <p className="label-num text-cream/30 text-xs">The leisure of a single cup of coffee</p>
            </div>
          </div>

          {/* Café cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {cafes.map((c, i) => (
              <CafeCard key={c.name} cafe={c} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
