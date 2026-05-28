'use client'

import { useRef, Suspense, lazy } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const HeroScene = lazy(() => import('./HeroScene'))

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.3 })

    tl.from('.hero-eyebrow', {
      y: 30, opacity: 0, duration: 0.7, ease: 'power3.out',
    })
    .from('.hero-title-1', {
      y: 120, opacity: 0, duration: 1.1, ease: 'power4.out',
    }, '-=0.3')
    .from('.hero-title-2', {
      y: 120, opacity: 0, duration: 1.1, ease: 'power4.out',
    }, '-=0.85')
    .from('.hero-title-3', {
      y: 120, opacity: 0, duration: 1.1, ease: 'power4.out',
    }, '-=0.85')
    .from('.hero-sub', {
      y: 30, opacity: 0, duration: 0.7, ease: 'power3.out',
    }, '-=0.5')
    .from('.hero-cta', {
      y: 20, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.15,
    }, '-=0.3')
    .from('.hero-scroll', {
      y: 15, opacity: 0, duration: 0.6, ease: 'power3.out',
    }, '-=0.2')
    .from('.hero-badge', {
      scale: 0, opacity: 0, duration: 0.6, ease: 'back.out(1.7)',
    }, '-=0.8')

    // Scroll indicator bounce
    gsap.to('.scroll-arrow', {
      y: 8,
      duration: 1.2,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    })

    // Floating badge rotation
    gsap.to('.hero-badge', {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: 'linear',
    })
  }, { scope: containerRef })

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full h-screen min-h-[700px] overflow-hidden bg-obsidian flex items-center"
    >
      {/* 3D Background Scene */}
      <Suspense fallback={<div className="absolute inset-0 bg-obsidian" />}>
        <HeroScene />
      </Suspense>

      {/* Dark gradient overlay on right side */}
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/50 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-8 w-full">
        <div className="max-w-[700px]">

          {/* Eyebrow */}
          <div className="hero-eyebrow flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-neon" />
            <span className="label-num">서울 · Jeju · Busan · Gyeongju</span>
          </div>

          {/* Main Title */}
          <h1 className="font-display font-light leading-none mb-8">
            <div className="overflow-hidden">
              <div className="hero-title-1 text-[clamp(4rem,9vw,8rem)] text-cream tracking-tight">
                Discover
              </div>
            </div>
            <div className="overflow-hidden">
              <div className="hero-title-2 text-[clamp(4rem,9vw,8rem)] text-neon italic tracking-tight">
                South Korea
              </div>
            </div>
            <div className="overflow-hidden">
              <div className="hero-title-3 text-[clamp(4rem,9vw,8rem)] text-cream tracking-tight">
                &amp; its Cafés.
              </div>
            </div>
          </h1>

          {/* Subline */}
          <p className="hero-sub text-ivory/60 font-body text-sm leading-relaxed max-w-md mb-10">
            From neon-lit Seoul alleys to misty Jeju hillsides —
            a journey through ancient culture, modern art, and world-class coffee.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-5">
            <button className="hero-cta cursor-none group relative px-9 py-4 bg-neon text-obsidian label-num overflow-hidden transition-all duration-300 hover:scale-[1.03]">
              <span className="relative z-10">Explore Tours</span>
              <div className="absolute inset-0 bg-cream translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            </button>
            <button className="hero-cta cursor-none flex items-center gap-3 label-num text-cream/70 hover:text-cream transition-colors duration-200">
              <span className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center">
                <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
                  <path d="M1 1L11 7L1 13V1Z" />
                </svg>
              </span>
              Watch Film
            </button>
          </div>
        </div>
      </div>

      {/* Rotating badge */}
      <div className="hero-badge absolute right-12 bottom-32 hidden lg:block">
        <div className="relative w-28 h-28">
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <path
              id="badgeCircle"
              d="M 60,60 m -47,0 a 47,47 0 1,1 94,0 a 47,47 0 1,1 -94,0"
              fill="none"
            />
            <text className="fill-cream/70" fontSize="10" letterSpacing="4" fontFamily="'Space Mono', monospace">
              <textPath href="#badgeCircle">
                TRAVEL · EXPLORE · CAFÉS · KOREA ·
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">☕</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-10 left-8 flex flex-col items-start gap-2">
        <span className="label-num text-cream/40">scroll</span>
        <div className="scroll-arrow w-px h-12 bg-gradient-to-b from-neon/50 to-transparent" />
      </div>

      {/* Stats row */}
      <div className="absolute bottom-10 right-8 hidden md:flex gap-10">
        {[
          { num: '47+', label: 'Destinations' },
          { num: '200+', label: 'Cafés Listed' },
          { num: '12K', label: 'Happy Travelers' },
        ].map(s => (
          <div key={s.num} className="text-right">
            <div className="font-display text-3xl font-light text-cream">{s.num}</div>
            <div className="label-num text-cream/40">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
