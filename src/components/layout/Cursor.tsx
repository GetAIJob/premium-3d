import { useEffect, useRef } from 'react'

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only show on pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    let dotX = 0, dotY = 0
    let ringX = 0, ringY = 0
    let mouseX = 0, mouseY = 0
    let raf: number

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const animate = () => {
      // Dot follows instantly
      dotX = mouseX
      dotY = mouseY

      // Ring lerps with lag
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotX - 3}px, ${dotY - 3}px)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`
      }

      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(animate)

    // Grow ring on interactive elements
    const onPointerEnter = () => {
      if (ringRef.current) {
        ringRef.current.style.width = '48px'
        ringRef.current.style.height = '48px'
        ringRef.current.style.marginLeft = '-4px'
        ringRef.current.style.marginTop = '-4px'
        ringRef.current.style.borderColor = '#00FFFF'
        ringRef.current.style.opacity = '0.8'
      }
    }
    const onPointerLeave = () => {
      if (ringRef.current) {
        ringRef.current.style.width = '40px'
        ringRef.current.style.height = '40px'
        ringRef.current.style.marginLeft = '0'
        ringRef.current.style.marginTop = '0'
        ringRef.current.style.borderColor = 'rgba(0,255,255,0.5)'
        ringRef.current.style.opacity = '1'
      }
    }

    const interactives = document.querySelectorAll('a, button, [data-cursor="pointer"]')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onPointerEnter)
      el.addEventListener('mouseleave', onPointerLeave)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onPointerEnter)
        el.removeEventListener('mouseleave', onPointerLeave)
      })
    }
  }, [])

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[9999]"
        style={{
          background: '#00FFFF',
          boxShadow: '0 0 8px rgba(0,255,255,0.8)',
          willChange: 'transform',
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[9999] transition-[width,height,border-color,opacity] duration-200"
        style={{
          border: '1px solid rgba(0,255,255,0.5)',
          willChange: 'transform',
        }}
      />
    </>
  )
}
