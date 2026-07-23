// src/pages/About.tsx

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import PresidentMessage from "../components/about/PresidentMessage";
import BoardMembers from "../components/about/BoardMembers";
import Commissions from "../components/about/Commissions";


const About = () => {
  const navigate = useNavigate();

  return (
    <main>
      {/* Hero */}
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
            À propos de nous
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Découvrez la Chambre Africaine de Commerce et de Services, une plateforme dédiée à la création de valeur, au développement des entreprises et au renforcement des liens économiques entre le Maroc et l'Afrique.
          </p>

        </motion.div>
      </section>

      {/* President */}
      <PresidentMessage />

      {/* Board */}
      <BoardMembers />

      {/* Commissions */}
      <Commissions />

      {/* CTA */}
      <section className="bg-[#C9A227] py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center lg:px-12">
          <div>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Rejoignez une communauté d'affaires engagée.
            </h2>

            <p className="mt-3 max-w-xl text-white/80">
              Développez votre réseau et bénéficiez des opportunités
              offertes par la Chambre Africaine de Commerce et de Services.
            </p>
          </div>

          <button
            onClick={() => navigate("/contact")}
            className="inline-flex shrink-0 items-center gap-3 bg-[#111111] px-7 py-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-black"
          >
            Demande d'adhésion
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </main>
  );
};

export default About;