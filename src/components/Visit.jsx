import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react'

function InstagramIcon({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
    )
}

const details = [
    { icon: MapPin, label: 'Address', value: 'H-13, Islamabad, Pakistan', link: null },
    { icon: Clock, label: 'Hours', value: 'Daily: 10 AM – 10 PM', link: null },
    { icon: Phone, label: 'Phone', value: '0306 5032200', link: 'tel:+923065032200' },
    // { icon: InstagramIcon, label: 'Instagram', value: '@parched_islamabad', link: 'https://instagram.com/parched_islamabad' },
]

export default function Visit() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="visit-us" ref={ref} className="bg-[#1A0F07] py-24 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
                {/* Info */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-[#C8943A] mb-4 font-pencil">Find Us</p>
                    <h2 className="font-marker text-4xl md:text-5xl font-normal text-[#FAF3E8] leading-tight mb-10">
                        Come Find Us
                    </h2>

                    <div className="flex flex-col gap-6 mb-10">
                        {details.map(({ icon: Icon, label, value, link }) => (
                            <div key={label} className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#C8943A]/15 flex items-center justify-center shrink-0">
                                    <Icon size={16} className="text-[#C8943A]" strokeWidth={1.5} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-[#C8943A]/70 mb-0.5 font-pencil">{label}</p>
                                    {link ? (
                                        <a
                                            href={link}
                                            target={link.startsWith('http') ? '_blank' : undefined}
                                            rel={link.startsWith('http') ? 'noopener noreferrer' : undefined}
                                            className="text-[#F5EDE0]/80 text-sm hover:text-[#C8943A] transition-colors duration-300"
                                        >
                                            {value}
                                        </a>
                                    ) : (
                                        <p className="text-[#F5EDE0]/80 text-sm">{value}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <a
                            href="https://maps.app.goo.gl/tfEjLv6TEEHtB1QQ8"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C8943A] text-[#1A0F07] font-semibold text-sm hover:bg-[#FAF3E8] transition-colors duration-300"
                        >
                            <ExternalLink size={15} />
                            Get Directions
                        </a>
                        <a
                            href="https://instagram.com/parched_islamabad"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C8943A]/40 text-[#FAF3E8] font-semibold text-sm hover:border-[#C8943A] hover:text-[#C8943A] transition-colors duration-300"
                        >
                            <InstagramIcon size={15} />
                            Follow on Instagram
                        </a>
                    </div>
                </motion.div>

                {/* Map */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="rounded-2xl overflow-hidden border border-[#C8943A]/20 shadow-2xl h-80 md:h-full min-h-72"
                >
                    <iframe
                        title="Parched Café Location"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.8!2d72.9806406!3d33.6434936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM4JzM2LjYiTiA3MsKwNTgnNTAuMyJF!5e0!3m2!1sen!2s!4v1234567890"
                        width="100%"
                        height="100%"
                        style={{
                            border: 0,
                            minHeight: '320px',
                            filter: 'invert(90%) hue-rotate(180deg) saturate(0.8) brightness(0.85)',
                        }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </motion.div>
            </div>
        </section>
    )
}
