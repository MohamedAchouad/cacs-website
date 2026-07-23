import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CTA = () => {
    return (
        <section id="adhesion" className="relative overflow-hidden py-28">

            {/* Background */}

            <div className="mx-auto max-w-7xl px-6">

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .7 }}
                    className="relative overflow-hidden rounded-[40px] bg-[#0D3B66] px-10 py-20 text-center lg:px-24"
                >

                    {/* Decorative circles */}

                    <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#D4A017]/20 blur-3xl" />

                    <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative z-10">

                        <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur-md">
                            DEVENEZ MEMBRE
                        </span>

                        <h2 className="mx-auto mt-8 max-w-4xl text-4xl font-bold leading-tight text-white lg:text-6xl">

                            Rejoignez la Chambre Africaine de Commerce et de Services

                        </h2>

                        <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-200">

                            Développez votre réseau, accédez à des opportunités
                            d'investissement et participez activement à la
                            dynamique économique entre le Maroc et les pays africains.

                        </p>

                        <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

                            <button className="flex items-center justify-center gap-2 rounded-xl bg-[#D4A017] px-8 py-4 font-semibold text-white transition hover:scale-105 hover:bg-[#c19314]">

                                Demande d'adhésion

                                <ArrowRight size={18} />

                            </button>

                            <button className="rounded-xl border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#0D3B66]">

                                Nous contacter

                            </button>

                        </div>

                    </div>

                </motion.div>

            </div>

        </section>
    );
};

export default CTA;