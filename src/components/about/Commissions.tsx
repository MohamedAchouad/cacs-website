// src/components/about/Commissions.tsx

import { motion } from "framer-motion";

import { boardMembers } from "../../constants/about";

const Commissions = () => {
  const commissions = boardMembers.filter(
    (member) => member.commission
  );

  return (
    <section className="bg-[#111111] py-24 text-white lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-12 bg-[#C9A227]" />

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C9A227]">
              Expertise
            </span>
          </div>

          <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
            Nos commissions
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/60">
            Des commissions spécialisées pour accompagner les entreprises
            et répondre aux enjeux stratégiques du développement économique.
          </p>
        </div>

        {/* Commission Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {commissions.map((commission, index) => (
            <motion.div
              key={commission.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              className="group border border-white/10 p-6 transition-all duration-500 hover:border-[#C9A227]"
            >
              <div className="flex items-center gap-5">
                {/* Image */}
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full">
                  <img
                    src={commission.image}
                    alt={commission.name}
                    className="h-full w-full object-cover grayscale transition duration-500 group-hover:grayscale-0"
                  />
                </div>

                {/* Content */}
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-[#C9A227]">
                    Commission
                  </p>

                  <h3 className="mt-2 text-lg font-semibold">
                    {commission.role}
                  </h3>

                  <p className="mt-2 text-sm text-white/50">
                    {commission.name}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Commissions;