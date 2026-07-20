import { useRef } from 'react'
import gsap from 'gsap'
import { useGsapAnimation } from './useGsapAnimation'

/**
 * Infinite horizontal marquee using the xPercent wrap technique.
 * Pauses on hover/focus, resumes on leave. Attach `containerRef`
 * to the outer wrapper and `trackRef` to the element holding the
 * (duplicated) content.
 */
export function useMarquee({ speed = 40 } = {}) {
  const trackRef = useRef(null)
  const tweenRef = useRef(null)

  const containerRef = useGsapAnimation((scope) => {
    const track = scope.querySelector('[data-marquee-track]')
    if (!track) return

    const width = track.scrollWidth / 2
    const duration = width / speed

    tweenRef.current = gsap.fromTo(
      track,
      { xPercent: 0 },
      { xPercent: -50, duration, ease: 'none', repeat: -1 }
    )
  }, [speed])

  const pause = () => tweenRef.current?.pause()
  const resume = () => tweenRef.current?.play()

  return { containerRef, trackRef, pause, resume }
}
