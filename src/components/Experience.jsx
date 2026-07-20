import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Gauge, TrendingUp, Users } from 'lucide-react'
import { useGsapAnimation } from '../hooks/useGsapAnimation'
import { experience } from '../data/experience'

gsap.registerPlugin(ScrollTrigger)

const ACHIEVEMENT_ICONS = {
  speed: Gauge,
  conversion: TrendingUp,
  engagement: Users,
}

export default function Experience() {
  const scopeRef = useGsapAnimation((scope) => {
    gsap.fromTo(
      '[data-timeline-fill]',
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        transformOrigin: 'top',
        scrollTrigger: {
          trigger: scope,
          start: 'top 70%',
          end: 'bottom 80%',
          scrub: 0.6,
        },
      }
    )

    const cards = gsap.utils.toArray('[data-timeline-card]')
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          delay: (i % 2) * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        }
      )
    })
  }, [])

  return (
    <section id="experience" ref={scopeRef} className="py-24 sm:py-32">
      <div className="section-container">
        <div className="mb-16 max-w-2xl">
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-heading">Where I&apos;ve shipped Shopify work that moved the needle.</h2>
        </div>

        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2">
            <div
              data-timeline-fill
              className="h-full w-full origin-top bg-gradient-to-b from-accent-400 via-accent to-mint"
            />
          </div>

          <div className="flex flex-col gap-14">
            {experience.map((job, index) => (
              <div
                key={job.id}
                className={`relative flex flex-col gap-6 sm:flex-row sm:items-start ${
                  index % 2 === 1 ? 'sm:flex-row-reverse' : ''
                }`}
              >
                <div className="absolute left-[13px] top-1.5 z-10 h-3.5 w-3.5 rounded-full border-2 border-base-900 bg-accent-400 shadow-glow-sm sm:left-1/2 sm:-translate-x-1/2" />

                <div className="hidden flex-1 sm:block" />

                <motion.div
                  data-timeline-card
                  whileHover={{ y: -4, borderColor: 'rgba(124,92,255,0.4)' }}
                  transition={{ duration: 0.25 }}
                  className="glass-panel ml-10 flex-1 p-6 opacity-0 sm:ml-0 sm:p-7"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-white">{job.company}</h3>
                    <span className="text-xs font-medium uppercase tracking-wide text-accent-300">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-white/60">
                    {job.role} · {job.location}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/60">{job.summary}</p>

                  <ul className="mt-5 flex flex-col gap-3">
                    {job.achievements.map((achievement) => {
                      const Icon = ACHIEVEMENT_ICONS[achievement.type] ?? TrendingUp
                      return (
                        <li key={achievement.text} className="flex gap-3 text-sm text-white/70">
                          <Icon size={16} className="mt-0.5 shrink-0 text-mint" />
                          <span>{achievement.text}</span>
                        </li>
                      )
                    })}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
