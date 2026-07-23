import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { services } from "./services";

const Services = () => {
    return (
        <section id="services" className="relative overflow-hidden bg-white py-24">
            <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#C9A227]/10 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#0D3B66]/10 blur-3xl" />
            <div className="mx-auto max-w-7xl px-6 lg:px-12">

                {/* Header */}

                <div className="mx-auto max-w-3xl text-center">

                    <span className="rounded-full bg-secondary/10 px-4 py-2 text-sm font-semibold text-secondary">
                        NOS SERVICES
                    </span>

                    <h2 className="mt-6 text-4xl font-bold text-primary lg:text-5xl">
                        Des services conçus pour accélérer votre développement
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        La Chambre Africaine de Commerce et de Services accompagne
                        les entreprises à chaque étape de leur développement,
                        de l'implantation jusqu'à l'internationalisation.
                    </p>

                </div>

                {/* Grid */}

                <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                    {services.map((service, index) => {

                        const Icon = service.icon;

                        return (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.15,
                                }}
                                viewport={{ once: true }}
                                whileHover={{ y: -10 }}
                                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-500 hover:border-[#C9A227] hover:shadow-2xl"
                            >
                                {/* Top line */}
                                <div className="absolute left-0 top-0 h-1 w-0 bg-[#C9A227] transition-all duration-500 group-hover:w-full" />

                                {/* Number */}
                                <span className="absolute right-8 top-8 text-6xl font-bold text-slate-100 transition duration-500 group-hover:text-[#C9A227]/10">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                {/* Icon */}
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0D3B66] text-white transition duration-500 group-hover:bg-[#C9A227] group-hover:rotate-6">
                                    <Icon size={30} />
                                </div>

                                {/* Title */}
                                <h3 className="mt-8 text-xl font-bold uppercase tracking-wide text-[#0D3B66]">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-5 leading-8 text-slate-600">
                                    {service.description}
                                </p>

                                {/* Link */}
                                <button className="mt-8 flex items-center gap-2 font-semibold text-[#C9A227] transition-all duration-300 group-hover:gap-4">
                                    En savoir plus
                                    <ArrowRight size={18} />
                                </button>
                            </motion.div>
                        );

                    })}

                </div>

            </div>
        </section>
    );
};

export default Services;