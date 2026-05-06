'use client'
import { useState, useEffect } from 'react'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setActive(href)
    setMobileOpen(false)
  }

  return (
    <nav
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-outline-variant/20'
          : 'bg-transparent backdrop-blur-none border-b border-transparent'
      )}
    >
      <div className="flex justify-between items-center h-20 px-6 max-w-7xl mx-auto">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group" onClick={() => handleNavClick('#home')}>
          <div className="bg-primary-container p-1.5 rounded-lg group-hover:shadow-md group-hover:shadow-primary/20 transition-all">
            <Icon name="sync_alt" className="text-on-primary" size={24} />
          </div>
          <span className="text-2xl font-bold text-on-surface tracking-tight">HRSync</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => handleNavClick(href)}
              className={cn(
                'text-sm font-semibold transition-colors',
                active === href
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-primary'
              )}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors px-4 py-2">
            Log In
          </button>
          <button className="bg-primary text-on-primary text-sm font-semibold px-5 py-2.5 rounded-lg hover:shadow-lg hover:shadow-primary/25 hover:brightness-110 transition-all active:scale-95">
            Get Started
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-surface-container-low transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          <Icon name={mobileOpen ? 'close' : 'menu'} className="text-on-surface" size={26} />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          'md:hidden overflow-hidden transition-all duration-300 bg-white border-t border-outline-variant/20',
          mobileOpen ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="px-6 py-4 space-y-1">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => handleNavClick(href)}
              className={cn(
                'block py-3 text-sm font-semibold border-b border-outline-variant/15 last:border-0 transition-colors',
                active === href
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-primary'
              )}
            >
              {label}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <button className="text-sm font-semibold text-on-surface-variant hover:text-primary text-left transition-colors">
              Log In
            </button>
            <button className="bg-primary text-on-primary text-sm font-semibold px-6 py-3 rounded-lg w-full active:scale-95 transition-all">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
