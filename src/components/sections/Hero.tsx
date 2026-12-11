import { Suspense, lazy, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useMousePosition } from '@/hooks/useMousePosition'
import { ArrowDown } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const HeroScene = lazy(() =>
  import('@/components/three/HeroScene').then((m) => ({ default: m.HeroScene }))
)

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const line1Words = ['Where', 'High-End']
const line2Words = ['Design', 'Meets']
const line3Words = ['Mathematical', 'Precision.']

export function Hero() {
  const mousePosition = useMousePosition()
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!contentRef.current) return
    gsap.to(contentRef.current, {
      opacity: 0,
      y: -80,
      scrollTrigger: {
        trigger: contentRef.current,
        start: 'top top',
        end: '60% top',
        scrub: true,
      },
    })
  }, [])

  return (
    <section
      id="home"
      className="relative h-screen overflow-hidden flex items-center justify-center"
    >
      {/* 3D Digital Core Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <HeroScene mousePosition={mousePosition} />
        </Suspense>
      </div>

      {/* Radial glow behind core */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,255,255,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Top/bottom fade */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(5,5,5,0.6) 0%, transparent 30%, transparent 70%, rgba(5,5,5,0.9) 100%)',
        }}
      />

      {/* Label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute top-1/2 left-8 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-3 -rotate-90 origin-center"
      >
        <span
          className="text-[10px] tracking-[0.4em] uppercase"
          style={{ color: 'rgba(0,255,255,0.5)' }}
        >
          GrowthSite
        </span>
        <div
          className="w-12 h-px"
          style={{ background: 'rgba(0,255,255,0.3)' }}
        />
      </motion.div>

      {/* Main content */}
      <div
        ref={contentRef}
        className="relative z-10 text-center px-6 max-w-6xl mx-auto"
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xs tracking-[0.45em] uppercase mb-8"
          style={{ color: '#00FFFF' }}
        >
          Premium Web Experiences · 2024–2025
        </motion.p>

        {/* Headline */}
        <h1 className="font-black tracking-tight leading-[0.88] mb-10">
          {[line1Words, line2Words, line3Words].map((line, lineIdx) => (
            <div key={lineIdx} className="overflow-hidden">
              <motion.div
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.6 + lineIdx * 0.15,
                  ease: 'easeOut',
                }}
                className="flex justify-center gap-[0.25em] flex-wrap text-5xl md:text-7xl lg:text-[6.5rem]"
              >
                {line.map((word, wi) => (
                  <span
                    key={wi}
                    className={
                      lineIdx === 2
                        ? 'text-5xl md:text-7xl lg:text-[6.5rem] text-gradient-cyan'
                        : 'text-5xl md:text-7xl lg:text-[6.5rem] text-[#f5f5f5]'
                    }
                  >
                    {word}
                    {/* real space between words for textContent / a11y; collapsed at line end */}
                    {lineIdx < 2 || wi < line.length - 1 ? ' ' : null}
                  </span>
                ))}
              </motion.div>
            </div>
          ))}
        </h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="text-[#a3a3a3] text-lg md:text-xl max-w-xl mx-auto font-light leading-relaxed mb-12"
        >
          We build the web's most technically ambitious sites — where mathematics,
          physics, and design converge.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.45 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <button
            onClick={() => scrollTo('gallery')}
            className="group relative px-8 py-3.5 text-sm font-semibold tracking-wider uppercase overflow-hidden transition-all duration-300"
            style={{
              background: 'rgba(0,255,255,0.08)',
              border: '1px solid rgba(0,255,255,0.4)',
              color: '#00FFFF',
            }}
          >
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'rgba(0,255,255,0.12)' }}
            />
            <span className="relative">View Our Work</span>
          </button>

          <button
            onClick={() => scrollTo('tech')}
            className="group px-8 py-3.5 text-sm font-semibold tracking-wider uppercase transition-all duration-300"
            style={{ color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = 'rgba(255,255,255,0.9)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')
            }
          >
            Our Tech Stack
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        onClick={() => scrollTo('tech')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 group"
        aria-label="Scroll down"
      >
        <span
          className="text-[10px] tracking-[0.4em] uppercase transition-colors"
          style={{ color: 'rgba(0,255,255,0.4)' }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown
            size={14}
            style={{ color: 'rgba(0,255,255,0.5)' }}
          />
        </motion.div>
      </motion.button>
    </section>
  )
}
