// src/components/about/BoardMembers.tsx

import { motion } from "framer-motion";

import { boardMembers } from "../../constants/about";

const BoardMembers = () => {
  const members = boardMembers.filter(
    (member) => !member.commission
  );

  return (
    <section id="members" className="bg-[#F7F7F5] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-12 bg-[#C9A227]" />

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C9A227]">
              Notre équipe
            </span>
          </div>

          <h2 className="text-4xl font-semibold leading-tight text-gray-900 md:text-5xl">
            Membres du conseil
            <br />
            d'administration
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-500">
            Une équipe engagée au service du développement économique,
            de la coopération et de la création de valeur.
          </p>
        </div>

        {/* Members Grid */}
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              className="group"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-200">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />

                {/* Gold Overlay */}
                <div className="absolute inset-0 bg-[#C9A227]/0 transition-all duration-500 group-hover:bg-[#C9A227]/10" />
              </div>

              {/* Info */}
              <div className="mt-5 border-l-2 border-transparent pl-4 transition-all duration-300 group-hover:border-[#C9A227]">
                <h3 className="text-lg font-semibold uppercase tracking-wide text-gray-900">
                  {member.name}
                </h3>

                <p className="mt-1 text-sm text-[#C9A227]">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BoardMembers;