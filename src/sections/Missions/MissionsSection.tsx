import { motion } from "framer-motion";
import { missions } from "./missions";

const Missions = () => {
  return (
    <section id="missions" className="bg-[#F8FAFC] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* Section Title */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-secondary/10 px-4 py-2 text-sm font-semibold text-secondary">
            NOS MISSIONS
          </span>

          <h2 className="mt-6 text-4xl font-bold text-primary lg:text-5xl">
            Agir au cœur du développement économique africain
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Nous connectons les entreprises, accompagnons les investisseurs
            et favorisons une coopération économique durable entre le Maroc
            et les pays africains.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

          {missions.map((mission, index) => {
            const Icon = mission.icon;

            return (
              <motion.div
                key={mission.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group rounded-3xl bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl"
              >
                {/* Icon */}

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white transition duration-300 group-hover:bg-secondary">

                  <Icon size={32} />

                </div>

                {/* Title */}

                <h3 className="mt-8 text-2xl font-semibold text-primary">
                  {mission.title}
                </h3>

                {/* Description */}

                <p className="mt-5 leading-8 text-gray-600">
                  {mission.description}
                </p>

                {/* Decorative line */}

                <div className="mt-8 h-1 w-16 rounded-full bg-secondary transition-all duration-300 group-hover:w-full" />

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Missions;