import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";


import aboutImage from "../../assets/about/about.jpg";

const About = () => {
    const navigate = useNavigate();

    return (
        <section id="apropos" className="bg-white py-24">
            <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-12">

                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: .7 }}
                    viewport={{ once: true }}
                >
                    <img
                        src={aboutImage}
                        alt="CASA Africa"
                        className="h-[550px] w-full rounded-3xl object-cover shadow-2xl"
                    />
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: .7 }}
                    viewport={{ once: true }}
                >
                    <span className="rounded-full bg-secondary/10 px-4 py-2 text-sm font-semibold text-secondary">
                        QUI SOMMES-NOUS ?
                    </span>

                    <h2 className="mt-6 text-5xl font-bold leading-tight text-primary">
                        Chambre Africaine de Commerce et de Services
                    </h2>

                    <p className="mt-8 text-lg leading-8 text-gray-600">
                        La Chambre Africaine de Commerce et de Services est une plateforme de création de valeur dont l’objectif est de faciliter l’implantation des entreprises du continent, notamment celles de la sous-région ouest-africaine, et de fertiliser leurs intérêts dans le terreau exceptionnellement fécond des Provinces du sud du Maroc…
                    </p>
                    <div className="mt-10 space-y-5">

                        <div className="flex items-center gap-4">
                            <CheckCircle2 className="text-secondary" />
                            <p>Connecter les entreprises africaines et marocaines</p>
                        </div>

                        <div className="flex items-center gap-4">
                            <CheckCircle2 className="text-secondary" />
                            <p>Accompagner les investisseurs</p>
                        </div>

                        <div className="flex items-center gap-4">
                            <CheckCircle2 className="text-secondary" />
                            <p>Créer des opportunités d'affaires durables</p>
                        </div>

                    </div>

                    <button onClick={() => navigate("/About")}
                        className="mt-10 flex items-center gap-3 rounded-xl bg-secondary px-7 py-4 font-semibold text-white transition hover:bg-secondary-dark">
                        Découvrir
                        <ArrowRight size={18} />
                    </button>

                </motion.div>

            </div>
        </section>
    );
};

export default About;