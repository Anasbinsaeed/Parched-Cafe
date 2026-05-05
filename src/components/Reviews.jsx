import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star } from 'lucide-react'

const reviews = [
    {
        name: 'Fatima Razzaq',
        badge: 'Google Review',
        text: 'One of the best coffees I\'ve ever had. The éclairs were delicious, the place is cozy and cute, and the staff are incredibly humble and professional. I\'ll definitely be coming back.',
    },
    {
        name: 'Ahmed Iftikhar',
        badge: 'Google Review',
        text: 'One of the most satisfying dining experiences I\'ve had in a long time. Every item felt thoughtfully crafted — the Fajita Panini, the Berry Cola Cooler, the Mocha Latte. Parched delivered in every category.',
    },
    {
        name: 'Aziz Kakar',
        badge: 'Local Guide · 78 reviews',
        text: 'I wasn\'t expecting something incredible in H-13, but Parched really shocked me. Perfect service, incredible coffee, and an environment so relaxing you want to sit here all day.',
    },
    {
        name: 'Muhammad Hissan Saqib',
        badge: 'Google Review',
        text: 'The coffee is rich, the sandwiches are fresh, and the desserts — éclairs, cream puffs, brownies, coffee cake — are absolutely delicious.',
    },
    {
        name: 'Rumaisa Khan',
        badge: 'Local Guide',
        text: 'Amazing place. Beautiful interior. The banana bread was soft and not too sweet, and the panini and crepes were fantastic.',
    },
    {
        name: 'Sahar Saleem',
        badge: 'Google Review',
        text: 'The coolers were incredibly refreshing. The service was excellent and the staff were so attentive. A very pleasant visit. Highly recommended.',
    },
]

function Stars() {
    return (
        <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="text-[#C8943A] fill-[#C8943A]" />
            ))}
        </div>
    )
}

export default function Reviews() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="reviews" ref={ref} className="bg-[#1A0F07] py-24 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-14"
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-[#C8943A] mb-4 font-pencil">What Our Guests Say</p>
                    <h2 className="font-marker text-4xl md:text-5xl font-normal text-[#FAF3E8]">
                        Don't Take Our Word for It
                    </h2>
                </motion.div>

                {/* Cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
                    {reviews.map((r, i) => (
                        <motion.div
                            key={r.name}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="bg-[#2C1A0E] border-l-4 border-[#C8943A] rounded-r-2xl rounded-bl-2xl p-6 flex flex-col gap-4"
                        >
                            <Stars />
                            <p className="text-[#F5EDE0]/75 text-sm leading-relaxed italic">"{r.text}"</p>
                            <div className="mt-auto pt-2 border-t border-[#C8943A]/15">
                                <p className="font-semibold text-[#FAF3E8] text-sm">{r.name}</p>
                                <p className="text-xs text-[#C8943A]/70 mt-0.5">{r.badge}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA strip */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-center"
                >
                    <p className="text-[#F5EDE0]/60 mb-5 text-sm tracking-wide">Join hundreds of happy guests.</p>
                    <a
                        href="#visit-us"
                        className="inline-flex px-8 py-3.5 rounded-full bg-[#C8943A] text-[#1A0F07] font-semibold tracking-wide hover:bg-[#FAF3E8] transition-colors duration-300 text-sm"
                    >
                        Visit Us Today
                    </a>
                </motion.div>
            </div>
        </section>
    )
}
