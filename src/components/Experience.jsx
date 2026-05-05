import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Armchair, Music, Volume2, PartyPopper, Accessibility, Baby, ParkingCircle } from 'lucide-react'
import interiorImage from '../assets/interior 2.jpg'

const features = [
    { icon: Armchair, text: 'Comfortable indoor dining' },
    { icon: Music, text: 'Signature in-house playlist (scan the QR and take it home)' },
    { icon: Volume2, text: 'Quiet, easy-to-talk atmosphere' },
    { icon: PartyPopper, text: 'Live music events' },
    { icon: Accessibility, text: 'Wheelchair accessible' },
    { icon: Baby, text: 'Family & kid-friendly' },
    { icon: ParkingCircle, text: 'Free parking available' },
]

export default function Experience() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="experience" ref={ref} className="bg-[#2C1A0E] py-24 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="relative order-2 md:order-1"
                >
                    <img
                        src={interiorImage}
                        alt="Café Atmosphere / Interior"
                        className="w-full h-96 rounded-2xl object-cover shadow-2xl"
                    />
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-[#C8943A]/20" />
                </motion.div>

                {/* Text */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="order-1 md:order-2"
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-[#C8943A] mb-4 font-pencil">The Parched Experience</p>
                    <h2 className="font-marker text-4xl md:text-5xl font-normal text-[#FAF3E8] leading-tight mb-6">
                        A Space You'll Want<br />
                        <span className="italic">to Stay In</span>
                    </h2>
                    <p className="text-[#F5EDE0]/70 leading-relaxed mb-10 text-base md:text-lg">
                        The moment you walk in, you feel it — a warm, easygoing energy that invites you to stay a little longer.
                        Soft lighting, a carefully curated playlist, and a staff that genuinely cares. Whether you're catching up
                        with a friend, getting some work done, or just treating yourself — Parched is your place.
                    </p>

                    <div className="flex flex-col gap-4">
                        {features.map(({ icon: Icon, text }, i) => (
                            <motion.div
                                key={text}
                                initial={{ opacity: 0, x: 20 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                                className="flex items-center gap-3"
                            >
                                <div className="w-8 h-8 rounded-full bg-[#C8943A]/15 flex items-center justify-center shrink-0">
                                    <Icon size={15} className="text-[#C8943A]" strokeWidth={1.5} />
                                </div>
                                <span className="text-sm text-[#F5EDE0]/70">{text}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
