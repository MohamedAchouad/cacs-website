import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Event } from "./Event";
interface Props {
    event: Event;
}

const EventCard = ({ event }: Props) => {
    return (
        <motion.article
            whileHover={{ y: -10 }}
            transition={{ duration: 0.35 }}
            className="group overflow-hidden rounded-[28px] bg-white shadow-sm transition-all duration-300 hover:shadow-2xl"
        >
            {/* Image */}

            <div className="relative h-72 overflow-hidden">

                <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Category */}

                <span className="absolute left-6 top-6 rounded-full bg-[#D4A017] px-4 py-2 text-sm font-semibold text-white shadow-lg">
                    {event.category}
                </span>

                {/* Event Number */}

                <div className="absolute bottom-6 right-6 rounded-xl bg-white/90 px-4 py-2 backdrop-blur-md">
                    <span className="text-lg font-bold text-[#0D3B66]">
                        #{event.id}
                    </span>
                </div>

            </div>

            {/* Content */}

            <div className="p-8">

                <h3 className="text-2xl font-bold leading-snug text-[#0D3B66] transition group-hover:text-[#D4A017]">
                    {event.title}
                </h3>

                <p className="mt-5 line-clamp-3 leading-8 text-slate-600">
                    {event.description}
                </p>
                <Link
                    to={`/events/${event.id}`}
                    className="mt-8 inline-flex items-center gap-2 font-semibold text-[#D4A017] transition hover:gap-4"
                >
                    Lire plus →
                </Link>

            </div>

        </motion.article>
    );
};

export default EventCard;