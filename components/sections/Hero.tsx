'use client'
import AnimateIn from '@/components/ui/AnimateIn'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'

const CHART_BARS = [40, 65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95]

function DashboardMockup() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden shadow-2xl">
      {/* Browser chrome */}
      <div className="bg-surface-container-highest px-4 py-3 flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-error/50" />
          <div className="w-3 h-3 rounded-full bg-tertiary/50" />
          <div className="w-3 h-3 rounded-full bg-secondary/50" />
        </div>
        <div className="flex-1 bg-white/60 rounded-md h-5 mx-2" />
        <Icon name="refresh" className="text-outline/50" size={16} />
      </div>

      {/* Dashboard body */}
      <div className="bg-surface-container-low p-4 space-y-3">
        {/* Stat cards */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Employees', value: '1,284', sub: '↑ 12%', color: 'text-primary', bg: 'bg-primary-fixed' },
            { label: 'On Leave', value: '24', sub: 'This week', color: 'text-tertiary', bg: 'bg-tertiary-fixed' },
            { label: 'Open Roles', value: '8', sub: 'Hiring now', color: 'text-secondary', bg: 'bg-secondary-fixed' },
          ].map(({ label, value, sub, color, bg }) => (
            <div key={label} className="bg-white rounded-xl p-3 shadow-sm">
              <div className={`w-6 h-6 ${bg} rounded-md mb-2`} />
              <div className={`text-xl font-bold ${color}`}>{value}</div>
              <div className="text-[10px] text-on-surface-variant font-medium">{label}</div>
              <div className="text-[10px] text-outline">{sub}</div>
            </div>
          ))}
        </div>

        {/* Bar chart */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-semibold text-on-surface">Workforce Overview</span>
            <span className="bg-primary-fixed text-primary text-[10px] font-bold px-2 py-0.5 rounded-md">This Month</span>
          </div>
          <div className="flex items-end gap-1 h-16">
            {CHART_BARS.map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t-sm transition-all ${
                  i === CHART_BARS.length - 1 ? 'bg-primary' : 'bg-primary-fixed'
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* Activity feed */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="text-xs font-semibold text-on-surface mb-3">Recent Activity</div>
          <div className="space-y-2">
            {[
              { text: 'New hire onboarded — Engineering', time: '2m ago', dot: 'bg-secondary' },
              { text: 'Leave request approved — Design', time: '15m ago', dot: 'bg-primary' },
              { text: 'Performance review due Friday', time: '1h ago', dot: 'bg-tertiary' },
            ].map(({ text, time, dot }, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${dot} shrink-0`} />
                <span className="text-[11px] text-on-surface-variant flex-1 truncate">{text}</span>
                <span className="text-[10px] text-outline shrink-0">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-gradient relative min-h-[90vh] flex items-center overflow-hidden py-16 lg:py-24"
    >
      {/* Background blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* ── Left: copy ── */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <AnimateIn delay={100}>
              <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.2] text-on-surface tracking-tighter">
                Simplify Your
                <br />
                <span className="text-primary italic">HR Operations</span>
              </h1>
            </AnimateIn>

            <AnimateIn delay={200}>
              <p className="text-xl text-on-surface-variant max-w-xl mx-auto lg:mx-0 leading-relaxed">
                The all-in-one platform for recruitment, payroll, and engagement. Build a
                high-performing workplace with data-driven insights.
              </p>
            </AnimateIn>

            <AnimateIn delay={300}>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Button size="lg">Start 14-Day Free Trial</Button>
                <Button variant="secondary" size="lg">
                  <Icon name="play_circle" className="text-primary" size={22} />
                  Watch Demo
                </Button>
              </div>
            </AnimateIn>


          </div>

          {/* ── Right: dashboard mockup ── */}
          <div className="lg:col-span-6 relative">
            <AnimateIn delay={150}>
              <DashboardMockup />
            </AnimateIn>

            {/* Floating notification — Payroll */}
            <div className="absolute -top-8 -right-4 glass-card p-3.5 rounded-xl hidden xl:flex items-center gap-3 shadow-xl border border-primary/20 animate-float">
              <div className="w-9 h-9 bg-secondary-fixed rounded-lg flex items-center justify-center shrink-0">
                <Icon name="payments" className="text-secondary" size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-on-surface">Payroll Approved</p>
                <p className="text-[10px] text-outline">Just now</p>
              </div>
            </div>

            {/* Floating notification — Performance */}
            <div className="absolute -bottom-6 -left-6 glass-card p-3.5 rounded-xl hidden xl:flex items-center gap-3 shadow-xl border border-tertiary/20 animate-float-slow">
              <div className="w-9 h-9 bg-tertiary-fixed rounded-lg flex items-center justify-center shrink-0">
                <Icon name="star" className="text-tertiary" size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-on-surface">New Performance Goal</p>
                <p className="text-[10px] text-outline">Marketing Team</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
