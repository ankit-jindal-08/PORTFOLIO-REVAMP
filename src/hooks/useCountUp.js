import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Animates a numeric counter from 0 to `value` once the element scrolls
 * into view. Drives the displayed text through React state (not direct
 * DOM mutation) so it can't be clobbered by React re-rendering the node.
 */
export function useCountUp(value, { suffix = '', duration = 1.6, decimals = 0 } = {}) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(`0${suffix}`)

  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const counter = { val: 0 }
    const tween = gsap.to(counter, {
      val: value,
      duration,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: node,
        start: 'top 85%',
        once: true,
      },
      onUpdate: () => setDisplay(`${counter.val.toFixed(decimals)}${suffix}`),
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, suffix, duration, decimals])

  return { ref, display }
}
