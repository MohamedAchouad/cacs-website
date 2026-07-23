interface Props {
    category: string;
    setCategory: (value: string) => void;
}

const filters = [
    "Tous",
    "Webinaire",
    "Visite",
    "RENCONTRE D'ECHANGES",
    "Signature",
];

const FilterBar = ({
    category,
    setCategory,
}: Props) => {
    return (
        <section className="py-16">

            <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4 px-6">

                {filters.map((filter) => (

                    <button
                        key={filter}
                        onClick={() => setCategory(filter)}
                        className={`rounded-full px-8 py-3 text-sm font-semibold transition-all duration-300 ${category === filter
                                ? "bg-[#D4A017] text-white shadow-lg"
                                : "bg-white border border-slate-200 text-slate-700 hover:border-[#D4A017] hover:text-[#D4A017] hover:-translate-y-1"
                            }`}
                    >
                        {filter}
                    </button>

                ))}

            </div>

        </section>
    );
};

export default FilterBar;