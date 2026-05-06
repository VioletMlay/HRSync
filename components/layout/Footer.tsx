'use client'
import Icon from '@/components/ui/Icon'

const PRODUCT_LINKS = ['Features', 'Pricing', 'Security', 'Integrations', 'Changelog']
const COMPANY_LINKS = ['About Us', 'Careers', 'Press', 'Privacy Policy', 'Terms']

export default function Footer() {
  return (
    <footer className="bg-on-background text-on-primary-container pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <Icon name="sync_alt" className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold text-surface-bright tracking-tight">HRSync</span>
            </div>
            <p className="text-sm text-outline max-w-xs leading-relaxed">
              The future of HR starts here. Build, scale, and manage your workforce with the
              world&apos;s most intuitive platform.
            </p>
            <div className="flex gap-3">
              {[
                { icon: 'alternate_email', label: 'Twitter' },
                { icon: 'language', label: 'Website' },
                { icon: 'work', label: 'LinkedIn' },
              ].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-outline/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group"
                >
                  <Icon name={icon} className="text-outline group-hover:text-white transition-colors" size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Product links */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-surface-bright mb-6 uppercase tracking-widest text-xs">
              Product
            </h4>
            <ul className="space-y-4">
              {PRODUCT_LINKS.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-outline hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-surface-bright mb-6 uppercase tracking-widest text-xs">
              Company
            </h4>
            <ul className="space-y-4">
              {COMPANY_LINKS.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-outline hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 bg-white/5 p-8 rounded-2xl border border-white/5">
            <h4 className="font-bold text-surface-bright mb-2 uppercase tracking-widest text-xs">
              Subscribe to HR Insights
            </h4>
            <p className="text-xs text-outline mb-5">
              Weekly tips on building great workplaces.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@company.com"
                className="bg-white/10 border-0 rounded-lg px-4 py-3 flex-1 text-white text-sm outline-none focus:ring-1 focus:ring-primary placeholder:text-outline/60"
              />
              <button
                type="submit"
                className="bg-primary text-white p-3 rounded-lg hover:brightness-110 transition-all active:scale-95"
              >
                <Icon name="arrow_forward" size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-outline">© 2026 HRSync Inc. Built with purpose.</p>
          <div className="flex gap-6 text-sm text-outline">
            {['Terms', 'Privacy', 'Cookies'].map((l) => (
              <a key={l} href="#" className="hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
