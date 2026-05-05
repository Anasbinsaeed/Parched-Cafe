import logo from '../assets/logo.png'

const navLinks = ['Menu', 'About', 'Experience', 'Reviews', 'Visit Us']

function InstagramIcon({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
    )
}

function FacebookIcon({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
        </svg>
    )
}

function TikTokIcon({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
        </svg>
    )
}

export default function Footer() {
    return (
        <footer className="bg-[#0D0603] border-t border-[#C8943A]/15 py-14 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
                    {/* Brand */}
                    <div>
                        <img src={logo} alt="Parched" className="h-12 w-auto mb-3" />
                        <p className="text-sm text-[#F5EDE0]/50 italic leading-relaxed">
                            Where Every Bite Tells a Story
                        </p>
                    </div>

                    {/* Nav */}
                    <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-[#C8943A] mb-5 font-marker">Quick Links</p>
                        <ul className="flex flex-col gap-3">
                            {navLinks.map((l) => (
                                <li key={l}>
                                    <a
                                        href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
                                        className="text-sm text-[#F5EDE0]/55 hover:text-[#C8943A] transition-colors duration-300"
                                    >
                                        {l}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-[#C8943A] mb-5 font-marker">Follow Us</p>
                        <div className="flex gap-4">
                            {[
                                { icon: InstagramIcon, label: 'Instagram' },
                                { icon: FacebookIcon, label: 'Facebook' },
                                { icon: TikTokIcon, label: 'TikTok' },
                            ].map(({ icon: Icon, label }) => (
                                <a
                                    key={label}
                                    href="#"
                                    aria-label={label}
                                    className="w-10 h-10 rounded-full border border-[#C8943A]/30 flex items-center justify-center text-[#F5EDE0]/60 hover:border-[#C8943A] hover:text-[#C8943A] transition-all duration-300"
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-[#C8943A]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-[#F5EDE0]/35">© 2025 Parched. All rights reserved.</p>
                    <p className="text-xs text-[#F5EDE0]/35">Made with ☕ in Islamabad</p>
                </div>
            </div>
        </footer>
    )
}