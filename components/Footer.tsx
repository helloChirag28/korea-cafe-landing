'use client'

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-void border-t border-white/5">
      {/* CTA Banner */}
      <div className="max-w-[1400px] mx-auto px-8 py-24 border-b border-white/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="label-num text-cream/30 mb-3">Start your journey today</p>
            <h3 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light text-cream leading-none">
              Korea is waiting<br />
              <em className="text-neon not-italic">for you.</em>
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollTo('#tours')}
              className="cursor-none px-10 py-4 bg-neon text-obsidian label-num hover:bg-cream transition-colors duration-300"
            >
              Plan My Trip
            </button>
            <button className="cursor-none px-10 py-4 border border-cream/20 text-cream/60 label-num hover:border-cream/50 hover:text-cream transition-all duration-300">
              Get Brochure
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-[1400px] mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <div className="font-display text-3xl font-light text-cream tracking-widest">서울드림</div>
              <div className="label-num text-cream/30">Seoul Dream Travel</div>
            </div>
            <p className="text-cream/40 text-xs font-body leading-relaxed mb-6">
              Crafting transformative journeys through South Korea since 2015.
              Every trip is a story waiting to be told.
            </p>
            <div className="flex gap-4">
              {['IG', 'TK', 'YT', 'KA'].map(s => (
                <button
                  key={s}
                  className="cursor-none w-8 h-8 border border-white/10 label-num text-xs text-cream/40 hover:text-neon hover:border-neon/40 transition-all duration-200"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="label-num text-cream/60 mb-5">Destinations</h4>
            <ul className="flex flex-col gap-3">
              {['Seoul', 'Jeju Island', 'Busan', 'Gyeongju', 'Incheon'].map(d => (
                <li key={d}>
                  <button className="cursor-none text-cream/40 text-xs font-body hover:text-cream transition-colors duration-200">
                    {d}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h4 className="label-num text-cream/60 mb-5">Experiences</h4>
            <ul className="flex flex-col gap-3">
              {['Café Tours', 'Temple Stays', 'Cooking Classes', 'Hiking Trails', 'K-Culture'].map(e => (
                <li key={e}>
                  <button className="cursor-none text-cream/40 text-xs font-body hover:text-cream transition-colors duration-200">
                    {e}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="label-num text-cream/60 mb-5">Get in Touch</h4>
            <div className="flex flex-col gap-4 text-xs font-body text-cream/40">
              <div>
                <div className="label-num text-cream/25 mb-1">Email</div>
                <a href="mailto:hello@seouldream.com" className="cursor-none hover:text-cream transition-colors duration-200">
                  hello@seouldream.com
                </a>
              </div>
              <div>
                <div className="label-num text-cream/25 mb-1">Seoul Office</div>
                <p>12 Gyedong-gil, Jongno-gu<br />Seoul, South Korea</p>
              </div>
              <div>
                <div className="label-num text-cream/25 mb-1">Hours (KST)</div>
                <p>Mon–Fri: 09:00 – 18:00</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="hr-glow mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="label-num text-cream/20 text-xs">
            © 2024 Seoul Dream Travel. All rights reserved.
          </div>
          <div className="korean-text text-cream/15 text-sm tracking-widest">
            한국의 아름다움을 발견하세요
          </div>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(l => (
              <button key={l} className="cursor-none label-num text-cream/20 text-xs hover:text-cream/50 transition-colors duration-200">
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
