import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { menuItems } from '../data/menuItems'

const categories = ['All', 'Coffee', 'Hold the Caffeine', 'Coolers', 'Sandwiches', 'Pizza', 'All Day Breakfast', 'Desserts']

const items = menuItems

function MenuCard({ item, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.4) }}
            className="group bg-[#2C1A0E] rounded-2xl overflow-hidden border border-[#C8943A]/10 hover:border-[#C8943A]/40 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
        >
            <div className="overflow-hidden relative">
                <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.badge && (
                    <span className="absolute top-3 left-3 bg-[#C8943A] text-[#1A0F07] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                        {item.badge}
                    </span>
                )}
            </div>
            <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-handwritten-light text-lg font-semibold text-[#FAF3E8] leading-snug">{item.name}</h3>
                    <span className="shrink-0 text-xs bg-[#C8943A]/15 text-[#C8943A] border border-[#C8943A]/30 px-2 py-1 rounded-full font-pencil font-medium whitespace-nowrap">
                        {item.price}
                    </span>
                </div>
                <p className="text-sm text-[#F5EDE0]/55 leading-relaxed">{item.desc}</p>
            </div>
        </motion.div>
    )
}

// Sandwich section gets a special builder callout card
function SandwichBuilderNote() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="col-span-full bg-[#3D2410] border border-[#C8943A]/30 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
            <div className="text-3xl">🥖</div>
            <div className="flex-1">
                <p className="font-display text-xl font-semibold text-[#FAF3E8] mb-1">Build Your Own Sandwich</p>
                <p className="text-sm text-[#F5EDE0]/60">
                    Choose your bread (Panini · Loaf · Croissant) and your flavour (Peri Peri · Honey Mustard · Fajita · Chimichurri).
                    Want to make it a meal? Add a Cooler + Dessert for just <span className="text-[#C8943A] font-semibold">+Rs. 400</span>.
                </p>
            </div>
        </motion.div>
    )
}

// Frappe add-on note
function FrappeAddonNote() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="col-span-full bg-[#3D2410] border border-[#C8943A]/30 rounded-2xl p-5 flex items-center gap-4"
        >
            <div className="text-2xl">🍦</div>
            <p className="text-sm text-[#F5EDE0]/70">
                Want whipped cream on your frappé? Add it for just <span className="text-[#C8943A] font-semibold">+Rs. 50</span>.
            </p>
        </motion.div>
    )
}

export default function Menu() {
    const [active, setActive] = useState('All')
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    const filtered = active === 'All' ? items : items.filter((i) => i.category === active)

    return (
        <section id="menu" ref={ref} className="bg-[#1A0F07] py-24 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-14"
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-[#C8943A] mb-4 font-pencil">On The Menu</p>
                    <h2 className="font-marker text-4xl md:text-5xl font-normal text-[#FAF3E8] mb-4">
                        Something for Every Craving
                    </h2>
                    <p className="text-[#F5EDE0]/60 max-w-xl mx-auto text-base">
                        From hearty bites to sweet indulgences — explore our full menu.
                    </p>
                </motion.div>

                {/* Filter tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-2 mb-12"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest font-pencil font-medium transition-all duration-300 ${active === cat
                                ? 'bg-[#C8943A] text-[#1A0F07]'
                                : 'border border-[#C8943A]/30 text-[#F5EDE0]/60 hover:border-[#C8943A] hover:text-[#C8943A]'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
                    >
                        {(active === 'Sandwiches' || active === 'All') && active === 'Sandwiches' && (
                            <SandwichBuilderNote />
                        )}
                        {(active === 'Hold the Caffeine') && (
                            <FrappeAddonNote />
                        )}
                        {filtered.map((item, i) => (
                            <MenuCard key={`${item.category}-${item.name}`} item={item} index={i} />
                        ))}
                    </motion.div>
                </AnimatePresence>

                {/* Sandwich builder note when viewing All */}
                {active === 'All' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mt-8 bg-[#3D2410] border border-[#C8943A]/30 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                    >
                        <div className="text-3xl">🥖</div>
                        <div>
                            <p className="font-display text-xl font-semibold text-[#FAF3E8] mb-1">Build Your Own Sandwich</p>
                            <p className="text-sm text-[#F5EDE0]/60">
                                Mix and match your bread and flavour. Add a Cooler + Dessert for <span className="text-[#C8943A] font-semibold">+Rs. 400</span>. Whipped cream on any frappé for <span className="text-[#C8943A] font-semibold">+Rs. 50</span>.
                            </p>
                        </div>
                    </motion.div>
                )}
            </div>
        </section>
    )
}
