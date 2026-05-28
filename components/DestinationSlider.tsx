'use client'

import { useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const destinations = [
  {
    id: 1,
    city: 'Seoul',
    korean: '서울',
    tagline: 'Neon & History',
    desc: 'Ancient palaces meet hyper-modern skyscrapers. Lose yourself in Bukchon alleys.',
    tag: 'Capital',
    color: '#FF4D4D',
    bgColor: 'from-[#1a0a0a]',
    icon: '🏙️',
    days: '5–7 days',
    highlights: ['Gyeongbokgung', 'Hongdae', 'N Seoul Tower'],
  },
  {
    id: 2,
    city: 'Jeju',
    korean: '제주',
    tagline: 'Volcanic Paradise',
    desc: 'Black lava beaches, Hallasan crater, haenyeo divers, and citrus groves.',
    tag: 'Island',
    color: '#8FBC8F',
    bgColor: 'from-[#0a1a0a]',
    icon: '🌋',
    days: '3–5 days',
    highlights: ['Hallasan', 'Seongsan', 'Udo Island'],
  },
  {
    id: 3,
    city: 'Busan',
    korean: '부산',
    tagline: 'Coast & Culture',
    desc: 'Korea\'s port city — colourful Gamcheon village, raw seafood markets, pristine beaches.',
    tag: 'Coastal',
    color: '#D4A843',
    bgColor: 'from-[#1a1500]',
    icon: '🌊',
    days: '3–4 days',
    highlights: ['Gamcheon', 'Haeundae', 'Jagalchi Market'],
  },
  {
    id: 4,
    city: 'Gyeongju',
    korean: '경주',
    tagline: 'Ancient Kingdom',
    desc: 'The open-air museum — Silla dynasty tumuli, Bulguksa temple, and Cheomseongdae.',
    tag: 'Heritage',
    color: '#FFB7C5',
    bgColor: 'from-[#1a0f12]',
    icon: '⛩️',
    days: '2–3 days',
    highlights: ['Bulguksa', 'Tumuli Park', 'Cheomseongdae'],
  },
  {
    id: 5,
    city: 'Incheon',
    korean: '인천',
    tagline: 'Gateway City',
    desc: 'More than an airport — Chinatown, Songdo smart city, and stunning tidal flats.',
    tag: 'Gateway',
    color: '#1B3A6B',
    bgColor: 'from-[#060d18]',
    icon: '✈️',
    days: '1–2 days',
    highlights: ['Chinatown', 'Songdo', 'Wolmido'],
  },
]

function DestCard({ d, index }: { d: typeof destinations[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current!.getBoundingClientRect()
    const cx   = rect.left + rect.width / 2
    const cy   = rect.top  + rect.height / 2
    setTilt({
      x: ((e.clientY - cy) / rect.height) * -12,
      y: ((e.clientX - cx) / rect.width)  *  12,
    })
  }

  return (
    <div
      ref={cardRef}
      className="dest-card flex-shrink-0 w-[340px] md:w-[380px] h-[520px] relative overflow-hidden cursor-none"
      style={{
        transform: hovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(20px)`
          : 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)',
        transition: 'transform 0.4s ease',
        transitionDelay: hovered ? '0s' : '0.1s',
      }}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }) }}
    >
      {/* Bg gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${d.bgColor} to-[#07070C] opacity-100`}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Colored glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1 opacity-60"
        style={{ background: d.color, filter: 'blur(8px)' }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col p-8">
        {/* Top row */}
        <div className="flex items-start justify-between mb-auto">
          <div>
            <span
              className="label-num text-xs px-2.5 py-1 border"
              style={{ borderColor: d.color + '60', color: d.color }}
            >
              {d.tag}
            </span>
          </div>
          <div className="text-4xl">{d.icon}</div>
        </div>

        {/* Number */}
        <div className="font-display text-[7rem] font-light leading-none text-white/5 select-none mb-2">
          {String(index + 1).padStart(2, '0')}
        </div>

        {/* City name */}
        <div className="mb-1">
          <div className="korean-text text-4xl text-white/30 mb-1">{d.korean}</div>
          <h3 className="font-display text-5xl font-light text-cream leading-none">{d.city}</h3>
          <p className="label-num mt-2" style={{ color: d.color }}>{d.tagline}</p>
        </div>

        {/* Divider */}
        <div className="w-full h-px my-5 opacity-20" style={{ background: d.color }} />

        {/* Description */}
        <p className="text-cream/50 text-xs leading-relaxed font-body mb-5">{d.desc}</p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2 mb-5">
          {d.highlights.map(h => (
            <span key={h} className="text-xs px-2 py-1 bg-white/5 text-cream/60 font-body">
              {h}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="label-num text-cream/40">{d.days}</span>
          <button
            className="cursor-none label-num text-xs flex items-center gap-2 transition-all duration-200 hover:gap-4"
            style={{ color: d.color }}
          >
            Explore
            <svg width="16" height="8" viewBox="0 0 16 8" fill="currentColor">
              <path d="M12 0L16 4L12 8V5H0V3H12V0Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Shimmer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${d.color}08, transparent 70%)`,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.4s',
        }}
      />
    </div>
  )
}

export default function DestinationSlider() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef   = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from('.dest-heading', {
      y: 60, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.dest-heading', start: 'top 85%' },
    })

    // Horizontal scroll pin
    if (trackRef.current) {
      const cardWidth  = 400
      const totalWidth = destinations.length * cardWidth
      const viewWidth  = window.innerWidth - 100

      gsap.to(trackRef.current, {
        x: -(totalWidth - viewWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      })
    }

    gsap.from('.dest-card', {
      x: 80, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: trackRef.current, start: 'top 90%' },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="discover" className="section bg-obsidian overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8 pt-24 pb-10">
        {/* Header */}
        <div className="dest-heading flex items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-neon" />
              <span className="label-num">Destinations</span>
            </div>
            <h2 className="font-display text-[clamp(3rem,6vw,5rem)] font-light text-cream leading-none">
              Where will you<br />
              <em className="text-neon not-italic">dream next?</em>
            </h2>
          </div>
          <p className="hidden md:block text-cream/40 text-xs font-body max-w-[220px] text-right leading-relaxed">
            Drag to explore — each destination handpicked for culture, cafés, and wonder.
          </p>
        </div>
      </div>

      {/* Cards track */}
      <div className="pl-8">
        <div
          ref={trackRef}
          className="flex gap-6 will-change-transform"
          style={{ width: 'max-content' }}
        >
          {destinations.map((d, i) => (
            <DestCard key={d.id} d={d} index={i} />
          ))}
          {/* End spacer card */}
          <div className="flex-shrink-0 w-32 h-[520px] flex items-center justify-center">
            <div className="text-cream/20 label-num text-center">
              <div className="text-4xl mb-3">✦</div>
              <div>More<br />coming</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
