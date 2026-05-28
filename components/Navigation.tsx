'use client'

import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const navLinks = [
  { label: 'Discover',  href: '#discover'  },
  { label: 'Cafés',     href: '#cafes'      },
  { label: 'Tours',     href: '#tours'      },
  { label: 'Gallery',   href: '#gallery'    },
  { label: 'Stories',   href: '#stories'    },
]

export default function Navigation() {
  const navRef    = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useGSAP(() => {
    gsap.from('.nav-item', {
      y: -20, opacity: 0,
      stagger: 0.07,
      delay: 1.2,
      duration: 0.6,
      ease: 'power3.out',
    })
  }, { scope: navRef })

  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-4 bg-obsidian/80 backdrop-blur-xl border-b border-white/5' : 'py-7'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="nav-item flex flex-col leading-none">
          <span className="font-display text-2xl font-light tracking-widest text-cream">서울드림</span>
          <span className="label-num mt-0.5">Seoul Dream</span>
        </div>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map(link => (
            <li key={link.href} className="nav-item">
              <button
                onClick={() => scrollTo(link.href)}
                className="label-num hover:text-neon transition-colors duration-200 cursor-none"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="nav-item hidden md:block">
          <button
            onClick={() => scrollTo('#tours')}
            className="cursor-none px-6 py-2.5 border border-neon/50 text-neon label-num hover:bg-neon hover:text-obsidian transition-all duration-300"
          >
            Book Journey
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden cursor-none flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-7 h-px bg-cream transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-px bg-cream transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-7 h-px bg-cream transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${menuOpen ? 'max-h-96 py-6' : 'max-h-0'}`}>
        <ul className="flex flex-col items-center gap-6 bg-obsidian/95 backdrop-blur-xl px-8">
          {navLinks.map(link => (
            <li key={link.href}>
              <button
                onClick={() => scrollTo(link.href)}
                className="font-display text-2xl font-light text-cream hover:text-neon transition-colors cursor-none"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
