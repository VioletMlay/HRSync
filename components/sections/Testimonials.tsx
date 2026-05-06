'use client'
import AnimateIn from '@/components/ui/AnimateIn'
import Icon from '@/components/ui/Icon'

const TESTIMONIALS = [
  {
    quote:
      '"HRSync transformed our hiring process. We reduced time-to-hire by 50% in just three months. The interface is exceptionally intuitive."',
    name: 'Sarah Jenkins',
    role: 'HR Director at TechFlow',
    avatarId:
      'AB6AXuDjmP2DSphmI2tfkUFmQp6wnsZWe-32PDYaHv6c4pGDfWdElKPz19bhmX0xxYaLm5wKj0qbn8qfNPAsQHt_0L6QqimsGdqNhltdpuQmSv11PQC1MBHYIRsXszZ47yksiMrGr-tw_cgOWW9ApZvBDLM79kGU2CeAmcW93wEPLNTB7vlDydZPVC5lgSHCuZfQd6v28rpGnzOrzDjwqeZNGniXgBt_OJNfwjduFAPQ1oDiZz_B7bfconD7U5ucnn6IT4FBKrd-ooGttJs',
  },
  {
    quote:
      '"The performance review module is a game changer. It actually makes people want to engage in constructive feedback sessions."',
    name: 'Mark Thompson',
    role: 'COO at GlobalLogistics',
    avatarId:
      'AB6AXuBZTLQOm7umUku1U_PYOBUG4rabOR9FmgbCeWSmwXyoKKGJFdrjle8hjhkN9jfYljXPc33WnIPR1hGxH_mcmRi5I0358l82VyqgiiSzjz0wzK7i0__2WBFcrweBXyNM1wMqvBIdTIopGpsd1hwkGDy9SHGKmF-dW10Oid-cf64sW-cwvcTPjM7YbpeTh4BNqaW3-L7tkottkQjLGso96cU_4o_TFDuSpvD8xncrhLZaOj341zdLxnRWRIFDqv1niUm1rS6u1GrTDVA',
  },
  {
    quote:
      '"Security was our top priority, and HRSync exceeded all our requirements. Reliable, fast, and remarkably secure."',
    name: 'Elena Rodriguez',
    role: 'IT Manager at SecureBank',
    avatarId:
      'AB6AXuACQ1zITUhSNNSe_VeMvz1zOmPFVxs7gR_FWpFkdnGrbmx9mgs4C6ItOdBv3YRpYQOSd2QfMnErAOCwlFDeG1GWPRtLjNWNOxa6QzutrO2McMB1eiTMIkH-AYJ05NdGm75TJuNaMgUbeuJ-pjV73DQZDp3WKCuheuXtEVBH62S8W-kP7kVmnUXOxkoIb6BGphsRDeJ1DORem3s_Fvo3FJ4mW2pSyupiykglKZZt-e_YdjCPBhNLL-FqRnLHLoi95j7-YchbNqZz0EI',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 max-w-7xl mx-auto">
      <AnimateIn className="text-center mb-16">
        <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-4">
          Proven Success
        </span>
        <h2 className="text-4xl lg:text-5xl font-semibold text-on-surface tracking-tight mb-4">
          Trusted by Industry Leaders
        </h2>
        <p className="text-lg text-on-surface-variant max-w-xl mx-auto">
          Hear from HR professionals who transformed their operations with HRSync.
        </p>
      </AnimateIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map(({ quote, name, role, avatarId }, i) => (
          <AnimateIn key={name} delay={i * 100}>
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-outline-variant/30 relative hover-lift h-full flex flex-col">
              {/* Decorative quote icon */}
              <Icon
                name="format_quote"
                className="text-primary/15 absolute top-6 right-6"
                size={56}
              />
              {/* Stars */}
              <div className="flex gap-0.5 mb-6">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Icon key={si} name="star" className="text-tertiary" size={16} />
                ))}
              </div>
              <p className="text-base text-on-surface italic mb-8 relative z-10 flex-1 leading-relaxed">
                {quote}
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={`https://lh3.googleusercontent.com/aida-public/${avatarId}`}
                  alt={name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary-fixed"
                />
                <div>
                  <p className="font-bold text-on-surface text-sm">{name}</p>
                  <p className="text-xs text-outline">{role}</p>
                </div>
              </div>
            </div>
          </AnimateIn>
        ))}
      </div>
    </section>
  )
}
