import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import logo from '../assets/logo.png'

const links = ['About', 'Menu', 'Experience', 'Reviews', 'Visit Us']

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const navId = (label) => label.toLowerCase().replace(/\s+/g, '-')

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#1A0F07]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex items-center">
                    <img src={logo} alt="Parched" className="h-10 w-auto" />
                </a>

                {/* Desktop links */}
                <nav className="hidden md:flex items-center gap-8">
                    {links.map((l) => (
                        <a
                            key={l}
                            href={`#${navId(l)}`}
                            className="text-sm uppercase tracking-widest font-pencil text-[#F5EDE0]/70 hover:text-[#C8943A] transition-colors duration-300"
                        >
                            {l}
                        </a>
                    ))}
                </nav>

                {/* CTA */}
                <a
                    href="#menu"
                    className="hidden md:inline-flex items-center px-5 py-2 rounded-full bg-[#C8943A] text-[#1A0F07] font-pencil font-semibold tracking-wide hover:bg-[#FAF3E8] transition-colors duration-300 text-sm"
                >
                    Order Now
                </a>

                {/* Hamburger */}
                <button
                    className="md:hidden text-[#FAF3E8]"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                >

                    {open ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile drawer */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed inset-0 top-0 bg-[#1A0F07] z-40 flex flex-col items-center justify-center gap-8"
                    >
                        <button
                            className="absolute top-5 right-6 text-[#FAF3E8]"
                            onClick={() => setOpen(false)}
                        >
                            <X size={28} />
                        </button>
                        <a href="#" className="flex items-center">
                            <img src={logo} alt="Parched" className="h-16 w-auto" />
                        </a>
                        {links.map((l) => (
                            <a
                                key={l}
                                href={`#${navId(l)}`}
                                onClick={() => setOpen(false)}
                                className="text-xl uppercase tracking-widest font-pencil text-[#F5EDE0]/80 hover:text-[#C8943A] transition-colors"
                            >
                                {l}
                            </a>
                        ))}
                        <a
                            href="#menu"
                            onClick={() => setOpen(false)}
                            className="mt-4 px-8 py-3 rounded-full bg-[#C8943A] text-[#1A0F07] font-pencil font-semibold tracking-wide"
                        >
                            Order Now
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}