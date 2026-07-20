import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Runs a GSAP animation callback scoped to a ref, with automatic
 * gsap.context() cleanup (kills tweens/ScrollTriggers on unmount).
 * `callback` receives (context, element) and may return a cleanup fn.
 */
export function useGsapAnimation(callback, deps = []) {
  const scopeRef = useRef(null)

  useLayoutEffect(() => {
    if (!scopeRef.current) return undefined

    const ctx = gsap.context(() => {
      callback(scopeRef.current)
    }, scopeRef)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scopeRef
}
