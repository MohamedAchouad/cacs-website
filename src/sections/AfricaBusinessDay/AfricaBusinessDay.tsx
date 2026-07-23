import { motion } from "framer-motion";
import {
    ArrowRight
} from "lucide-react";


import { editions } from "./editions";

const AfricaBusinessDay = () => {
    return (
        <section id="africa-business-day" className="relative overflow-hidden bg-[#F8FAFC] py-28">

            {/* Background decoration */}

            <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-[#C9A227]/10 blur-3xl" />

            <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#0D3B66]/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-12">

                {/* Title */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto max-w-3xl text-center"
                >
                    <span className="rounded-full bg-[#C9A227]/10 px-5 py-2 text-sm font-semibold text-[#C9A227]">
                        ÉVÉNEMENT PHARE
                    </span>

                    <h2 className="mt-6 text-4xl font-bold text-[#0D3B66] lg:text-5xl">
                        Africa Business Day
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        Africa Business Day est le rendez-vous annuel qui rassemble
                        entrepreneurs, investisseurs et décideurs pour renforcer
                        la coopération économique entre le Maroc et l'Afrique.
                    </p>
                </motion.div>

                {/* Cards */}

                <div className="mt-20 grid gap-10 lg:grid-cols-2">

                    {editions.map((edition, index) => (
                        <motion.div
                            key={edition.title}
                            initial={{
                                opacity: 0,
                                x: index === 0 ? -60 : 60,
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0,
                            }}
                            transition={{
                                duration: .6,
                            }}
                            viewport={{ once: true }}
                            whileHover={{ y: -8 }}
                            className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:shadow-2xl"
                        >
                            {/* Image */}

                            <div className="relative overflow-hidden">

                                <img
                                    src={edition.image}
                                    alt={edition.title}
                                    className="h-[420px] w-full transition duration-700 group-hover:scale-110"
                                />
                                
                                <div className="absolute left-8 top-8 z-20">
                                    <span className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold tracking-wide text-white backdrop-blur-xl shadow-lg">
                                        {edition.badge}
                                    </span>
                                </div>

                                <div className="absolute right-0 top-5 z-20">
                                    <div className="rounded-l-full bg-gradient-to-r from-[#0D3B66] to-[#16528D] border-l-4 border-[#C9A227] px-8 py-3 shadow-xl">
                                        <span className="text-lg font-bold tracking-wider text-white">
                                            {edition.year}
                                        </span>
                                    </div>
                                </div>

                            </div>

                            {/* Content */}

                            <div className="p-8">

                                <h3 className="text-3xl font-bold text-[#0D3B66]">

                                    {edition.title}

                                </h3>

                                <p className="mt-5 leading-8 text-slate-600">

                                    {edition.description}

                                </p>

                                <button className="mt-8 flex items-center gap-2 font-semibold text-[#C9A227] transition-all hover:gap-4">

                                    Découvrir

                                    <ArrowRight size={18} />

                                </button>

                            </div>

                        </motion.div>
                    ))}

                </div>

            </div>

        </section>
    );
};

export default AfricaBusinessDay;