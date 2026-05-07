import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const caseStudies = [
  {
    name: 'Sara\nAl-Rashid',
    role: 'Entrepreneur',
    stats: [
      { value: '300k+', label: 'Views' },
      { value: '$270k', label: '', note: 'Sold a AED 25,000,000 property and cashed in 1M in commissions in the first month.' },
    ],
    before: 'She worked with us before when she was selling life insurance then came back when she started real estate.',
    actions: ['Targeted a niche audience', 'Developed a signature series format'],
    impact: 'Becoming a top agent in her niche and generating consistent inbound leads from organic content',
  },
  {
    name: 'Omar\nKhalil',
    role: 'Architect & AI Specialist',
    stats: [
      { value: '15k+', label: 'New Followers', note: 'After 1 studio session' },
      { value: '500k+', label: 'Views' },
      { value: '$25K', label: '', note: 'in cash collected in 2 months' },
    ],
    before: 'Omar had deep expertise but no content strategy to showcase his unique fusion of architecture and AI.',
    actions: ['Built a thought-leadership content pillar', 'Created viral educational format around AI in design'],
    impact: 'Established as a go-to voice in AI-powered architecture, attracting high-value clients and speaking opportunities.',
  },
  {
    name: 'Dr. Maya\nNasser',
    role: 'Cosmetic Dentist',
    stats: [
      { value: '160k+', label: 'New Followers', note: 'in 4-6 months' },
      { value: '25M+', label: 'Views' },
      { value: '1k+', label: 'Leads' },
    ],
    before: 'Despite exceptional clinical results, her practice relied entirely on referrals with no online presence.',
    actions: ['Showcased transformation results through strategic content', 'Built trust-based educational series'],
    impact: 'Grew to 160k+ followers and 1,000+ qualified leads, turning her into the most recognized cosmetic dentist in her market.',
  },
  {
    name: 'Dr. Karim\nMansour',
    role: 'Pediatrician',
    stats: [
      { value: '350k+', label: 'New Followers', note: 'in 5 months' },
      { value: '40M+', label: 'Views' },
      { value: '15%', label: '', note: 'Increase in patient bookings' },
    ],
    before: 'His appointment book had gaps and parents weren\'t finding him online despite his excellent reputation.',
    actions: ['Created relatable parenting content addressing common concerns', 'Leveraged short-form video for maximum reach'],
    impact: 'Generated 40M+ views, gained 350k+ followers, and increased patient bookings by 15%.',
  },
  {
    name: 'Lara\nHaddad',
    role: 'Clinical Nutritionist',
    stats: [
      { value: '25k+', label: 'New Followers', note: 'After 1 studio session' },
      { value: '10M+', label: 'Views' },
      { value: '10K+', label: 'New Leads' },
      { value: '$30k+', label: 'In revenue' },
    ],
    before: 'Lara had the knowledge but no platform to scale beyond one-on-one clients.',
    actions: ['Developed a content funnel around common nutrition myths', 'Created signature video formats that convert viewers to leads'],
    impact: 'Generated $30k+ in revenue from 10k+ new leads, scaling her practice without adding hours.',
  },
  {
    name: 'Dr. Nour\nSaleh',
    role: 'Rheumatologist & Internist',
    stats: [
      { value: '3k+', label: 'New Followers', note: 'After 1 studio session' },
      { value: '1M+', label: 'Views' },
      { value: '11+', label: 'New Patients' },
    ],
    before: 'As a specialist, her potential patient pool was highly specific and hard to reach through traditional channels.',
    actions: ['Targeted niche health communities with educational content', 'Positioned her as a trusted authority in rheumatology'],
    impact: 'Gained 11 new patients from a single studio session with 1M+ views, proving the power of targeted content.',
  },
]

function CaseStudyCard({ study, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="bg-white text-black rounded-[20px] sm:rounded-[24px] p-6 sm:p-8 md:p-10 relative overflow-hidden cursor-pointer group shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-black/5 hover:shadow-[0_8px_40px_rgba(251,233,255,0.25)] transition-shadow duration-500">
        <div className="flex flex-col lg:flex-row justify-between w-full">
          {/* Name */}
          <div className="flex-1 mb-6 lg:mb-0">
            <h3
              className="text-4xl sm:text-[50px] font-black uppercase tracking-tight leading-[0.9] mb-2"
              style={{ wordSpacing: '-0.1em' }}
            >
              {study.name.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </h3>
            <p className="font-bold text-sm sm:text-base uppercase tracking-wider text-black">
              {study.role}
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-8 sm:gap-12 items-start shrink-0 flex-wrap">
            {study.stats.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <p className="text-4xl sm:text-[44px] font-black tracking-tight mb-1 leading-[1]">
                  {stat.value}
                </p>
                {stat.label && (
                  <p className="font-bold text-black text-xs sm:text-sm">{stat.label}</p>
                )}
                {stat.note && (
                  <p className="text-[11px] font-medium text-black/70 max-w-[160px] mt-1 leading-snug">
                    {stat.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Expandable section — hidden by default, revealed on hover */}
        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
          <div className="overflow-hidden">
            <div className="pt-8 mt-6 border-t border-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
              <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
                <div className="flex-[1.2]">
                  <h4 className="font-black text-base mb-2">Before</h4>
                  <p className="text-sm font-medium text-black/80 max-w-[280px]">
                    {study.before}
                  </p>
                </div>
                <div className="flex-[1.2]">
                  <h4 className="font-black text-base mb-3">What we did</h4>
                  <ul className="space-y-3 mb-8">
                    {study.actions.map((action, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-4 h-4 mt-0.5 rounded-full bg-[#fbe9ff] flex items-center justify-center shrink-0">
                          <svg viewBox="0 0 24 24" width="10" height="10" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </div>
                        <span className="text-sm font-medium leading-snug">{action}</span>
                      </li>
                    ))}
                  </ul>
                  <h4 className="font-black text-base mb-2">Impact</h4>
                  <p className="text-sm font-medium text-black/80 max-w-md leading-relaxed">
                    {study.impact}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function CaseStudies() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section id="case-studies" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 md:py-32">
      {/* Header */}
      <motion.div
        ref={headerRef}
        className="text-center mb-12 sm:mb-16 md:mb-20"
        initial={{ opacity: 0, y: 40 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <div className="section-badge mb-6">Client Results</div>
        <h2 className="heading-display text-3xl sm:text-4xl md:text-6xl mb-4 sm:mb-6 tracking-tight">
          Case Studies
        </h2>
        <p className="max-w-xl mx-auto font-medium text-[20px] leading-[112%] text-white/80">
          Multiple industries. One system. Proven results.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="flex flex-col gap-6 sm:gap-8 md:gap-12">
        {caseStudies.map((study, i) => (
          <CaseStudyCard key={i} study={study} index={i} />
        ))}
      </div>

      {/* CTA */}
      <motion.div
        className="mt-16 sm:mt-24 flex justify-center relative z-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <a href="#contact" className="w-full sm:w-auto relative group">
          <span className="absolute inset-0 rounded-xl bg-[#fbe9ff] blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
          <span className="relative block cta-shine-light px-10 py-4 rounded-xl font-bold text-lg text-center">
            Apply to become our next Case Study
          </span>
        </a>
      </motion.div>
    </section>
  )
}
