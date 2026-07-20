import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { personalProjects } from '../data/personalProjects'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

function PersonalProjectCard({ project }) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -6, borderColor: 'rgba(124,92,255,0.4)' }}
      transition={{ duration: 0.3 }}
      className="glass-panel flex flex-col p-6 transition-shadow hover:shadow-glow-sm sm:p-7"
    >
      <h3 className="font-display text-lg font-semibold text-white">{project.name}</h3>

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

      {(project.githubUrl || project.liveUrl) && (
        <div className="mt-6 flex items-center gap-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/60 transition-colors hover:text-white"
            >
              <Github size={16} />
              Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/60 transition-colors hover:text-white"
            >
              <ExternalLink size={16} />
              Live
            </a>
          )}
        </div>
      )}
    </motion.article>
  )
}

export default function PersonalProjects() {
  return (
    <section id="personal-projects" className="py-24 sm:py-32">
      <div className="section-container">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <span className="section-eyebrow">Side Projects</span>
          <h2 className="section-heading">Things I&apos;ve built outside of client work.</h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {personalProjects.map((project) => (
            <PersonalProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
