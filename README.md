# 🇰🇷 Seoul Dream — Korea Travel & Café Experience

A cinematic Next.js 14 travel website with high-end 3D animations, WebGL effects, and luxury editorial design.

## ✨ Features

- **3D Hero Scene** — Three.js coffee cup with transmission material, cherry blossom particles, floating orbs, stars
- **WebGL Post-Processing** — Bloom, Chromatic Aberration, Vignette, Film Grain via `@react-three/postprocessing`
- **GSAP Animations** — ScrollTrigger reveals, text clip animations, horizontal pinned scroll
- **Smooth Scroll** — Lenis for buttery native scroll feel
- **Custom Cursor** — Magnetic dot + ring that reacts to hover
- **3D Card Tilt** — Perspective tilt on destination cards (mouse tracking)
- **Magnetic Hover** — Tour cards follow cursor slightly on hover
- **Infinite Marquee** — Dual-direction testimonial sliders
- **Coffee Steam SVG** — Animated CSS steam paths on the café section
- **Film Grain** — CSS animated noise overlay for cinematic feel
- **Korean Typography** — Noto Serif KR + Cormorant Garamond pairing

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| 3D / WebGL | @react-three/fiber, @react-three/drei, three.js |
| Post-FX | @react-three/postprocessing, postprocessing |
| Animation | GSAP 3 + ScrollTrigger, @gsap/react |
| Motion | framer-motion |
| Smooth Scroll | lenis |
| Styling | Tailwind CSS + CSS custom properties |
| Typography | Cormorant Garamond, Space Mono, Noto Serif KR |

## 🚀 Quick Start

```bash
# 1. Create Next.js project
npx create-next-app@latest korea-travel --typescript --tailwind --app --no-src-dir --import-alias "@/*"
cd korea-travel

# 2. Copy all files from this folder into the project

# 3. Install all dependencies
npm install \
  @react-three/fiber \
  @react-three/drei \
  @react-three/postprocessing \
  three \
  gsap \
  @gsap/react \
  framer-motion \
  lenis \
  @studio-freight/react-lenis \
  postprocessing \
  maath \
  react-use-measure \
  clsx

npm install -D \
  @types/three

# 4. Run dev server
npm run dev
```

Then open http://localhost:3000

## 📁 Structure

```
app/
  layout.tsx          ← Root layout + fonts
  page.tsx            ← Main page assembler
  globals.css         ← Custom properties, animations, cursor

components/
  Navigation.tsx      ← Fixed nav with scroll effects
  Hero.tsx            ← Hero section + GSAP timeline
  HeroScene.tsx       ← Three.js 3D coffee cup scene
  DestinationSlider.tsx ← Pinned horizontal scroll cards
  CafeSection.tsx     ← Café cards + SVG coffee cup
  ToursSection.tsx    ← Tour package cards with magnetic hover
  GallerySection.tsx  ← Masonry gallery + marquee ticker
  StoriesSection.tsx  ← Dual-direction testimonial marquee
  Footer.tsx          ← Korean type footer + CTA
  CustomCursor.tsx    ← Dot + ring cursor with lerp
  GrainOverlay.tsx    ← Film grain CSS overlay
```

## 🎨 Color Palette

| Name | Hex | Usage |
|---|---|---|
| Obsidian | `#07070C` | Primary background |
| Void | `#0D0D14` | Section backgrounds |
| Cream | `#F5EDD6` | Primary text |
| Neon | `#FF4D4D` | Accent / CTA |
| Gold | `#D4A843` | Café section accent |
| Blossom | `#FFB7C5` | Gallery / stories accent |
| Matcha | `#8FBC8F` | Jeju / nature accent |

## 🌐 Fonts (Google Fonts — auto-loaded)

- **Cormorant Garamond** — Display / headings (thin, elegant, editorial)
- **Space Mono** — Body / labels (technical, monospace character)
- **Noto Serif KR** — Korean characters throughout

## 💡 Tips

- The 3D scene is lazy-loaded (`Suspense`) to avoid SSR issues
- `CustomCursor` uses `dynamic()` with `ssr: false`
- GSAP `ScrollTrigger` is registered inside each component's `useGSAP` hook
- For real images, replace the emoji/gradient placeholders in `GallerySection.tsx`
- The horizontal scroll in `DestinationSlider` pins the entire section — adjust `end` value based on card count

## 📸 Adding Real Images

In `GallerySection.tsx`, replace each `galleryItem`'s background with:
```tsx
<Image src="/images/gyeongbokgung.jpg" alt="..." fill className="object-cover" />
```

Add your images to `/public/images/`.
