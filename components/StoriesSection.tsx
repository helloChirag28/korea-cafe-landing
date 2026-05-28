'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: 'Aria Tanaka',
    flag: '🇯🇵',
    from: 'Tokyo, Japan',
    tour: 'Seoul Deep Dive',
    text: 'The café tour alone was worth the entire trip. Anthracite in Hapjeong at sunset — I still dream about that pour-over. Seoul is another universe.',
    rating: 5,
    avatar: 'AT',
    color: '#FF4D4D',
  },
  {
    name: 'Marcus Webb',
    flag: '🇬🇧',
    from: 'London, UK',
    tour: 'Korea Grand Circuit',
    text: 'Two weeks, four cities, zero regrets. The temple stay in Gyeongju recentred me completely. Our guide was extraordinary — deeply knowledgeable, genuinely caring.',
    rating: 5,
    avatar: 'MW',
    color: '#D4A843',
  },
  {
    name: 'Priya Nair',
    flag: '🇮🇳',
    from: 'Mumbai, India',
    tour: 'Jeju Nature & Tea',
    text: 'Osulloc tea fields at golden hour. I cried. Genuinely. Jeju\'s energy is unlike anywhere I\'ve been — volcanic, alive, ancient. Came back a different person.',
    rating: 5,
    avatar: 'PN',
    color: '#8FBC8F',
  },
  {
    name: 'Sofia Morales',
    flag: '🇲🇽',
    from: 'Mexico City, Mexico',
    tour: 'Café Hopper Seoul',
    text: 'As a barista myself, I was skeptical. Korea exceeded every expectation. The latte art workshop at Fritz — I learned techniques I still use daily back home.',
    rating: 5,
    avatar: 'SM',
    color: '#FFB7C5',
  },
  {
    name: 'Daniel Park',
    flag: '🇺🇸',
    from: 'LA, USA',
    tour: 'Busan Coastal',
    text: 'Gamcheon hit differently. We wandered for hours through rainbow alleys, found a tiny café run by an 80-year-old artist. She made us barley tea. Magic.',
    rating: 5,
    avatar: 'DP',
    color: '#FF4D4D',
  },
  {
    name: 'Isabelle Chen',
    flag: '🇨🇦',
    from: 'Vancouver, Canada',
    tour: 'Ancient Korea',
    text: 'I booked this trip on a whim and it became the most meaningful journey of my life. Bulguksa temple at dawn, mist on the mountains. I return every year now.',
    rating: 5,
    avatar: 'IC',
    color: '#D4A843',
  },
]

function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div
      className="flex-shrink-0 w-[380px] glass p-7 mx-3 relative overflow-hidden"
      style={{ border: `1px solid rgba(255,255,255,0.06)` }}
    >
      {/* Accent line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: t.color, opacity: 0.4 }} />

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: t.rating }).map((_, i) => (
          <span key={i} className="text-xs" style={{ color: t.color }}>★</span>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="font-display text-xl font-light text-cream/90 italic leading-relaxed mb-6">
        "{t.text}"
      </blockquote>

      {/* Divider */}
      <div className="w-full h-px bg-white/5 mb-5" />

      {/* Author */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-none flex items-center justify-center label-num text-xs"
            style={{ background: t.color + '20', color: t.color, border: `1px solid ${t.color}40` }}
          >
            {t.avatar}
          </div>
          <div>
            <div className="text-cream text-sm font-body">{t.name} {t.flag}</div>
            <div className="label-num text-cream/30 text-xs">{t.from}</div>
          </div>
        </div>
        <div className="label-num text-cream/25 text-xs text-right">
          {t.tour}
        </div>
      </div>
    </div>
  )
}

export default function StoriesSection() {
  const sectionRef  = useRef<HTMLElement>(null)
  const track1Ref   = useRef<HTMLDivElement>(null)
  const track2Ref   = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from('.stories-heading', {
      y: 60, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.stories-heading', start: 'top 85%' },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="stories" className="section bg-obsidian py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8 mb-14">
        <div className="stories-heading flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-px bg-blossom" style={{ background: '#FFB7C5' }} />
              <span className="label-num" style={{ color: '#FFB7C5' }}>Traveler Stories</span>
            </div>
            <h2 className="font-display text-[clamp(3rem,6vw,5rem)] font-light text-cream leading-none">
              12,000+ travelers<br />
              <em style={{ color: '#FFB7C5' }} className="not-italic">can't be wrong.</em>
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="font-display text-4xl text-cream font-light">4.9</div>
              <div className="label-num text-cream/30">Avg Rating</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <div className="font-display text-4xl text-cream font-light">98%</div>
              <div className="label-num text-cream/30">Would Return</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <div className="font-display text-4xl text-cream font-light">12K+</div>
              <div className="label-num text-cream/30">Reviews</div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee row 1 — left */}
      <div className="overflow-hidden mb-4">
        <div ref={track1Ref} className="flex animate-marquee" style={{ animationDuration: '40s' }}>
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>

      {/* Marquee row 2 — right (reversed) */}
      <div className="overflow-hidden">
        <div
          ref={track2Ref}
          className="flex animate-marquee"
          style={{ animationDuration: '50s', animationDirection: 'reverse' }}
        >
          {[...testimonials.slice(3), ...testimonials.slice(0, 3), ...testimonials].map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
