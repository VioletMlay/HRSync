'use client'
import AnimateIn from '@/components/ui/AnimateIn'
import Icon from '@/components/ui/Icon'

interface FeatureCardProps {
  icon: string
  title: string
  description: string
  iconBg: string
  iconColor: string
  delay?: number
}

function FeatureCard({ icon, title, description, iconBg, iconColor, delay = 0 }: FeatureCardProps) {
  return (
    <AnimateIn delay={delay} className="h-full">
      <div className="bg-white p-8 rounded-2xl border border-outline-variant/50 hover-lift h-full flex flex-col">
        <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center mb-6`}>
          <Icon name={icon} className={iconColor} size={24} />
        </div>
        <h3 className="text-xl font-semibold mb-3 text-on-surface">{title}</h3>
        <p className="text-sm text-on-surface-variant leading-relaxed flex-1">{description}</p>
        <button className="mt-6 text-sm font-semibold text-primary hover:text-primary/80 transition-colors flex items-center gap-2">
          Learn more
          <Icon name="arrow_forward" size={16} />
        </button>
      </div>
    </AnimateIn>
  )
}

const FEATURES = [
  {
    icon: 'groups',
    title: 'Employee Hub',
    description:
      'Centralized profiles for your entire workforce with secure document storage and role-based access controls.',
    iconBg: 'bg-primary-fixed',
    iconColor: 'text-primary',
  },
  {
    icon: 'calendar_today',
    title: 'Smart Attendance',
    description:
      'Automated clock-in/out systems with geofencing and real-time reporting for shift managers.',
    iconBg: 'bg-secondary-fixed',
    iconColor: 'text-secondary',
  },
  {
    icon: 'beach_access',
    title: 'Leave Flow',
    description:
      'Streamlined request workflows and automated balance tracking to prevent scheduling conflicts.',
    iconBg: 'bg-tertiary-fixed',
    iconColor: 'text-tertiary',
  },
  {
    icon: 'trending_up',
    title: 'Growth Loop',
    description:
      'Continuous feedback cycles and structured appraisal tools to foster professional development.',
    iconBg: 'bg-error-container',
    iconColor: 'text-error',
  },
  {
    icon: 'payments',
    title: 'Payroll Engine',
    description:
      'Automated multi-currency payroll with tax compliance templates and direct deposit integrations.',
    iconBg: 'bg-secondary-fixed',
    iconColor: 'text-secondary',
  },
  {
    icon: 'insights',
    title: 'Analytics Suite',
    description:
      'Real-time HR dashboards and predictive analytics to drive strategic workforce decisions.',
    iconBg: 'bg-primary-fixed',
    iconColor: 'text-primary',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
      <AnimateIn className="text-center mb-20">
        <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-4">
          Product Features
        </span>
        <h2 className="text-4xl lg:text-5xl font-semibold text-on-surface mb-6 tracking-tight">
          Empowering Modern Teams
        </h2>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
          Discover tools designed to handle every stage of the employee lifecycle with surgical precision.
        </p>
      </AnimateIn>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {FEATURES.map((f, i) => (
          <FeatureCard key={f.title} {...f} delay={i * 80} />
        ))}
      </div>
    </section>
  )
}
