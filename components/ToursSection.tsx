'use client'

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const tours = [
  {
    id: 1,
    name: 'Seoul Deep Dive',
    subtitle: '6 Days · 5 Nights',
    price: 2_490,
    tag: 'Bestseller',
    tagColor: '#FF4D4D',
    includes: ['Gyeongbokgung Palace', 'Bukchon Hanok Village', 'Hongdae Art Walk', 'Insadong Teahouse Tour', 'N Seoul Tower at Night', '3 Café Experiences'],
    icon: '🏯',
    mood: 'Cultural Immersion',
    groupSize: 'Max 12',
  },
  {
    id: 2,
    name: 'Jeju Nature & Tea',
    subtitle: '5 Days · 4 Nights',
    price: 1_990,
    tag: 'New',
    tagColor: '#8FBC8F',
    includes: ['Hallasan Crater Hike', 'Osulloc Tea Fields', 'Seongsan Sunrise Peak', 'Manjanggul Lava Tube', 'Haenyeo Village Stay', 'Jeju Black Pork Dinner'],
    icon: '🌿',
    mood: 'Wellness & Nature',
    groupSize: 'Max 8',
  },
  {
    id: 3,
    name: 'Busan Coastal',
    subtitle: '4 Days · 3 Nights',
    price: 1_590,
    tag: 'Popular',
    tagColor: '#D4A843',
    includes: ['Gamcheon Culture Village', 'Haeundae Beach', 'Jagalchi Fish Market', 'Haedong Yonggungsa Temple', 'Busan Cinema Center', 'Seafood Cooking Class'],
    icon: '🌊',
    mood: 'Adventure & Food',
    groupSize: 'Max 10',
  },
  {
    id: 4,
    name: 'Korea Grand Circuit',
    subtitle: '14 Days · 13 Nights',
    price: 5_290,
    tag: 'Luxury',
    tagColor: '#FFB7C5',
    includes: ['All 4 cities', 'Private guide', 'Boutique hotels', 'Full café tour program', 'Cooking masterclass', 'Temple stay experience'],
    icon: '✨',
    mood: 'Premium Full Tour',
    groupSize: 'Max 6',
  },
  {
    id: 5,
    name: 'Café Hopper Seoul',
    subtitle: '3 Days · 2 Nights',
    price: 890,
    tag: 'Niche',
    tagColor: '#1B3A6B',
    includes: ['8 Curated Cafés', 'Roastery Tour', 'Latte Art Workshop', 'Coffee Tasting Session', 'Café District Walk', 'Barista Meet & Greet'],
    icon: '☕',
    mood: 'Coffee Obsessed',
    groupSize: 'Max 8',
  },
  {
    id: 6,
    name: 'Ancient Korea',
    subtitle: '5 Days · 4 Nights',
    price: 1_790,
    tag: 'Heritage',
    tagColor: '#8B6914',
    includes: ['Gyeongju Tumuli Park', 'Bulguksa & Seokguram', 'Andong Hahoe Village', 'Temple Stay at Haeinsa', 'Joseon Dynasty Tour', 'Traditional Crafts'],
    icon: '⛩️',
    mood: 'History & Spirit',
    groupSize: 'Max 10',
  },
]

function TourCard({ tour, index }: { tour: typeof tours[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const [magnet, setMagnet] = useState({ x: 0, y: 0 })

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMagnet({
      x: (e.clientX - rect.left - rect.width  / 2) * 0.08,
      y: (e.clientY - rect.top  - rect.height / 2) * 0.08,
    })
  }

  return (
    <div
      ref={cardRef}
      className="tour-card relative glass overflow-hidden group cursor-none"
      style={{
        transform: hovered ? `translate(${magnet.x}px, ${magnet.y}px)` : 'translate(0,0)',
        transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
        border: `1px solid rgba(255,255,255,0.06)`,
      }}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setMagnet({ x: 0, y: 0 }) }}
    >
      {/* Glow top */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300"
        style={{ background: tour.tagColor, opacity: hovered ? 0.8 : 0.2 }}
      />

      <div className="p-7">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{tour.icon}</span>
            <div>
              <span
                className="label-num text-[10px] px-2 py-0.5 rounded-none"
                style={{ background: tour.tagColor + '20', color: tour.tagColor }}
              >
                {tour.tag}
              </span>
            </div>
          </div>
          <div className="label-num text-cream/30 text-xs">{tour.groupSize}</div>
        </div>

        <h3 className="font-display text-2xl font-light text-cream mb-1">{tour.name}</h3>
        <p className="label-num text-cream/40 mb-1">{tour.subtitle}</p>
        <p className="label-num text-xs mb-5" style={{ color: tour.tagColor }}>{tour.mood}</p>

        {/* Divider */}
        <div className="w-full h-px bg-white/5 mb-5" />

        {/* Includes */}
        <ul className="flex flex-col gap-2 mb-6">
          {tour.includes.slice(0, 4).map(item => (
            <li key={item} className="flex items-center gap-2.5 text-xs text-cream/50 font-body">
              <span className="w-1 h-1 flex-shrink-0" style={{ background: tour.tagColor }} />
              {item}
            </li>
          ))}
          {tour.includes.length > 4 && (
            <li className="label-num text-cream/25 text-[10px]">
              +{tour.includes.length - 4} more inclusions
            </li>
          )}
        </ul>

        {/* Price & CTA */}
        <div className="flex items-end justify-between">
          <div>
            <div className="label-num text-cream/30 text-[10px] mb-0.5">From</div>
            <div className="font-display text-3xl text-cream font-light">
              ${tour.price.toLocaleString()}
            </div>
            <div className="label-num text-cream/30 text-[10px]">per person</div>
          </div>
          <button
            className="cursor-none px-5 py-2.5 label-num text-xs transition-all duration-300"
            style={{
              background: hovered ? tour.tagColor : 'transparent',
              color:      hovered ? '#07070C'   : tour.tagColor,
              border:     `1px solid ${tour.tagColor}50`,
            }}
          >
            Book Now
          </button>
        </div>
      </div>

      {/* Hover radial glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${tour.tagColor}08, transparent 70%)`,
          opacity: hovered ? 1 : 0,
        }}
      />
    </div>
  )
}

export default function ToursSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.from('.tours-heading', {
      y: 60, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.tours-heading', start: 'top 85%' },
    })
    gsap.from('.tour-card', {
      y: 60, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: '.tours-grid', start: 'top 85%' },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="tours" className="section bg-obsidian py-32">
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="tours-heading flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-px bg-neon" />
              <span className="label-num">Tour Packages</span>
            </div>
            <h2 className="font-display text-[clamp(3rem,6vw,5rem)] font-light text-cream leading-none">
              Curated journeys,<br />
              <em className="text-neon not-italic">zero guesswork.</em>
            </h2>
          </div>
          <div className="flex gap-6">
            {[
              { label: 'All-Inclusive', icon: '✓' },
              { label: 'Expert Guides', icon: '✓' },
              { label: 'Small Groups', icon: '✓' },
            ].map(b => (
              <div key={b.label} className="flex items-center gap-2 label-num text-cream/40">
                <span className="text-neon">{b.icon}</span>
                {b.label}
              </div>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="tours-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tours.map((tour, i) => (
            <TourCard key={tour.id} tour={tour} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <p className="label-num text-cream/25 text-xs">
            Custom itineraries available · Group discounts for 4+ travelers · All prices in USD
          </p>
        </div>
      </div>
    </section>
  )
}
