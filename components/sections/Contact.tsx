'use client'
import { useState } from 'react'
import AnimateIn from '@/components/ui/AnimateIn'
import Icon from '@/components/ui/Icon'

const COMPANY_SIZES = [
  '1–20 Employees',
  '21–100 Employees',
  '101–500 Employees',
  '500+ Employees',
]

const PERKS = [
  'No setup fees or hidden costs',
  'Free migration support included',
  '24/7 priority technical support',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    size: COMPANY_SIZES[0],
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputCls =
    'w-full bg-surface-container-low border-0 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-outline/60'

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto mb-12">
      <div className="bg-primary rounded-3xl overflow-hidden flex flex-col lg:flex-row relative">
        {/* Background radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.12)_0%,_transparent_60%)] pointer-events-none" />

        {/* ── Left: pitch ── */}
        <div className="lg:w-1/2 p-10 lg:p-16 text-on-primary flex flex-col justify-center relative z-10">
          <AnimateIn>
            <span className="text-xs font-bold text-on-primary/60 uppercase tracking-[0.2em] block mb-6">
              Get Started Today
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter mb-6 leading-tight">
              Ready to transform your HR?
            </h2>
            <p className="text-lg text-on-primary/80 mb-10 leading-relaxed max-w-md">
              Join thousands of innovative companies building high-performing cultures. Get a
              personalized tour today — free, no obligation.
            </p>
            <ul className="space-y-4">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <Icon name="check" className="text-white" size={14} />
                  </div>
                  <span className="text-sm font-medium">{perk}</span>
                </li>
              ))}
            </ul>
          </AnimateIn>
        </div>

        {/* ── Right: form ── */}
        <div className="lg:w-1/2 p-6 lg:p-10 flex items-center relative z-10">
          <div className="bg-white rounded-2xl p-8 w-full shadow-2xl">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-secondary-fixed rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="check_circle" className="text-secondary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-on-surface mb-2">Demo Request Received!</h3>
                <p className="text-sm text-on-surface-variant">
                  Our team will reach out within 24 hours to schedule your personalized tour.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-on-surface mb-6">Schedule Your Demo</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Jane Smith"
                      required
                      value={form.name}
                      onChange={set('name')}
                      className={inputCls}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface uppercase tracking-wider">
                      Work Email
                    </label>
                    <input
                      type="email"
                      placeholder="jane@company.com"
                      required
                      value={form.email}
                      onChange={set('email')}
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase tracking-wider">
                    Company Name
                  </label>
                  <input
                    type="text"
                    placeholder="Acme Corp"
                    value={form.company}
                    onChange={set('company')}
                    className={inputCls}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase tracking-wider">
                    Company Size
                  </label>
                  <select value={form.size} onChange={set('size')} className={inputCls}>
                    {COMPANY_SIZES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase tracking-wider">
                    Message (optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your main HR challenges..."
                    value={form.message}
                    onChange={set('message')}
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-on-primary font-bold py-4 rounded-xl hover:shadow-2xl hover:brightness-110 shadow-lg active:scale-95 transition-all uppercase tracking-widest text-sm"
                >
                  Request My Demo
                </button>

                <p className="text-xs text-center text-outline">
                  By submitting, you agree to our{' '}
                  <a href="#" className="underline hover:text-primary">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
