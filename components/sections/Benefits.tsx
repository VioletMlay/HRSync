'use client'
import AnimateIn from '@/components/ui/AnimateIn'
import Icon from '@/components/ui/Icon'

const BENEFITS = [
  {
    icon: 'timer',
    title: 'Save 40% More Time',
    description:
      'Automate repetitive tasks and significantly reduce administrative overhead across every department.',
  },
  {
    icon: 'rocket_launch',
    title: 'Boost Productivity',
    description:
      'Empower employees with self-service tools that reduce friction and eliminate back-and-forth emails.',
  },
  {
    icon: 'hub',
    title: 'Unified Source of Truth',
    description:
      'One authoritative record for all employee data, accessible securely from anywhere in the world.',
  },
  {
    icon: 'shield',
    title: 'Enterprise-Grade Security',
    description:
      'AES-256 encryption, SSO/SAML, role-based permissions, and SOC 2 Type II compliance by default.',
  },
  {
    icon: 'auto_graph',
    title: 'Data-Driven Decisions',
    description:
      'Surface real-time workforce insights so leaders can act on trends before they become problems.',
  },
  {
    icon: 'integration_instructions',
    title: '200+ Integrations',
    description:
      'Connect seamlessly with your existing tools: Slack, JIRA, Greenhouse, Deel, and many more.',
  },
]

export default function Benefits() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Tonal background */}
      <div className="absolute inset-0 bg-surface-container-low/60" />

      <div className="relative max-w-7xl mx-auto px-6">
        <AnimateIn className="text-center mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-4">
            Why HRSync
          </span>
          <h2 className="text-4xl lg:text-5xl font-semibold text-on-surface mb-4 tracking-tight">
            Built for Outcomes, Not Just Tasks
          </h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            Every feature is designed around a measurable business outcome — time saved, errors
            reduced, employees engaged.
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map(({ icon, title, description }, i) => (
            <AnimateIn key={title} delay={i * 80}>
              <div className="flex flex-col items-start p-8 bg-white rounded-2xl shadow-sm border border-outline-variant/20 hover-lift h-full">
                <div className="bg-primary/10 p-3 rounded-xl mb-6 shrink-0">
                  <Icon name={icon} className="text-primary" size={28} />
                </div>
                <h4 className="text-xl font-semibold mb-3 text-on-surface">{title}</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">{description}</p>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Stats bar */}
        <AnimateIn delay={200}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '10k+', label: 'Companies worldwide' },
              { value: '98%', label: 'Customer satisfaction' },
              { value: '40%', label: 'Time saved on HR tasks' },
              { value: '50+', label: 'Countries supported' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center p-6 bg-white rounded-2xl border border-outline-variant/20">
                <div className="text-4xl font-extrabold text-primary mb-1">{value}</div>
                <div className="text-sm text-on-surface-variant">{label}</div>
              </div>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
