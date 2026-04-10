import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Menu, X } from 'lucide-react'
import { useScrollProgress } from '@/hooks/useScrollProgress'

gsap.registerPlugin(ScrollTrigger)

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#tech', label: 'Tech Stack' },
  { href: '#gallery', label: 'Portfolio' },
  { href: '#contact', label: 'Contact' },
]

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const progress = useScrollProgress()

  useGSAP(() => {
    if (!navRef.current) return
    ScrollTrigger.create({
      start: 'top -80',
      onUpdate: (self) => {
        if (!navRef.current) return
        navRef.current.style.background =
          self.progress > 0
            ? 'rgba(5,5,5,0.85)'
            : 'transparent'
        navRef.current.style.backdropFilter =
          self.progress > 0 ? 'blur(12px)' : 'none'
        navRef.current.style.borderBottomColor =
          self.progress > 0
            ? 'rgba(255,255,255,0.06)'
            : 'transparent'
      },
    })
  }, [])

  return (
    <>
      <motion.nav
        ref={navRef}
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{ borderBottom: '1px solid transparent' }}
      >
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo('#home')}
            className="flex items-center gap-2.5 group"
          >
            <div
              className="w-5 h-5 rounded-sm flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(0,255,255,0.4)]"
              style={{
                background: 'rgba(0,255,255,0.1)',
                border: '1px solid rgba(0,255,255,0.3)',
              }}
            >
              <div
                className="w-2 h-2 rounded-sm"
                style={{ background: '#00FFFF' }}
              />
            </div>
            <span
              className="text-sm font-semibold tracking-[0.15em] uppercase transition-colors duration-300 group-hover:text-[#00FFFF]"
              style={{ color: '#f5f5f5' }}
            >
              GrowthSite Lab
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-xs tracking-[0.3em] uppercase transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.45)' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = '#00FFFF')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')
                }
              >
                {link.label}
              </button>
            ))}

            <a
              href="https://wa.me/32471725086"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-[0.3em] uppercase px-5 py-2.5 transition-all duration-200"
              style={{
                background: 'rgba(0,255,255,0.08)',
                border: '1px solid rgba(0,255,255,0.3)',
                color: '#00FFFF',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0,255,255,0.15)'
                e.currentTarget.style.boxShadow =
                  '0 0 20px rgba(0,255,255,0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0,255,255,0.08)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              Get Started
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            style={{ color: '#f5f5f5' }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Scroll progress bar */}
        <div
          className="absolute bottom-0 left-0 h-px transition-all duration-100"
          style={{
            width: `${progress * 100}%`,
            background: 'linear-gradient(to right, transparent, #00FFFF, rgba(0,255,255,0.3))',
          }}
        />
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 z-40 py-6 px-6 md:hidden"
            style={{
              background: 'rgba(5,5,5,0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(0,255,255,0.1)',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => {
                  scrollTo(link.href)
                  setMobileOpen(false)
                }}
                className="block w-full text-left py-4 text-sm tracking-[0.3em] uppercase"
                style={{
                  color: 'rgba(255,255,255,0.6)',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
