import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { blogPosts } from '../data/blog'

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function BlogDetail() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!post) {
    return (
      <div className="relative min-h-screen bg-base-900">
        <Navbar />
        <main className="section-container flex min-h-screen flex-col items-center justify-center pt-24 text-center">
          <h1 className="font-display text-3xl font-semibold text-white">Post not found</h1>
          <p className="mt-3 text-white/60">This post doesn&apos;t exist or may have been moved.</p>
          <Link to="/#blog" className="btn-secondary mt-6">
            <ArrowLeft size={16} />
            Back to Blog
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="relative min-h-screen bg-base-900">
      <Navbar />
      <main className="pt-24">
        <article className="section-container max-w-3xl py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/#blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/50 transition-colors hover:text-white"
            >
              <ArrowLeft size={16} />
              Back to Blog
            </Link>

            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-white/50"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
              {post.title}
            </h1>

            <p className="mt-4 text-sm text-white/40">
              {formatDate(post.date)} · {post.readTime}
            </p>

            <div className="glass-panel mt-10 flex flex-col gap-5 p-6 sm:p-8">
              {post.content.map((paragraph, i) => (
                <p key={i} className="text-base leading-relaxed text-white/70">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
