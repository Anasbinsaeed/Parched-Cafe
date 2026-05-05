import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Coffee, Croissant, Heart } from 'lucide-react'

const items = [
    { icon: Star, label: '5.0 Rating', sub: 'Across All Google Reviews' },
    { icon: Coffee, label: 'Top-Notch Coffee', sub: 'Rich, smooth & memorable' },
    { icon: Croissant, label: 'Artisanal Bites', sub: 'Made with care, not shortcuts' },
    { icon: Heart, label: 'Friendly Prices', sub: 'Premium taste, accessible cost' },
]

export default function CredibilityStrip() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section ref={ref} className="bg-[#2C1A0E] border-y border-[#C8943A]/20 py-10">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
                {items.map(({ icon: Icon, label, sub }, i) => (
                    <motion.div
                        key={label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: i * 0.12 }}
                        className="flex flex-col items-center text-center gap-2"
                    >
                        <Icon size={28} className="text-[#C8943A]" strokeWidth={1.5} />
                        <p className="font-pencil font-semibold text-[#FAF3E8] text-sm tracking-wide">{label}</p>
                        <p className="text-xs text-[#F5EDE0]/55 leading-snug">{sub}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
