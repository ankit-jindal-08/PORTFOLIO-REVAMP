import { motion } from 'framer-motion'
import { useCountUp } from '../hooks/useCountUp'

const STATS = [
  { value: 15, suffix: '+', label: 'Storefronts Built' },
  { value: 70, suffix: '%', label: 'Faster Load Speeds' },
  { value: 20, suffix: '%', label: 'Higher Conversion' },
  { value: 2, suffix: '+', label: 'Years Experience' },
]

function StatCard({ stat }) {
  const { ref, display } = useCountUp(stat.value, { suffix: stat.suffix })

  return (
    <div className="glass-panel px-6 py-8 text-center">
      <span ref={ref} className="font-display block text-4xl font-bold text-white sm:text-5xl">
        {display}
      </span>
      <span className="mt-2 block text-sm text-white/50">{stat.label}</span>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">About</span>
            <h2 className="section-heading">
              Building storefronts that load fast, convert well, and scale cleanly.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-white/60 sm:text-lg">
              I'm a Shopify Developer with 2+ years of experience across Shopify Plus, Online
              Store 2.0, and custom Checkout UI Extensions. I work closely with design and growth
              teams to turn ambitious storefront ideas into fast, accessible, conversion-focused
              builds — from theme architecture to metafield-driven personalization.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/60 sm:text-lg">
              My focus is performance and CRO: every section I ship is measured against Core Web
              Vitals and real conversion impact, not just visual polish.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {STATS.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
