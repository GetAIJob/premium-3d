import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useState } from 'react'

export function WhatsAppCTA() {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.a
      href="https://wa.me/32471725086"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Let's Build the Future — WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 2.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="fixed bottom-8 right-8 z-50 flex items-center gap-3 px-5 py-3.5 rounded-sm cursor-pointer"
      style={{
        background: 'rgba(0,255,255,0.08)',
        border: '1px solid rgba(0,255,255,0.35)',
        backdropFilter: 'blur(12px)',
        boxShadow: hovered
          ? '0 0 40px rgba(0,255,255,0.3), 0 0 80px rgba(0,255,255,0.1)'
          : '0 0 20px rgba(0,255,255,0.1)',
        transition: 'box-shadow 0.3s ease',
      }}
    >
      {/* Pulse ring */}
      <motion.div
        className="absolute inset-0 rounded-sm pointer-events-none"
        animate={{ opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ border: '1px solid rgba(0,255,255,0.5)', scale: 1.08 }}
      />

      <motion.div
        animate={{ rotate: hovered ? [0, -10, 10, 0] : 0 }}
        transition={{ duration: 0.4 }}
      >
        <MessageCircle size={18} style={{ color: '#00FFFF' }} />
      </motion.div>

      <div className="flex flex-col leading-tight">
        <span
          className="text-[9px] tracking-[0.35em] uppercase"
          style={{ color: 'rgba(0,255,255,0.6)' }}
        >
          Let's Build the Future
        </span>
        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="text-[10px] font-medium"
              style={{ color: '#f5f5f5' }}
            >
              +32 471 72 50 86
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.a>
  )
}
