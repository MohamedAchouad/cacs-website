import { motion } from "framer-motion";
import { partners } from "./partners";

const duplicatedPartners = [...partners, ...partners];

const Partners = () => {
    return (
        <section id="partenaires" className="relative overflow-hidden bg-[#F8FAFC] py-28">

            {/* Background Decorations */}

            <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#D4A017]/10 blur-3xl" />
            <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#0D3B66]/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

                {/* Section Header */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-3xl text-center"
                >
                    <span className="rounded-full bg-[#D4A017]/10 px-5 py-2 text-sm font-semibold text-[#D4A017]">
                        NOS PARTENAIRES
                    </span>

                    <h2 className="mt-6 text-4xl font-bold text-[#0D3B66] lg:text-5xl">
                        Ils nous font confiance
                    </h2>

                    <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-[#D4A017]" />

                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        Ensemble, nous développons un écosystème favorisant
                        l'investissement, l'innovation et la coopération
                        économique entre le Maroc et les pays africains.
                    </p>
                </motion.div>

                {/* Partners Slider */}

                <div className="relative mt-20 overflow-hidden">

                    {/* Left Fade */}

                    <div className="absolute left-0 top-0 z-20 h-full w-28 bg-gradient-to-r from-[#F8FAFC] to-transparent" />

                    {/* Right Fade */}

                    <div className="absolute right-0 top-0 z-20 h-full w-28 bg-gradient-to-l from-[#F8FAFC] to-transparent" />

                    <motion.div
                        className="flex w-max gap-8"
                        animate={{
                            x: ["0%", "-50%"],
                        }}
                        transition={{
                            duration: 40,
                            ease: "linear",
                            repeat: Infinity,
                        }}
                    >
                        {duplicatedPartners.map((partner, index) => (
                            <div
                                key={index}
                                className="group flex h-44 w-72 flex-shrink-0 items-center justify-center rounded-[28px] bg-white p-10 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                            >
                                <img
                                    src={partner.logo}
                                    alt={partner.name}
                                    className="max-h-32 w-auto object-contain transition duration-300 group-hover:scale-110"
                                />
                            </div>
                        ))}
                    </motion.div>

                </div>

            </div>
        </section>
    );
};

export default Partners;