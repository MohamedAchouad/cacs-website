import { motion } from "framer-motion";


const HeroBanner = () => {
    return (
        <section
            className="relative flex h-[450px] items-center justify-center overflow-hidden bg-primary"
        >

            <div className="absolute inset-0 bg-[#0D3B66]/75" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: .8 }}
                className="relative z-10 text-center"
            >
                <span className="rounded-full bg-[#D4A017] px-5 py-2 text-sm font-semibold text-white">
                    CACS
                </span>

                <h1 className="mt-6 text-5xl font-bold text-white lg:text-7xl">
                    Nos Événements
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-200">
                    Découvrez tous les événements organisés par la Chambre Africaine
                    de Commerce et de Services pour renforcer les échanges économiques
                    entre le Maroc et l'Afrique.
                </p>

            </motion.div>

        </section>
    );
};

export default HeroBanner;