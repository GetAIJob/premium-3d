import { createRoot, extend, type ReconcilerRoot } from '@react-three/fiber'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { CylinderGeometry, Group, Mesh, MeshBasicMaterial, SRGBColorSpace, Texture, type PerspectiveCamera, type WebGLRenderer } from 'three'
import { ringSrc } from '../content/assets'
import { ringBuilds } from '../content/builds'
import { CARD_HEIGHT, DISTANCE, GAP_DEG, RADIUS, STEP, type Ring } from '../lib/ring'

/*
 * createRoot + explicit extend() keeps the rest of three.js out of the chunk. Renders only when the ring moves:
 * no render loop, no autoplay.
 */
extend({ CylinderGeometry, Group, Mesh, MeshBasicMaterial })
gsap.registerPlugin(ScrollTrigger)

const rad = (deg: number) => (deg * Math.PI) / 180
const SPAN = rad(STEP - GAP_DEG)
const idle = (f: () => void) => (window.requestIdleCallback ? window.requestIdleCallback(f, { timeout: 400 }) : window.setTimeout(f, 60))

export default function RingScene({ ring, onReady }: { ring: Ring; onReady: (ready: boolean) => void }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current!
    // A fresh canvas per mount: a WebGL context cannot be reused after unmount.
    const canvas = el.appendChild(document.createElement('canvas'))
    const root: ReconcilerRoot<HTMLCanvasElement> = createRoot(canvas)
    const textures: Texture[] = []
    const materials: MeshBasicMaterial[] = []
    const geometry = new CylinderGeometry(RADIUS, RADIUS, CARD_HEIGHT, 16, 1, true, -SPAN / 2, SPAN)
    let group: Group | null = null
    let gl: WebGLRenderer | null = null
    let camera: PerspectiveCamera | null = null
    let draw = () => {}
    let alive = true
    let visible = true
    let frames = 0
    const shown = { value: ring.position }

    const render = () => {
      if (!group || !gl || !camera || !visible || document.hidden) return
      group.rotation.y = -shown.value * rad(STEP)
      draw()
      el.dataset.frames = String(++frames)
    }
    const move = () => {
      const gap = Math.abs(ring.position - shown.value)
      if (gap < 0.001) return
      // While dragging or scrolling the canvas follows the input; arrow steps are eased.
      const direct = el.parentElement!.classList.contains('is-dragging') || gap < 0.35
      gsap.to(shown, { value: ring.position, duration: direct ? 0 : 0.45, ease: 'power2.out', overwrite: true, onUpdate: render })
    }

    /** Field of view that reproduces the CSS perspective of the poster for this box. */
    const fit = () => {
      if (!camera || !gl) return
      const card = Math.min(el.clientWidth * 0.62, 520)
      gl.setSize(el.clientWidth, el.clientHeight, false)
      camera.aspect = el.clientWidth / el.clientHeight
      camera.fov = (2 * Math.atan(el.clientHeight / card / 2 / DISTANCE) * 180) / Math.PI
      camera.updateProjectionMatrix()
    }

    const start = async () => {
      await root.configure({
        frameloop: 'demand',
        flat: true,
        dpr: [1, 1.5],
        gl: { antialias: true, alpha: true, powerPreference: 'high-performance' },
        camera: { position: [0, 0, RADIUS + DISTANCE], fov: 25 },
        size: { width: el.clientWidth, height: el.clientHeight, top: 0, left: 0 },
        onCreated: (state) => {
          gl = state.gl
          camera = state.camera as PerspectiveCamera
          draw = () => state.gl.render(state.scene, state.camera)
        },
      })
      if (!alive) return
      root.render(
        <group ref={(g: Group | null) => void (group = g)}>
          {ringBuilds.map((b, i) => (
            <mesh key={b.slug} rotation={[0, rad(i * STEP), 0]} geometry={geometry}>
              <meshBasicMaterial ref={(m: MeshBasicMaterial | null) => void (m && (materials[i] = m))} color="#E9E5F8" />
            </mesh>
          ))}
        </group>,
      )
      load(0)
    }

    // One texture per idle slot: decode off the main thread, upload, then yield.
    const load = (i: number) => {
      idle(async () => {
        if (!alive || !gl) return
        const image = new Image()
        image.src = ringSrc(ringBuilds[i].slug)
        try {
          await image.decode()
        } catch {
          return // the image ring stays
        }
        if (!alive || !materials[i]) return
        const texture = new Texture(image)
        texture.colorSpace = SRGBColorSpace
        texture.anisotropy = 4
        texture.needsUpdate = true
        gl.initTexture(texture)
        textures.push(texture)
        materials[i].map = texture
        materials[i].color.set('#ffffff')
        materials[i].needsUpdate = true
        if (i + 1 < ringBuilds.length) return load(i + 1)
        fit()
        shown.value = ring.position
        render()
        onReady(true)
      })
    }

    const resize = new ResizeObserver(() => {
      fit()
      render()
    })
    resize.observe(el)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) render()
    })
    observer.observe(el)
    document.addEventListener('visibilitychange', render)
    const lost = () => onReady(false)
    const restored = () => {
      render()
      onReady(true)
    }
    canvas.addEventListener('webglcontextlost', lost)
    canvas.addEventListener('webglcontextrestored', restored)
    const unsubscribe = ring.subscribe(move)

    // Scroll turns the ring (scrub, no pin). ScrollTrigger and the GSAP ticker sleep between scrolls.
    const trigger = ScrollTrigger.create({
      trigger: el.closest('section'),
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      // Whole items only, so the ring never rests between two; move() eases each step.
      onUpdate: (self) => ring.setScroll(Math.round(self.progress * 2)),
    })
    // enable() on an already enabled ScrollTrigger stacks its timers, so it is only called when parked.
    let sleep = 0
    let parked = false
    const park = () => {
      // An arrow step still easing keeps the ticker awake a little longer.
      if (gsap.isTweening(shown)) {
        sleep = window.setTimeout(park, 500)
        return
      }
      ScrollTrigger.disable(false, false)
      gsap.ticker.sleep()
      parked = true
    }
    const wake = () => {
      clearTimeout(sleep)
      if (parked) ScrollTrigger.enable()
      parked = false
      gsap.ticker.wake()
      ScrollTrigger.update()
      sleep = window.setTimeout(park, 700)
    }
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake, { passive: true })
    sleep = window.setTimeout(park, 700)
    void start()

    return () => {
      alive = false
      clearTimeout(sleep)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
      document.removeEventListener('visibilitychange', render)
      unsubscribe()
      if (parked) ScrollTrigger.enable()
      trigger.kill()
      gsap.killTweensOf(shown)
      resize.disconnect()
      observer.disconnect()
      root.unmount()
      geometry.dispose()
      textures.forEach((t) => t.dispose())
      canvas.remove()
      onReady(false)
    }
  }, [ring, onReady])

  return <div ref={host} className="scene" aria-hidden="true" />
}
