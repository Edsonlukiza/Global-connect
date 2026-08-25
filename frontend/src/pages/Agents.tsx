import { Link, useSearchParams } from "react-router-dom";
import { agents } from "../data/agents";

function Agents() {
    const [searchParams] = useSearchParams();

    const category = searchParams.get("category");
    const service = searchParams.get("service");
    const country = searchParams.get("country");
    const interest = searchParams.get("interest");

    const filteredAgents = agents.filter(
        (agent) =>
            agent.category === category &&
            agent.service === service &&
            agent.country === country &&
            agent.interest === interest
    );

    return (
        <main className="app-shell">
            <div className="page-wrap">
                <Link to="/explore" className="text-sm font-bold text-teal-700 transition hover:text-teal-900">
                    ← Start a new search
                </Link>

                <p className="mt-8 eyebrow">
                    Available local experts
                </p>

                <h1 className="page-title">
                    People who can help you right now
                </h1>

                <div className="mt-5 flex flex-wrap gap-2">
                    {[category, service, country, interest].map(
                        (item) =>
                            item && (
                                <span
                                    key={item}
                                    className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800"
                                >
                                    {item}
                                </span>
                            )
                    )}
                </div>

                {filteredAgents.length === 0 ? (
                    <div className="mt-10 border border-slate-200 bg-white p-8">
                        <h2 className="text-xl font-extrabold tracking-tight">No agent found yet</h2>
                        <p className="mt-3 text-slate-600">
                            There is currently no local agent matching this exact request.
                        </p>
                    </div>
                ) : (
                    <div className="mt-10 grid border border-slate-200 bg-slate-200 md:grid-cols-2 md:gap-px lg:grid-cols-3">
                        {filteredAgents.map((agent) => (
                            <div
                                key={agent.id}
                                className="group bg-white"
                            >
                                <img
                                    src={agent.image}
                                    alt={agent.name}
                                    className="h-52 w-full object-cover grayscale-[15%] transition duration-300 group-hover:grayscale-0"
                                />

                                <div className="p-5">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-lg font-extrabold tracking-[-0.03em]">{agent.name}</h2>

                                        <span className="text-xs font-semibold text-emerald-700">
                                            ● Online
                                        </span>
                                    </div>

                                    <p className="mt-2 text-sm text-slate-500">
                                        📍 {agent.city}, {agent.country}
                                    </p>

                                    <p className="mt-4 min-h-12 text-sm leading-6 text-slate-600">
                                        {agent.bio}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between">
                                        <span className="text-sm font-bold text-amber-700">
                                            ★ {agent.rating}
                                        </span>

                                        <Link
                                            to={`/agent/${agent.id}`}
                                            className="btn-secondary px-3 py-2 text-xs"
                                        >
                                            View Profile
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}

export default Agents;
