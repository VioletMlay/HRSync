'use client'
import AnimateIn from '@/components/ui/AnimateIn'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

interface PlanProps {
  name: string
  tagline: string
  price: string
  priceSuffix?: string
  features: string[]
  cta: string
  popular?: boolean
  delay?: number
}

function PricingCard({ name, tagline, price, priceSuffix, features, cta, popular, delay = 0 }: PlanProps) {
  return (
    <AnimateIn delay={delay} className="h-full">
      <div
        className={cn(
          'relative p-10 rounded-2xl flex flex-col h-full',
          popular
            ? 'bg-white border-4 border-primary shadow-2xl shadow-primary/10 lg:scale-105'
            : 'bg-white border border-outline-variant/50 hover-lift'
        )}
      >
        {popular && (
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg whitespace-nowrap">
            Most Popular
          </div>
        )}

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-on-surface mb-1">{name}</h3>
          <p className="text-xs text-outline">{tagline}</p>
        </div>

        <div className="flex items-baseline gap-1 mb-8">
          <span className="text-5xl font-extrabold text-on-surface">{price}</span>
          {priceSuffix && <span className="text-outline text-lg">{priceSuffix}</span>}
        </div>

        <ul className="space-y-4 mb-10 flex-1">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm">
              <Icon name="check_circle" className="text-primary mt-0.5 shrink-0" size={20} />
              <span className={popular ? 'font-medium text-on-surface' : 'text-on-surface-variant'}>{f}</span>
            </li>
          ))}
        </ul>

        {popular ? (
          <Button className="w-full py-4 rounded-xl shadow-xl shadow-primary/25 uppercase tracking-wider text-sm">
            {cta}
          </Button>
        ) : (
          <Button variant="outline" className="w-full py-4 rounded-xl text-sm">
            {cta}
          </Button>
        )}
      </div>
    </AnimateIn>
  )
}

const PLANS: PlanProps[] = [
  {
    name: 'Basic',
    tagline: 'Perfect for startups up to 20 users',
    price: '$49',
    priceSuffix: '/mo',
    features: ['Employee Records & Profiles', 'Leave Management', 'Basic Attendance Tracking', 'Email Support'],
    cta: 'Get Started',
  },
  {
    name: 'Professional',
    tagline: 'For scaling mid-market enterprises',
    price: '$129',
    priceSuffix: '/mo',
    features: [
      'Everything in Basic',
      'Performance Reviews',
      'Applicant Tracking System',
      'Custom Workflows',
      'Advanced Reporting',
      'Priority Support',
    ],
    cta: 'Choose Pro Plan',
    popular: true,
  },
  {
    name: 'Enterprise',
    tagline: 'Unlimited scale and custom control',
    price: 'Custom',
    features: [
      'Everything in Professional',
      'Custom Integrations',
      'Advanced SSO/SAML',
      'Dedicated Account Lead',
      'SLA Guarantee',
    ],
    cta: 'Contact Sales',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <AnimateIn className="text-center mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-4">
            Pricing
          </span>
          <h2 className="text-4xl lg:text-5xl font-semibold text-on-surface mb-4 tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-on-surface-variant">
            Scalable plans tailored to your organization&apos;s unique needs. No hidden fees, ever.
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.name} {...plan} delay={i * 100} />
          ))}
        </div>

        <AnimateIn delay={300} className="text-center mt-12">
          <p className="text-sm text-on-surface-variant">
            All plans include a <span className="font-semibold text-on-surface">14-day free trial</span>. No credit card required.
          </p>
        </AnimateIn>
      </div>
    </section>
  )
}
