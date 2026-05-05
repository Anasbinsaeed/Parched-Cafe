import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Leaf, Music, Recycle } from 'lucide-react'
import interiorImage from '../assets/interior.jpg'

const features = [
    { icon: Leaf, text: 'Thoughtfully Sourced Ingredients' },
    { icon: Music, text: 'Curated Playlist — Scan & Vibe' },
    { icon: Recycle, text: 'Eco-Conscious Touches (wooden spoons, paper cups for takeout)' },
]

export default function About() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="about" ref={ref} className="bg-[#1A0F07] py-24 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                {/* Text */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-[#C8943A] mb-4 font-pencil">Our Story</p>
                    <h2 className="font-marker text-4xl md:text-5xl font-normal text-[#FAF3E8] leading-tight mb-6">
                        Not Just a Café.<br />
                        <span className="italic">A Feeling.</span>
                    </h2>
                    <p className="text-[#F5EDE0]/70 leading-relaxed mb-8 text-base md:text-lg">
                        Parched was born out of a simple idea — that great food and great company shouldn't cost a fortune.
                        Tucked in H-13, Islamabad, we're the kind of place you stumble upon and never forget. From the first
                        sip of our signature mocha latte to the last crumb of our legendary éclair, everything here is made
                        with intention. Our space is cozy, our staff are warm, and our menu is built for people who know the
                        difference between good food and great food. Come once, and you'll keep coming back.
                    </p>

                    <div className="flex flex-col gap-4">
                        {features.map(({ icon: Icon, text }, i) => (
                            <motion.div
                                key={text}
                                initial={{ opacity: 0, x: -20 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
                                className="flex items-start gap-3"
                            >
                                <Icon size={18} className="text-[#C8943A] mt-0.5 shrink-0" strokeWidth={1.5} />
                                <span className="text-sm text-[#F5EDE0]/70">{text}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <img
                        src={interiorImage}
                        alt="Interior / Ambiance Photo"
                        className="w-full h-[700px] rounded-2xl object-cover shadow-2xl"
                    />
                    <div className="absolute -bottom-5 -left-5 bg-[#C8943A] text-[#1A0F07] px-6 py-4 rounded-xl shadow-xl">
                        <p className="font-display text-3xl font-bold">5★</p>
                        <p className="text-xs font-semibold tracking-wide uppercase">Google Rating</p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
