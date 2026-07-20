import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { useGsapAnimation } from '../hooks/useGsapAnimation'
import { contactInfo } from '../data/contactInfo'

const CanvasWrapper = lazy(() => import('../three/CanvasWrapper'))

const TAGLINES = ['Shopify Developer', 'Shopify Plus Expert', 'E-commerce Performance Specialist']

function useTaglineRotation(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    let index = 0
    const tl = gsap.timeline({ repeat: -1 })

    TAGLINES.forEach(() => {
      tl.to(el, { duration: 0.4, opacity: 0, y: -10, ease: 'power2.in' })
        .call(() => {
          index = (index + 1) % TAGLINES.length
          el.textContent = TAGLINES[index]
        })
        .fromTo(el, { opacity: 0, y: 10 }, { duration: 0.4, opacity: 1, y: 0, ease: 'power2.out' })
        .to({}, { duration: 1.8 })
    })

    return () => tl.kill()
  }, [ref])
}

export default function Hero() {
  const taglineRef = useRef(null)
  const [canvasReady, setCanvasReady] = useState(false)

  useTaglineRotation(taglineRef)

  const scopeRef = useGsapAnimation(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo('[data-hero-eyebrow]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo(
        '[data-hero-name]',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.35'
      )
      .fromTo(
        '[data-hero-tagline]',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.45'
      )
      .fromTo(
        '[data-hero-intro]',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.4'
      )
      .fromTo(
        '[data-hero-cta]',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
        '-=0.35'
      )
      .fromTo(
        '[data-hero-social]',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.06 },
        '-=0.3'
      )
  }, [])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      ref={scopeRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-base-900 pt-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-fade" />

      <Suspense fallback={null}>
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <CanvasWrapperLoaded onReady={() => setCanvasReady(true)} Comp={CanvasWrapper} />
        </div>
      </Suspense>

      {!canvasReady && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(124,92,255,0.18),transparent_55%)]" />
      )}

      <div className="section-container relative z-10">
        <div className="max-w-3xl">
          <span data-hero-eyebrow className="section-eyebrow opacity-0">
            <span className="h-1.5 w-1.5 rounded-full bg-mint animate-blink" />
            Available for new projects
          </span>

          <h1
            data-hero-name
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white opacity-0 sm:text-6xl lg:text-7xl"
          >
            Ankit Jindal
          </h1>

          <div data-hero-tagline className="mt-4 h-9 opacity-0 sm:h-10">
            <span
              ref={taglineRef}
              className="font-display text-2xl font-medium text-accent-300 sm:text-3xl"
            >
              {TAGLINES[0]}
            </span>
          </div>

          <p data-hero-intro className="mt-6 max-w-xl text-base leading-relaxed text-white/60 opacity-0 sm:text-lg">
            2+ years building high-performance Shopify Plus storefronts — from Online Store 2.0
            theme architecture to Checkout UI Extensions — focused on speed, conversion, and
            clean code.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <motion.button
              data-hero-cta
              onClick={() => scrollTo('projects')}
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(124,92,255,0.45)' }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary opacity-0"
            >
              View Work
              <ArrowDown size={16} />
            </motion.button>

            <motion.a
              data-hero-cta
              href={contactInfo.resumeUrl}
              download
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-secondary opacity-0"
            >
              Download Resume
              <Download size={16} />
            </motion.a>

            <motion.button
              data-hero-cta
              onClick={() => scrollTo('contact')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-secondary opacity-0"
            >
              Contact Me
              <Mail size={16} />
            </motion.button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            {contactInfo.socials.map((social) => {
              const Icon = social.icon
              const content = (
                <span
                  data-hero-social
                  className="inline-flex items-center gap-2 text-sm text-white/50 opacity-0 transition-colors hover:text-white"
                >
                  <Icon size={16} />
                  {social.text ?? social.label}
                </span>
              )
              return social.href ? (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                >
                  {content}
                </a>
              ) : (
                <span key={social.label}>{content}</span>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function CanvasWrapperLoaded({ Comp, onReady }) {
  useEffect(() => {
    onReady()
  }, [onReady])

  return <Comp />
}
