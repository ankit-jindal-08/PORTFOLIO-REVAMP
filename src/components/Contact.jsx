import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { cn } from '../utils/cn'
import { contactInfo } from '../data/contactInfo'

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(10, 'Message should be at least 10 characters'),
})

const CONTACT_ROWS = [
  { icon: Mail, label: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { icon: Phone, label: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: contactInfo.location, href: null },
]

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(contactSchema) })

  const onSubmit = async (data) => {
    setStatus('loading')
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error('Request failed')

      setStatus('success')
      toast.success("Message sent — I'll get back to you soon!")
      reset()
      setTimeout(() => setStatus('idle'), 2500)
    } catch (error) {
      setStatus('idle')
      toast.error('Something went wrong. Please try again.')
    }
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-heading">Let&apos;s build something fast and conversion-ready.</h2>
            <p className="mt-4 text-white/60">
              Have a Shopify project, migration, or performance problem? Send a message and
              I&apos;ll reply within a day or two.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {CONTACT_ROWS.map((row) => {
                const Icon = row.icon
                const content = (
                  <span className="flex items-center gap-3 text-sm text-white/70">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-accent-300">
                      <Icon size={16} />
                    </span>
                    {row.label}
                  </span>
                )
                return row.href ? (
                  <a key={row.label} href={row.href} className="w-fit transition-colors hover:text-white">
                    {content}
                  </a>
                ) : (
                  <div key={row.label}>{content}</div>
                )
              })}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="glass-panel flex flex-col gap-5 p-6 lg:col-span-3 sm:p-8"
          >
            <Field label="Name" error={errors.name?.message}>
              <motion.input
                {...register('name')}
                type="text"
                placeholder="Your name"
                whileFocus={{ borderColor: 'rgba(124,92,255,0.6)' }}
                className={cn(
                  'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none',
                  errors.name && 'border-red-500/60'
                )}
              />
            </Field>

            <Field label="Email" error={errors.email?.message}>
              <motion.input
                {...register('email')}
                type="email"
                placeholder="you@company.com"
                whileFocus={{ borderColor: 'rgba(124,92,255,0.6)' }}
                className={cn(
                  'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none',
                  errors.email && 'border-red-500/60'
                )}
              />
            </Field>

            <Field label="Message" error={errors.message?.message}>
              <motion.textarea
                {...register('message')}
                rows={5}
                placeholder="Tell me about your project..."
                whileFocus={{ borderColor: 'rgba(124,92,255,0.6)' }}
                className={cn(
                  'w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none',
                  errors.message && 'border-red-500/60'
                )}
              />
            </Field>

            <motion.button
              type="submit"
              disabled={status === 'loading'}
              whileHover={{ scale: status === 'idle' ? 1.02 : 1 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary mt-2 w-full disabled:opacity-70"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send size={16} />
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-medium uppercase tracking-wide text-white/40">{label}</span>
      {children}
      {error && <span className="text-xs text-red-400">{error}</span>}
    </label>
  )
}
