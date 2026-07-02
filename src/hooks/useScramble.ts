import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/lib/utils'

const CHARS = '▚▐░▒▓█<>/\\=+*ABCDEF0123456789'

/**
 * Decodes a string with a cyber "scramble" effect. Returns the current display
 * value plus a ref to attach to a wrapping element (for in-view triggering).
 */
export function useScramble(text: string, { speed = 34, start = true, delay = 0 } = {}) {
  const [display, setDisplay] = useState(prefersReducedMotion() ? text : '')

  useEffect(() => {
    if (!start || prefersReducedMotion()) {
      setDisplay(text)
      return
    }
    let frame = 0
    let raf = 0
    let timeout = 0
    const total = text.length

    const run = () => {
      const reveal = Math.floor(frame / 2)
      let out = ''
      for (let i = 0; i < total; i++) {
        if (i < reveal) out += text[i]
        else if (text[i] === ' ') out += ' '
        else out += CHARS[Math.floor(Math.random() * CHARS.length)]
      }
      setDisplay(out)
      frame++
      if (reveal <= total) raf = window.setTimeout(() => (raf = requestAnimationFrame(run)), 1000 / speed)
    }

    timeout = window.setTimeout(() => (raf = requestAnimationFrame(run)), delay)
    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(raf)
      clearTimeout(raf)
    }
  }, [text, speed, start, delay])

  const ref = useRef<HTMLSpanElement>(null)
  return { display, ref }
}
