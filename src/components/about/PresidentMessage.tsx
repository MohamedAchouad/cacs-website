// src/components/about/PresidentMessage.tsx

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import presidentImage from "../../assets/about/president.webp";


import { presidentMessage } from "../../constants/about";

const PresidentMessage = () => {
    return (
        <section className="bg-white py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <div className="grid items-start gap-16 lg:grid-cols-[0.8fr_1.2fr]">

                    {/* President Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >

                        <div className="relative aspect-[4/5] overflow-hidden">
                            <img
                                src={presidentImage}
                                alt="Abdelmonaim Faouzi - Président"
                                className="h-full w-full object-cover"
                            />
                        </div>

                        <div className="mt-6">
                            <div className="flex items-center gap-4">
                                <div className="h-px w-10 bg-[#C9A227]" />

                                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C9A227]">
                                    Président
                                </p>
                            </div>

                            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#111111]">
                                Abdelmonaim Faouzi
                            </h3>
                        </div>
                    </motion.div>

                    {/* Message */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="mb-8 flex items-center gap-4">
                            <span className="h-px w-12 bg-[#C9A227]" />

                            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C9A227]">
                                Mot du Président
                            </span>
                        </div>

                        <Quote
                            size={42}
                            strokeWidth={1}
                            className="mb-6 text-[#C9A227]"
                        />

                        <div className="space-y-6 text-base leading-8 text-gray-600">
                            {presidentMessage
                                .trim()
                                .split("\n\n")
                                .map((paragraph, index) => (
                                    <p key={index}>{paragraph}</p>
                                ))}
                        </div>

                        <div className="mt-10 border-l-2 border-[#C9A227] pl-6">
                            <p className="font-semibold text-gray-900">
                                Abdelmonaim Faouzi
                            </p>

                            <p className="mt-1 text-sm text-gray-500">
                                Président de la Chambre Africaine de Commerce et de Services
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default PresidentMessage;