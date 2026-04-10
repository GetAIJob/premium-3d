import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Box, Film, Zap, Globe } from 'lucide-react'
import { techSlides } from '@/data/portfolio-data'
import type { TechSlide } from '@/types'

gsap.registerPlugin(ScrollTrigger)

const icons = { Box, Film, Zap, Globe }

function TechSlideCard({ slide, index }: { slide: TechSlide; index: number }) {
  const IconComponent = icons[slide.icon as keyof typeof icons]

  return (
    <div
      className="tech-slide flex-shrink-0 w-screen h-screen flex items-center justify-center px-8 md:px-20"
      style={{ background: index % 2 === 0 ? '#050505' : '#070707' }}
    >
      <div className="max-w-2xl w-full">
        {/* Tag */}
        <div className="flex items-center gap-4 mb-10">
          <span
            className="text-[10px] tracking-[0.5em] uppercase font-mono"
            style={{ color: 'rgba(0,255,255,0.5)' }}
          >
            {slide.tag}
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: 'rgba(0,255,255,0.15)' }}
          />
        </div>

        {/* Icon + Title */}
        <div className="flex items-start gap-6 mb-8">
          <div
            className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-sm"
            style={{
              background: 'rgba(0,255,255,0.06)',
              border: '1px solid rgba(0,255,255,0.2)',
              boxShadow: '0 0 30px rgba(0,255,255,0.1)',
            }}
          >
            <IconComponent size={24} style={{ color: '#00FFFF' }} />
          </div>

          <div>
            <p
              className="text-xs tracking-[0.35em] uppercase mb-1"
              style={{ color: 'rgba(0,255,255,0.6)' }}
            >
              {slide.subtitle}
            </p>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight"
              style={{ color: '#f5f5f5' }}
            >
              {slide.title}
            </h2>
          </div>
        </div>

        {/* Body copy */}
        <p
          className="text-xl md:text-2xl font-light leading-relaxed"
          style={{ color: '#a3a3a3' }}
        >
          {slide.body}
        </p>

        {/* Slide progress dots */}
        <div className="flex gap-2 mt-14">
          {techSlides.map((_, i) => (
            <div
              key={i}
              className="h-px transition-all duration-300"
              style={{
                width: i === index ? '32px' : '12px',
                background:
                  i === index
                    ? '#00FFFF'
                    : 'rgba(255,255,255,0.15)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Large background number */}
      <div
        className="absolute right-8 md:right-20 bottom-20 font-black text-[20vw] leading-none select-none pointer-events-none"
        style={{ color: 'rgba(0,255,255,0.03)' }}
      >
        {String(index + 1).padStart(2, '0')}
      </div>
    </div>
  )
}

export function TechStack() {
  const sectionRef = useRef<HTMLElement>(null)
  const slidesRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!sectionRef.current || !slidesRef.current) return

    const slides = slidesRef.current.querySelectorAll<HTMLElement>('.tech-slide')
    const numSlides = slides.length

    gsap.to(slidesRef.current, {
      xPercent: -100 * (numSlides - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 0.8,
        snap: 1 / (numSlides - 1),
        end: () => `+=${window.innerWidth * (numSlides - 1)}`,
      },
    })

    // Fade in each slide's content
    slides.forEach((slide, i) => {
      const content = slide.querySelector('.max-w-2xl')
      if (!content || i === 0) return
      gsap.fromTo(
        content,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: `${((i - 0.3) / (numSlides - 1)) * 100}% top`,
            end: `${(i / (numSlides - 1)) * 100}% top`,
            scrub: false,
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      id="tech"
      className="tech-stack-wrapper relative h-screen"
    >
      {/* Section label */}
      <div
        className="absolute top-10 left-1/2 -translate-x-1/2 z-20 text-center"
      >
        <p
          className="text-[10px] tracking-[0.5em] uppercase"
          style={{ color: 'rgba(0,255,255,0.4)' }}
        >
          The Technology
        </p>
      </div>

      {/* Horizontal slides track */}
      <div
        ref={slidesRef}
        className="flex h-screen will-change-transform"
        style={{ width: `${techSlides.length * 100}vw` }}
      >
        {techSlides.map((slide, i) => (
          <TechSlideCard key={slide.id} slide={slide} index={i} />
        ))}
      </div>
    </section>
  )
}
