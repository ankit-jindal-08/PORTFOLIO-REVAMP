import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TabSwitcher from './TabSwitcher'
import { skillCategories } from '../data/skills'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045 },
  },
}

const pillVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1 },
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].id)
  const activeCategory = skillCategories.find((c) => c.id === activeTab)

  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="section-container">
        <div className="mb-10 flex flex-col gap-8 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Skills</span>
            <h2 className="section-heading">The stack behind fast, conversion-focused storefronts.</h2>
          </div>

          <TabSwitcher
            tabs={skillCategories}
            activeTab={activeTab}
            onChange={setActiveTab}
            layoutGroupId="skills"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-wrap gap-3"
          >
            {activeCategory.skills.map((skill) => (
              <motion.span
                key={skill}
                variants={pillVariants}
                whileHover={{ scale: 1.06, boxShadow: '0 0 20px rgba(124,92,255,0.35)' }}
                className="glass-panel cursor-default rounded-full px-4 py-2.5 text-sm font-medium text-white/80 transition-colors hover:border-accent/50 hover:text-white"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
