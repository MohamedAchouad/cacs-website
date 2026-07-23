import Header from "../components/layout/Header";
import Footer from "../sections/Footer/Footer";

import HeroBanner from "../sections/Events/Hero";
import FilterBar from "../sections/Events/Filter";
import EventGrid from "../sections/Events/EventGrid";

import { useState } from "react";

const Events = () => {
    const [category, setCategory] = useState("Tous");

    return (
        <>
            <Header />

            <main className="bg-[#F8FAFC] min-h-screen">

                <HeroBanner />

                <FilterBar
                    category={category}
                    setCategory={setCategory}
                />

                <EventGrid category={category} />

            </main>

            <Footer />
        </>
    );
};

export default Events;