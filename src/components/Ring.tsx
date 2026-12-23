import { Component, lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { ringSrc } from '../content/assets'
import { ringBuilds } from '../content/builds'
import { COUNT, DISTANCE, frontOf, newRing, RADIUS, STEP } from '../lib/ring'

// The only import of the 3D stack: nothing in the entry chunk may import three, @react-three/* or gsap.
const RingScene = lazy(() => import('./RingScene'))

class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function canRender3d() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false
  const gl = document.createElement('canvas').getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return !!gl
}

export function Ring() {
  const [ring] = useState(newRing)
  const [front, setFront] = useState(0)
  const [touched, setTouched] = useState(false)
  const [load, setLoad] = useState(false)
  const [ready, setReady] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; turn: number; active: boolean } | null>(null)

  useEffect(
    () =>
      ring.subscribe(() => {
        track.current?.style.setProperty('--turn', String(ring.position))
        setFront(frontOf(ring.position))
      }),
    [ring],
  )

  useEffect(() => {
    if (!canRender3d()) return
    let idle = 0
    let timer = 0
    const start = () => setLoad(true)
    const frame = requestAnimationFrame(() => {
      if (window.requestIdleCallback) idle = window.requestIdleCallback(start, { timeout: 2500 })
      else timer = window.setTimeout(start, 1200)
    })
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      if (idle) window.cancelIdleCallback(idle)
    }
  }, [])

  const turnTo = (value: number) => {
    setTouched(true)
    ring.set(value)
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    turnTo(Math.round(ring.turn) + (e.key === 'ArrowRight' ? 1 : -1))
  }
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return
    drag.current = { x: e.clientX, y: e.clientY, turn: ring.turn, active: false }
  }
  const onMove = (e: PointerEvent) => {
    const d = drag.current
    if (!d) return
    // The button was released outside the stage before the drag captured the pointer.
    if (e.buttons === 0) return onUp()
    const dx = e.clientX - d.x
    if (!d.active) {
      // Horizontal only: a mostly vertical gesture stays a page scroll.
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return
      d.active = true
      stage.current!.setPointerCapture(e.pointerId)
      stage.current!.classList.add('is-dragging')
      setTouched(true)
    }
    ring.set(d.turn - dx / (stage.current!.clientWidth * 0.3))
  }
  const onUp = () => {
    if (drag.current?.active) {
      stage.current!.classList.remove('is-dragging')
      ring.set(Math.round(ring.turn))
    }
    drag.current = null
  }

  const item = ringBuilds[front]
  return (
    <div className="ring" role="group" aria-roledescription="carousel" aria-label="Screenshots of selected builds" onKeyDown={onKey}>
      <div
        ref={stage}
        className={`stage${ready ? ' is-3d' : ''}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        style={{ '--radius': RADIUS, '--distance': DISTANCE, '--step': `${STEP}deg` } as CSSProperties}
      >
        <div className="poster" aria-hidden="true">
          <div ref={track} className="track">
            {ringBuilds.map((b, i) => {
              // Only the front faces are fetched up front; the far side follows the first interaction.
              const near = Math.min(i, COUNT - i) <= 2
              return (
                <div key={b.slug} className="face" style={{ '--i': i } as CSSProperties}>
                  {(near || touched) && <img src={ringSrc(b.slug)} alt="" width="512" height="320" draggable={false} fetchPriority={i === 0 ? 'high' : 'low'} />}
                </div>
              )
            })}
          </div>
        </div>
        {load && (
          <Quiet>
            <Suspense fallback={null}>
              <RingScene ring={ring} onReady={setReady} />
            </Suspense>
          </Quiet>
        )}
      </div>
      <div className="ring-bar">
        <button type="button" className="arrow" aria-label="Previous screenshot" onClick={() => turnTo(Math.round(ring.turn) - 1)}>
          <span aria-hidden="true">←</span>
        </button>
        <p className="caption" aria-live="polite" aria-atomic="true">
          <a href={item.url} rel="noopener">
            {item.name}
          </a>
          <span>{item.type}</span>
        </p>
        <button type="button" className="arrow" aria-label="Next screenshot" onClick={() => turnTo(Math.round(ring.turn) + 1)}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}
