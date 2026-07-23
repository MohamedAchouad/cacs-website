import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import heroImage from "../../assets/hero/hero12.jpg";

const Hero = () => {
    const navigate = useNavigate();

    return (
        <section className="relative mt-[72px] h-[calc(100vh-72px)] overflow-hidden">
            {/* Background Image */}
            <img
                src={heroImage}
                alt="La Chambre Africaine de Commerce et de Services"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Black Overlay */}
            <div className="absolute inset-0 bg-black/55" />

            {/* Left-to-Right Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />

            {/* Content */}
            <div className="relative z-10 flex h-full items-center">
                <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-2xl"
                    >
                        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#C9A227]">
                            Chambre Africaine de Commerce et de Services
                        </p>

                        <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
                            Connecter l'Afrique.
                            <br />
                            Créer de la valeur.
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
                            Une plateforme qui connecte les entreprises africaines aux
                            opportunités économiques des régions du Sud du Maroc.
                        </p>

                        <button
                            onClick={() => navigate("/events")}
                            className="mt-8 inline-flex items-center gap-3 bg-[#C9A227] px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#b28e20]"
                        >
                            Découvrir nos évènements
                            <ArrowRight size={18} />
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;