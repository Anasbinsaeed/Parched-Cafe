import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Coffee, Croissant, UtensilsCrossed } from 'lucide-react'

const tiers = [
    {
        icon: Coffee,
        title: 'Quick Coffee Stop',
        range: 'Rs. 500–1,000',
        desc: 'Drinks & a treat',
    },
    {
        icon: Croissant,
        title: 'Casual Brunch',
        range: 'Rs. 1,000–2,000',
        desc: 'Coffee + food item',
    },
    {
        icon: UtensilsCrossed,
        title: 'Full Experience',
        range: 'Rs. 2,000–4,000',
        desc: 'Multi-course meal + drinks',
    },
]

export default function Pricing() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section ref={ref} className="bg-[#2C1A0E] py-24 px-6">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-14"
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-[#C8943A] mb-4 font-pencil">Pricing</p>
                    <h2 className="font-marker text-4xl md:text-5xl font-normal text-[#FAF3E8] leading-tight">
                        Great Food Shouldn't<br />Break the Bank
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {tiers.map(({ icon: Icon, title, range, desc }, i) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            className="bg-[#2C1A0E] rounded-2xl p-8 text-center border border-[#C8943A]/15 hover:border-[#C8943A]/40 hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-full bg-[#C8943A]/10 flex items-center justify-center mx-auto mb-5">
                                <Icon size={24} className="text-[#C8943A]" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-marker text-xl font-normal text-[#FAF3E8] mb-2">{title}</h3>
                            <p className="text-2xl font-bold text-[#C8943A] mb-1">{range}</p>
                            <p className="text-sm text-[#F5EDE0]/55">{desc}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-center text-sm text-[#F5EDE0]/45 max-w-2xl mx-auto leading-relaxed"
                >
                    All prices reflect quality ingredients, generous portions, and a dining experience that always punches above its price point.
                </motion.p>
            </div>
        </section>
    )
}
