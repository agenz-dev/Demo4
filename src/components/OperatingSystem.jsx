import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    number: '01',
    title: 'Collaborate With Ease',
    description:
      'Access all content, assets, and updates in one workspace — keeping your team, editor, and strategy perfectly aligned.',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&h=450&fit=crop',
    direction: 'normal',
  },
  {
    number: '02',
    title: 'Frame-Based Review',
    description:
      'Leave precise feedback directly on the timeline, making revisions faster, clearer, and friction-free.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop',
    direction: 'reverse',
  },
  {
    number: '03',
    title: 'Analytics That Matter',
    description:
      'Track the metrics that actually drive growth — views, retention, reach, and lead signals — so we know exactly what to double down on.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop',
    direction: 'normal',
  },
  {
    number: '04',
    title: 'Talent Network',
    description:
      'Access our vetted network of editors, designers, and strategists — all aligned to your brand standards.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=450&fit=crop',
    direction: 'reverse',
  },
]

function FeatureRow({ feature, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const isReverse = feature.direction === 'reverse'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className={`flex flex-col ${
          isReverse ? 'md:flex-row-reverse' : 'md:flex-row'
        } items-start gap-8 sm:gap-10 md:gap-20`}
      >
        {/* Video/Image */}
        <div className="w-full md:w-[63%] rounded-[20px] sm:rounded-[32px] overflow-hidden bg-[#2d2a41] border border-white/10 aspect-[16/9] shadow-2xl relative group">
          <img
            src={feature.image}
            alt={feature.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Text */}
        <div className="w-full md:w-[32%] flex flex-col gap-4">
          <span className="text-[#fbe9ff] font-medium text-lg mb-2">
            {feature.number}
          </span>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-none">
            {feature.title}
          </h3>
          <p className="text-white/70 text-lg leading-relaxed mt-2">
            {feature.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function OperatingSystem() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 md:py-32">
      {/* Header */}
      <motion.div
        ref={headerRef}
        className="text-center mb-12 sm:mb-20 md:mb-32"
        initial={{ opacity: 0, y: 40 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <div className="section-badge mb-6">The Operating System</div>
        <h2 className="heading-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 tracking-tight max-w-3xl mx-auto">
          Your Entire Content
          <br className="hidden sm:block" />
          Operation In One Place
        </h2>
        <p className="max-w-2xl mx-auto font-medium text-[20px] leading-[112%] text-white/80">
          AuthorityOS is the command layer behind everything we do. Strategy,
          production, distribution, and performance. All connected, all in one
          place, all working for you.
        </p>
      </motion.div>

      {/* Feature Rows */}
      <div className="flex flex-col gap-16 sm:gap-24 md:gap-40">
        {features.map((feature, i) => (
          <FeatureRow key={feature.number} feature={feature} index={i} />
        ))}
      </div>

      {/* CTA */}
      <motion.div
        className="mt-16 sm:mt-24 md:mt-32 flex justify-center relative z-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <a href="#contact" className="w-full sm:w-auto relative group">
          <span className="absolute inset-0 rounded-xl bg-[#fbe9ff] blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
          <span className="relative block cta-shine-light px-10 py-4 rounded-xl font-bold text-lg text-center">
            Book a Walkthrough
          </span>
        </a>
      </motion.div>
    </section>
  )
}
