import { Link } from "react-router-dom";

const categories = [
    {
        icon: "💼",
        title: "Business & Markets",
        description:
            "Explore real markets, suppliers, products and business opportunities.",
    },
    {
        icon: "✈️",
        title: "Tourism & Travel",
        description:
            "See destinations through the eyes of people who are already there.",
    },
    {
        icon: "🏠",
        title: "Real Estate",
        description:
            "Inspect properties and locations before travelling or investing.",
    },
];

function Explore() {
    return (
        <main className="app-shell">
            <div className="page-wrap">
                <div className="max-w-2xl">
                    <p className="eyebrow">01 / Choose your direction</p>

                    <h1 className="page-title">
                        What do you want to explore?
                    </h1>

                    <p className="page-copy">
                        Choose the area where you need real-time information.
                    </p>
                </div>

                <div className="mt-10 grid border border-slate-200 bg-slate-200 md:grid-cols-3 md:gap-px">
                    {categories.map((category) => (
                        <Link
                            key={category.title}
                            to={`/select?category=${encodeURIComponent(category.title)}`}
                            className="group bg-white p-6 transition duration-200 hover:bg-teal-50/60"
                        >
                            <div className="text-3xl">{category.icon}</div>

                            <h2 className="mt-14 text-lg font-extrabold tracking-[-0.03em] text-slate-950 group-hover:text-teal-800">
                                {category.title}
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-600">
                                {category.description}
                            </p>

                            <div className="mt-6 text-sm font-bold text-teal-700">
                                Choose direction <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}

export default Explore;
