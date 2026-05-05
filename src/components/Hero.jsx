import { motion } from 'framer-motion'
import { ChevronDown, Star } from 'lucide-react'
import heroImage from '../assets/hero.jpg'

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: 'easeOut' },
})

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay">
            {/* Background image */}
            <img
                src={heroImage}
                alt="Hero Image"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1A0F07]/80 via-[#2C1A0E]/70 to-[#1A0F07]/95 z-[1]" />

            {/* Floating badge */}
            <motion.div
                {...fadeUp(1.2)}
                className="absolute top-28 right-6 md:right-12 z-10 flex items-center gap-2 bg-[#C8943A]/20 border border-[#C8943A]/50 backdrop-blur-sm px-4 py-2 rounded-full"
            >
                <Star size={14} className="text-[#C8943A] fill-[#C8943A]" />
                <span className="text-xs font-handwritten-light font-medium tracking-wide text-[#FAF3E8] uppercase">Rated 5/5 by Guests</span>
            </motion.div>

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                <motion.p
                    {...fadeUp(0.1)}
                    className="text-xs uppercase tracking-[0.3em] text-[#C8943A] mb-6 font-pencil"
                >
                    Specialty Coffee · Artisanal Desserts · H-13, Islamabad
                </motion.p>

                <motion.h1
                    {...fadeUp(0.3)}
                    className="font-marker text-6xl md:text-8xl lg:text-9xl font-normal text-[#FAF3E8] leading-tight mb-6"
                >
                    Where Every Bite<br />
                    <span className="text-[#C8943A]">Tells a Story</span>
                </motion.h1>

                <motion.p
                    {...fadeUp(0.55)}
                    className="text-base md:text-lg text-[#F5EDE0]/70 max-w-xl mx-auto mb-10 leading-relaxed"
                >
                    Handcrafted coffee, artisanal desserts &amp; bold flavors — all under one cozy roof in Islamabad.
                </motion.p>

                <motion.div {...fadeUp(0.75)} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href="#menu"
                        className="px-8 py-3.5 rounded-full bg-[#C8943A] text-[#1A0F07] font-pencil font-semibold tracking-wide hover:bg-[#FAF3E8] transition-colors duration-300 text-sm"
                    >
                        Explore Our Menu
                    </a>
                    <a
                        href="#visit-us"
                        className="px-8 py-3.5 rounded-full border border-[#FAF3E8]/40 text-[#FAF3E8] font-pencil font-semibold tracking-wide hover:border-[#C8943A] hover:text-[#C8943A] transition-colors duration-300 text-sm"
                    >
                        Find Us
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                >
                    <ChevronDown size={24} className="text-[#C8943A]" />
                </motion.div>
            </motion.div>
        </section>
    )
}
