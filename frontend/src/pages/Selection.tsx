import { Link, useSearchParams } from "react-router-dom";

const selectionData: Record<
    string,
    {
        services: string[];
        countries: string[];
        interests: Record<string, string[]>;
    }
> = {
    "Business & Markets": {
        services: ["International Markets"],
        countries: ["China", "Turkey"],
        interests: {
            China: ["Clothing", "Electronics", "Machinery"],
            Turkey: ["Textiles", "Shoes", "Furniture"],
        },
    },

    "Tourism & Travel": {
        services: ["Tourism"],
        countries: ["Tanzania"],
        interests: {
            Tanzania: ["Safari", "Beaches", "Hotels"],
        },
    },

    "Real Estate": {
        services: ["Property Viewing"],
        countries: ["Tanzania"],
        interests: {
            Tanzania: ["Apartments", "Land", "Houses"],
        },
    },
};

function Selection() {
    const [searchParams] = useSearchParams();

    const category = searchParams.get("category");
    const service = searchParams.get("service");
    const country = searchParams.get("country");

    if (!category || !selectionData[category]) {
        return (
            <main className="app-shell p-10 text-center">
                <h1 className="text-2xl font-extrabold tracking-tight">Category not found</h1>
                <Link to="/explore" className="mt-6 inline-block text-teal-700">
                    Back to categories
                </Link>
            </main>
        );
    }

    const data = selectionData[category];

    /* STEP 2: SERVICE */
    if (!service) {
        return (
            <SelectionLayout
                step="STEP 2 OF 4"
                title="What service do you need?"
                subtitle={`Choose a service under ${category}.`}
                options={data.services}
                getLink={(option) =>
                    `/select?category=${encodeURIComponent(
                        category
                    )}&service=${encodeURIComponent(option)}`
                }
            />
        );
    }

    /* STEP 3: COUNTRY */
    if (!country) {
        return (
            <SelectionLayout
                step="STEP 3 OF 4"
                title="Which country are you interested in?"
                subtitle={`Choose where you want to explore for ${service}.`}
                options={data.countries}
                getLink={(option) =>
                    `/select?category=${encodeURIComponent(
                        category
                    )}&service=${encodeURIComponent(
                        service
                    )}&country=${encodeURIComponent(option)}`
                }
            />
        );
    }

    /* STEP 4: INTEREST */
    const interests = data.interests[country] || [];

    return (
        <SelectionLayout
            step="STEP 4 OF 4"
            title="What specifically are you looking for?"
            subtitle={`Choose your specific interest in ${country}.`}
            options={interests}
            getLink={(option) =>
                `/agents?category=${encodeURIComponent(
                    category
                )}&service=${encodeURIComponent(
                    service
                )}&country=${encodeURIComponent(
                    country
                )}&interest=${encodeURIComponent(option)}`
            }
        />
    );
}

type SelectionLayoutProps = {
    step: string;
    title: string;
    subtitle: string;
    options: string[];
    getLink: (option: string) => string;
};

function SelectionLayout({
    step,
    title,
    subtitle,
    options,
    getLink,
}: SelectionLayoutProps) {
    return (
        <main className="app-shell">
            <div className="page-wrap max-w-4xl">
                <p className="eyebrow">{step.replace("STEP ", "")}</p>

                <h1 className="page-title">{title}</h1>

                <p className="page-copy">{subtitle}</p>

                <div className="mt-10 grid border-t border-slate-200 md:grid-cols-2 md:border-l">
                    {options.map((option) => (
                        <Link
                            key={option}
                            to={getLink(option)}
                            className="group flex items-center justify-between border-b border-r border-slate-200 bg-white p-5 transition hover:bg-teal-50/70"
                        >
                            <span className="font-bold text-slate-900">{option}</span>
                            <span className="text-teal-700 transition-transform group-hover:translate-x-1">→</span>
                        </Link>
                    ))}
                </div>

                <Link
                    to="/explore"
                    className="mt-8 block text-sm font-medium text-slate-500 transition hover:text-teal-700"
                >
                    ← Start again
                </Link>
            </div>
        </main>
    );
}

export default Selection;
