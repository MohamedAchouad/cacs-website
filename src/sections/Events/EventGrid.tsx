import { motion } from "framer-motion";
import EventCard from "./EventCard";
import { events } from "./Event";

interface Props {
    category: string;
}

const EventGrid = ({ category }: Props) => {

    const filtered =
        category === "Tous"
            ? events
            : events.filter(
                (event) => event.category === category
            );

    return (
        <section className="pb-28">

            <div className="mx-auto max-w-7xl px-6">

                <motion.div
                    layout
                    className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
                >
                    {filtered.map((event) => (
                        <EventCard
                            key={event.id}
                            event={event}
                        />
                    ))}
                </motion.div>

            </div>

        </section>
    );
};

export default EventGrid;