import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { blogPosts } from '../data/blog'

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

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function BlogCard({ post }) {
  return (
    <motion.div variants={cardVariants} whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
      <Link
        to={`/blog/${post.slug}`}
        className="glass-panel group flex h-full flex-col p-6 transition-colors hover:border-accent/40 hover:shadow-glow-sm sm:p-7"
      >
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-white/50"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="font-display mt-4 text-lg font-semibold text-white">{post.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">{post.excerpt}</p>

        <div className="mt-6 flex items-center justify-between text-xs text-white/40">
          <span>
            {formatDate(post.date)} · {post.readTime}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-accent-300 transition-transform group-hover:translate-x-1">
            Read
            <ArrowRight size={14} />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}

export default function Blog() {
  return (
    <section id="blog" className="py-24 sm:py-32">
      <div className="section-container">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <span className="section-eyebrow">Blog</span>
          <h2 className="section-heading">Notes on Shopify development, performance, and CRO.</h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
