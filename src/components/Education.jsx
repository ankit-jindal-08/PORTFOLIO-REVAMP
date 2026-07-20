import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="glass-panel flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-300">
            <GraduationCap size={26} />
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold text-white">
              B.Tech, Computer Science
            </h3>
            <p className="mt-1 text-white/60">
              Shri Shankaracharya Institute of Professional Management &amp; Technology, Raipur
            </p>
            <p className="mt-1 text-sm text-white/40">06/2019 — 06/2023</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
