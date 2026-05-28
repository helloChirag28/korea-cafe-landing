'use client'

import dynamic from 'next/dynamic'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import DestinationSlider from '@/components/DestinationSlider'
import CafeSection from '@/components/CafeSection'
import ToursSection from '@/components/ToursSection'
import GallerySection, { MarqueeBanner } from '@/components/GallerySection'
import StoriesSection from '@/components/StoriesSection'
import Footer from '@/components/Footer'
import GrainOverlay from '@/components/GrainOverlay'

// Cursor is client-only, no SSR
const CustomCursor = dynamic(() => import('@/components/CustomCursor'), { ssr: false })

export default function Home() {
  return (
    <main className="relative bg-obsidian min-h-screen">
      {/* Global effects */}
      <GrainOverlay />
      <CustomCursor />

      {/* Navigation */}
      <Navigation />

      {/* Sections */}
      <Hero />

      <MarqueeBanner text="light" />

      <DestinationSlider />

      <MarqueeBanner text="dark" />

      <CafeSection />

      <ToursSection />

      <MarqueeBanner text="light" />

      <GallerySection />

      <StoriesSection />

      <Footer />
    </main>
  )
}
