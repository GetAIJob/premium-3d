import { useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { MessageCircle, Mail, ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!contentRef.current) return
    gsap.fromTo(
      contentRef.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative px-6 md:px-12 py-32 overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center bottom, rgba(0,255,255,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div ref={contentRef}>
          {/* Label */}
          <p
            className="text-[10px] tracking-[0.5em] uppercase mb-6"
            style={{ color: 'rgba(0,255,255,0.5)' }}
          >
            Start a Project
          </p>

          {/* Headline */}
          <h2
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] mb-8"
          >
            <span style={{ color: '#f5f5f5' }}>Let's Build the </span>
            <span className="text-gradient-cyan">Future.</span>
          </h2>

          {/* Sub */}
          <p
            className="text-lg md:text-xl font-light leading-relaxed mb-16 max-w-xl mx-auto"
            style={{ color: '#a3a3a3' }}
          >
            Ready to transform your digital presence? We design, build, and
            deploy premium web experiences that outperform the competition.
          </p>

          {/* Contact CTAs */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a
              href="https://wa.me/32471725086"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-wider uppercase transition-all duration-300"
              style={{
                background: 'rgba(0,255,255,0.08)',
                border: '1px solid rgba(0,255,255,0.35)',
                color: '#00FFFF',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0,255,255,0.14)'
                e.currentTarget.style.boxShadow = '0 0 30px rgba(0,255,255,0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0,255,255,0.08)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
              <ArrowUpRight size={14} className="opacity-60" />
            </a>

            <a
              href="mailto:hello@risesitelab.com"
              className="group flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-wider uppercase transition-all duration-300"
              style={{
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.5)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'
                e.currentTarget.style.color = '#f5f5f5'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                e.currentTarget.style.color = 'rgba(255,255,255,0.5)'
              }}
            >
              <Mail size={16} />
              <span>hello@risesitelab.com</span>
            </a>
          </div>

          {/* Stats row */}
          <div
            className="flex items-center justify-center gap-12 mt-20 pt-12 flex-wrap"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
          >
            {[
              { value: '10+', label: 'Sites Delivered' },
              { value: '< 2s', label: 'Load Time' },
              { value: '6', label: 'Countries' },
              { value: '100%', label: 'Client Approval' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="text-center"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <p
                  className="text-3xl font-black tracking-tight mb-1"
                  style={{ color: '#00FFFF' }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-[10px] tracking-[0.35em] uppercase"
                  style={{ color: 'rgba(163,163,163,0.6)' }}
                >
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
