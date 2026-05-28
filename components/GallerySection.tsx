'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const marqueeItems = [
  '서울 · Seoul',
  '제주 · Jeju',
  '부산 · Busan',
  '경주 · Gyeongju',
  '인사동 · Insadong',
  '홍대 · Hongdae',
  '강남 · Gangnam',
  '북촌 · Bukchon',
  '남산 · Namsan',
  'Cafés · 카페',
  'K-Culture',
  'Temple Stays',
]

// Gallery grid data — using CSS placeholder images with color overlays
const galleryItems = [
  { id: 1,  label: 'Gyeongbokgung', sub: 'Seoul',  span: 'col-span-2 row-span-2', color: '#1a0a0a', accent: '#FF4D4D', emoji: '🏯' },
  { id: 2,  label: 'Café Bora',     sub: 'Insadong', span: 'col-span-1 row-span-1', color: '#0a1018', accent: '#8FBC8F', emoji: '🫐' },
  { id: 3,  label: 'Hallasan',      sub: 'Jeju',    span: 'col-span-1 row-span-1', color: '#0a180a', accent: '#8FBC8F', emoji: '🌋' },
  { id: 4,  label: 'Haeundae',      sub: 'Busan',   span: 'col-span-1 row-span-2', color: '#0a1218', accent: '#D4A843', emoji: '🌊' },
  { id: 5,  label: 'Bulguksa',      sub: 'Gyeongju',span: 'col-span-2 row-span-1', color: '#12100a', accent: '#FFB7C5', emoji: '⛩️' },
  { id: 6,  label: 'Anthracite',    sub: 'Hapjeong',span: 'col-span-1 row-span-1', color: '#100a08', accent: '#D4A843', emoji: '☕' },
  { id: 7,  label: 'N Seoul Tower', sub: 'Namsan',  span: 'col-span-1 row-span-1', color: '#0a0a18', accent: '#FF4D4D', emoji: '🗼' },
  { id: 8,  label: 'Gamcheon',      sub: 'Busan',   span: 'col-span-2 row-span-1', color: '#0f0818', accent: '#FFB7C5', emoji: '🏘️' },
]

export function MarqueeBanner({ text = 'light' }: { text?: 'light' | 'dark' }) {
  return (
    <div className={`py-5 overflow-hidden border-y ${text === 'light' ? 'border-white/5 bg-obsidian' : 'border-cream/5 bg-void'}`}>
      <div className="flex">
        <div className="marquee-track animate-marquee flex gap-12 pr-12">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className={`label-num whitespace-nowrap text-sm ${text === 'light' ? 'text-cream/20' : 'text-cream/15'}`}>
              {item}
              <span className="mx-5 text-neon/40">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function GalleryItem({ item }: { item: typeof galleryItems[0] }) {
  return (
    <div
      className={`gallery-item ${item.span} relative overflow-hidden cursor-none group`}
      style={{ minHeight: '180px', background: item.color }}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px',
        }}
      />

      {/* Large emoji */}
      <div
        className="absolute inset-0 flex items-center justify-center text-[4rem] opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500"
      >
        {item.emoji}
      </div>

      {/* Accent stripe top */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-40 group-hover:opacity-80 transition-opacity duration-300"
        style={{ background: item.accent }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <div
          className="w-4 h-px mb-3 opacity-50"
          style={{ background: item.accent }}
        />
        <h4 className="font-display text-lg font-light text-cream leading-tight">{item.label}</h4>
        <p className="label-num text-cream/40 text-xs">{item.sub}</p>
      </div>

      {/* Hover overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at center, ${item.accent}15, transparent 70%)` }}
      />
    </div>
  )
}

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.from('.gallery-heading', {
      y: 60, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.gallery-heading', start: 'top 85%' },
    })
    gsap.from('.gallery-item', {
      scale: 0.94, opacity: 0, stagger: 0.07, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: '.gallery-grid', start: 'top 85%' },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="gallery" className="section bg-void py-32">
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="gallery-heading flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-px" style={{ background: '#FFB7C5' }} />
              <span className="label-num" style={{ color: '#FFB7C5' }}>Visual Journal</span>
            </div>
            <h2 className="font-display text-[clamp(3rem,6vw,5rem)] font-light text-cream leading-none">
              Moments worth<br />
              <em style={{ color: '#FFB7C5' }} className="not-italic">remembering.</em>
            </h2>
          </div>
          <button className="cursor-none hidden md:flex items-center gap-3 label-num text-cream/40 hover:text-cream transition-colors duration-200">
            Full Gallery
            <svg width="20" height="10" viewBox="0 0 20 10" fill="currentColor">
              <path d="M15 0L20 5L15 10V7H0V3H15V0Z" />
            </svg>
          </button>
        </div>

        {/* Grid */}
        <div
          className="gallery-grid grid gap-3"
          style={{
            gridTemplateColumns: 'repeat(4, 1fr)',
            gridAutoRows: '200px',
          }}
        >
          {galleryItems.map(item => (
            <GalleryItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
