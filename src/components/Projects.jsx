import { forwardRef, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Building2 } from 'lucide-react'
import TabSwitcher from './TabSwitcher'
import { projects, projectCategories } from '../data/projects'

const ProjectCard = forwardRef(function ProjectCard({ project }, ref) {
  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={{ y: -6, borderColor: 'rgba(124,92,255,0.4)' }}
      className="glass-panel flex flex-col p-6 transition-shadow hover:shadow-glow-sm sm:p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">{project.brand}</h3>
          <p className="text-sm text-white/50">{project.title}</p>
        </div>
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.brand}`}
            className="mt-1 shrink-0 text-white/30 transition-colors hover:text-accent"
          >
            <ArrowUpRight size={18} />
          </a>
        ) : (
          <ArrowUpRight size={18} className="mt-1 shrink-0 text-white/30" />
        )}
      </div>

      <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/60">
        <Building2 size={12} />
        {project.agencyLabel}
      </span>

      <p className="mt-4 text-sm leading-relaxed text-white/60">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-white/50"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-mint/10 px-3 py-1.5 text-sm font-semibold text-mint">
        {project.result}
      </div>
    </motion.article>
  )
})

export default function Projects() {
  const [activeTab, setActiveTab] = useState('all')

  const filtered = useMemo(
    () => (activeTab === 'all' ? projects : projects.filter((p) => p.agency === activeTab)),
    [activeTab]
  )

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="section-container">
        <div className="mb-10 flex flex-col gap-8 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Projects</span>
            <h2 className="section-heading">Agency client work — Shopify Plus storefronts shipped end to end.</h2>
          </div>

          <TabSwitcher
            tabs={projectCategories}
            activeTab={activeTab}
            onChange={setActiveTab}
            layoutGroupId="projects"
          />
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
