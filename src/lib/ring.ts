/*
 * One set of numbers drives both the CSS poster and the WebGL ring, so the swap does not move anything.
 * Units are card widths.
 */
export const COUNT = 10
export const STEP = 360 / COUNT
export const CARD_HEIGHT = 0.625
export const GAP_DEG = 3
export const RADIUS = 1 / (((STEP - GAP_DEG) * Math.PI) / 180)
export const DISTANCE = 3.2

export const frontOf = (position: number) => ((Math.round(position) % COUNT) + COUNT) % COUNT

/** `turn` is the position in items; `scroll` is the extra offset the page scroll adds. */
export function newRing() {
  let turn = 0
  let scroll = 0
  const listeners = new Set<() => void>()
  const emit = () => listeners.forEach((f) => f())
  return {
    get position() {
      return turn + scroll
    },
    get turn() {
      return turn
    },
    set(value: number) {
      turn = value
      emit()
    },
    setScroll(value: number) {
      scroll = value
      emit()
    },
    subscribe(f: () => void) {
      listeners.add(f)
      return () => {
        listeners.delete(f)
      }
    },
  }
}
export type Ring = ReturnType<typeof newRing>
