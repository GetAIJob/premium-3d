import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ExternalLink, ArrowUpRight } from 'lucide-react'
import { portfolioItems } from '@/data/portfolio-data'

gsap.registerPlugin(ScrollTrigger)

const categories = ['All', 'Beauty', 'Body Art', 'Premium', 'Wellness', '3D Multi-lang']

function BentoCard({
  item,
  style,
}: {
  item: (typeof portfolioItems)[0]
  style?: React.CSSProperties
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block rounded-sm overflow-hidden cursor-pointer"
      style={{
        ...style,
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={
        hovered
          ? {
              scale: 1.02,
              boxShadow: '0 0 40px rgba(0,255,255,0.12), 0 0 1px rgba(0,255,255,0.3)',
            }
          : {
              scale: 1,
              boxShadow: '0 0 0px rgba(0,255,255,0)',
            }
      }
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* Hover glow overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        animate={
          hovered
            ? { opacity: 1 }
            : { opacity: 0 }
        }
        transition={{ duration: 0.3 }}
        style={{
          background:
            'linear-gradient(135deg, rgba(0,255,255,0.05) 0%, transparent 60%)',
        }}
      />

      {/* Cyan border highlight on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        animate={
          hovered
            ? { opacity: 1 }
            : { opacity: 0 }
        }
        transition={{ duration: 0.3 }}
        style={{
          border: '1px solid rgba(0,255,255,0.25)',
          borderRadius: '2px',
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 p-5 flex flex-col justify-between z-20">
        <div className="flex items-start justify-between">
          {/* Tag */}
          <span
            className="text-[9px] tracking-[0.4em] uppercase px-2.5 py-1 rounded-sm"
            style={{
              background: 'rgba(0,255,255,0.08)',
              border: '1px solid rgba(0,255,255,0.15)',
              color: '#00FFFF',
            }}
          >
            {item.tag}
          </span>

          {/* Arrow icon */}
          <motion.div
            animate={hovered ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 4, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowUpRight size={16} style={{ color: '#00FFFF' }} />
          </motion.div>
        </div>

        <div>
          {/* Category */}
          <p
            className="text-[10px] tracking-[0.3em] uppercase mb-1.5"
            style={{ color: 'rgba(163,163,163,0.6)' }}
          >
            {item.category}
          </p>
          {/* Title */}
          <h3
            className="text-base font-semibold tracking-tight leading-tight mb-1"
            style={{ color: '#f5f5f5' }}
          >
            {item.title}
          </h3>
          {/* Description */}
          <motion.p
            className="text-xs leading-relaxed"
            style={{ color: 'rgba(163,163,163,0.7)' }}
            animate={hovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
            transition={{ duration: 0.2 }}
          >
            {item.description}
          </motion.p>

          {/* Tech tags */}
          <motion.div
            className="flex gap-1.5 mt-2.5 flex-wrap"
            animate={hovered ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.2, delay: 0.05 }}
          >
            {item.tech.map((t) => (
              <span
                key={t}
                className="text-[9px] tracking-wider uppercase px-2 py-0.5"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.5)',
                }}
              >
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Item number watermark */}
      <div
        className="absolute -right-2 -bottom-4 font-black select-none pointer-events-none text-[6rem] leading-none"
        style={{ color: 'rgba(255,255,255,0.025)' }}
      >
        {item.id}
      </div>
    </motion.a>
  )
}

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const [activeFilter, setActiveFilter] = useState('All')

  useGSAP(() => {
    if (!headingRef.current) return
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [])

  const filtered =
    activeFilter === 'All'
      ? portfolioItems
      : portfolioItems.filter((i) => i.tag === activeFilter || i.category === activeFilter)

  // Bento grid layout: assign column spans based on index pattern
  const bentoLayout = [
    { gridColumn: 'span 5', gridRow: 'span 2', minHeight: '420px' },
    { gridColumn: 'span 3', gridRow: 'span 1', minHeight: '200px' },
    { gridColumn: 'span 4', gridRow: 'span 1', minHeight: '200px' },
    { gridColumn: 'span 3', gridRow: 'span 1', minHeight: '200px' },
    { gridColumn: 'span 4', gridRow: 'span 1', minHeight: '200px' },
    { gridColumn: 'span 4', gridRow: 'span 2', minHeight: '420px' },
    { gridColumn: 'span 4', gridRow: 'span 1', minHeight: '200px' },
    { gridColumn: 'span 4', gridRow: 'span 1', minHeight: '200px' },
    { gridColumn: 'span 4', gridRow: 'span 1', minHeight: '200px' },
    { gridColumn: 'span 4', gridRow: 'span 1', minHeight: '200px' },
  ]

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative px-6 md:px-12 py-32 max-w-screen-2xl mx-auto"
    >
      {/* Header */}
      <div ref={headingRef} className="mb-16">
        <p
          className="text-[10px] tracking-[0.5em] uppercase mb-4"
          style={{ color: 'rgba(0,255,255,0.5)' }}
        >
          Portfolio
        </p>
        <div className="flex items-end justify-between flex-wrap gap-8">
          <h2
            className="text-4xl md:text-6xl font-black tracking-tight"
            style={{ color: '#f5f5f5' }}
          >
            Selected Works
            <span className="text-gradient-cyan"> 2024—2025</span>
          </h2>

          {/* Filter */}
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className="text-xs tracking-wider uppercase px-4 py-2 transition-all duration-200"
                style={
                  activeFilter === cat
                    ? {
                        background: 'rgba(0,255,255,0.1)',
                        border: '1px solid rgba(0,255,255,0.4)',
                        color: '#00FFFF',
                      }
                    : {
                        background: 'transparent',
                        border: '1px solid rgba(255,255,255,0.08)',
                        color: 'rgba(255,255,255,0.4)',
                      }
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div
        className="grid gap-3"
        style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}
      >
        {filtered.map((item, i) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            style={bentoLayout[i % bentoLayout.length]}
          >
            <BentoCard
              item={item}
              style={{ height: '100%', width: '100%' }}
            />
          </motion.div>
        ))}
      </div>

      {/* View all CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' as const }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex justify-center mt-16"
      >
        <a
          href="https://risesitelab.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 text-sm font-medium tracking-wider uppercase transition-all duration-300"
          style={{ color: 'rgba(255,255,255,0.4)' }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = '#00FFFF')
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')
          }
        >
          <span>View All Projects</span>
          <ExternalLink size={14} />
        </a>
      </motion.div>
    </section>
  )
}
