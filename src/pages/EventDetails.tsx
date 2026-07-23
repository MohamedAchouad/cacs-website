import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

import Header from "../components/layout/Header";
import Footer from "../sections/Footer/Footer";

import { events } from "../sections/Events/Event";

const EventDetails = () => {
    const { id } = useParams();

    const event = events.find(
        (e) => e.id === Number(id)
    );

    if (!event) {
        return (
            <>
                <Header />
                <div className="flex min-h-screen items-center justify-center">
                    <h2 className="text-3xl font-bold">
                        Événement introuvable
                    </h2>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />

            {/* Hero */}

            <section className="relative h-[550px] overflow-hidden">

                <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-black/60" />

                <div className="absolute bottom-20 left-1/2 w-full max-w-7xl -translate-x-1/2 px-6">

                    <span className="rounded-full bg-[#D4A017] px-5 py-2 text-white">
                        {event.category}
                    </span>

                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 max-w-4xl text-5xl font-bold text-white lg:text-7xl"
                    >
                        {event.title}
                    </motion.h1>

                </div>

            </section>

            {/* Content */}

            <section className="py-24">

                <div className="mx-auto max-w-5xl px-6">

                    <Link
                        to="/events"
                        className="mb-12 inline-flex items-center gap-2 font-semibold text-[#D4A017]"
                    >
                        <ArrowLeft size={18} />
                        Retour aux événements
                    </Link>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: .7 }}
                    >

                        <h2 className="text-4xl font-bold text-[#0D3B66]">
                            À propos de cet événement
                        </h2>

                        <p className="mt-8 text-lg leading-9 text-slate-600">
                            {event.description}
                        </p>

                        <p className="mt-8 text-lg leading-9 text-slate-600">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Asperiores delectus quibusdam ipsa, quia consequatur
                            dolorum, natus facere provident illum consectetur
                            expedita exercitationem perspiciatis molestiae
                            architecto officiis.
                        </p>

                        <p className="mt-8 text-lg leading-9 text-slate-600">
                            Cet espace sera remplacé par le contenu complet de
                            chaque événement lorsque vous disposerez des textes
                            définitifs.
                        </p>

                    </motion.div>

                </div>

            </section>

            <Footer />

        </>
    );
};

export default EventDetails;