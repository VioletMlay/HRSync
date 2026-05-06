'use client'
import { useState } from 'react'
import AnimateIn from '@/components/ui/AnimateIn'
import Icon from '@/components/ui/Icon'

interface FAQItem {
  question: string
  answer: string
}

const FAQS: FAQItem[] = [
  {
    question: 'How secure is my employee data?',
    answer:
      'We use AES-256 encryption at rest and TLS 1.3 for data in transit. Our infrastructure is hosted on ISO 27001 and SOC 2 Type II compliant data centers, ensuring your data remains private and protected at all times. We also offer role-based access controls and full audit logs.',
  },
  {
    question: 'Can I import my existing employee records?',
    answer:
      'Yes! We provide bulk import tools for CSV and Excel files. Our implementation specialists also offer free migration assistance for teams moving from legacy HR systems or spreadsheets. Most migrations complete within a business day.',
  },
  {
    question: 'Does HRSync support international payroll?',
    answer:
      'Our platform supports multi-currency management and local compliance templates for over 50 countries. We also integrate natively with major global payroll providers like Deel and Remote, so you can pay your distributed team with confidence.',
  },
  {
    question: 'Is there a mobile app for employees?',
    answer:
      'Absolutely. Our native iOS and Android apps allow employees to clock in, request leave, view payslips, and participate in performance reviews — directly from their smartphones. The apps are available in 18 languages.',
  },
  {
    question: 'What does onboarding look like?',
    answer:
      'After signing up, your dedicated onboarding specialist walks you through setup via live video sessions. Most teams are fully operational within 5 business days. We also provide a comprehensive knowledge base and 24/7 chat support.',
  },
]

function FAQRow({ question, answer, isOpen, onToggle }: FAQItem & { isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="bg-white border border-outline-variant/30 rounded-2xl overflow-hidden shadow-sm">
      <button
        onClick={onToggle}
        className="flex justify-between items-center p-6 w-full text-left hover:bg-surface-container-low transition-colors gap-4"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-on-surface">{question}</span>
        <Icon
          name="expand_more"
          className={`text-primary transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`}
          size={24}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-64' : 'max-h-0'}`}
      >
        <p className="px-6 pb-6 text-sm text-on-surface-variant leading-relaxed">{answer}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 px-6 max-w-4xl mx-auto">
      <AnimateIn className="text-center mb-16">
        <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-4">
          FAQ
        </span>
        <h2 className="text-4xl font-semibold text-on-surface mb-4 tracking-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-on-surface-variant">
          Everything you need to know about getting started with HRSync.
        </p>
      </AnimateIn>

      <div className="space-y-4">
        {FAQS.map((faq, i) => (
          <AnimateIn key={i} delay={i * 80}>
            <FAQRow
              {...faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          </AnimateIn>
        ))}
      </div>
    </section>
  )
}
