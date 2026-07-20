import { motion } from 'framer-motion'
import { contactInfo } from '../data/contactInfo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="border-t border-white/10 py-8"
    >
      <div className="section-container flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-sm text-white/40">
          &copy; {year} {contactInfo.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          {contactInfo.socials
            .filter((s) => s.href)
            .map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={social.label}
                  className="text-white/40 transition-colors hover:text-accent-300"
                >
                  <Icon size={18} />
                </a>
              )
            })}
        </div>
      </div>
    </motion.footer>
  )
}
