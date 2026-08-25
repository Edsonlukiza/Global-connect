import { Link, useParams } from "react-router-dom";
import { agents } from "../data/agents";

function AgentProfile() {
    const { id } = useParams();

    const agent = agents.find((item) => item.id === Number(id));

    if (!agent) {
        return <div className="app-shell p-10">Agent not found.</div>;
    }

    return (
        <main className="app-shell">
            <div className="page-wrap max-w-5xl">
                <Link to="/agents" className="text-sm font-bold text-teal-700 hover:text-teal-900">← All experts</Link>
                <div className="mt-7 border border-slate-200 bg-white p-6 sm:p-8">
                    <div className="flex flex-col gap-7 md:flex-row">
                        <img
                            src={agent.image}
                            alt={agent.name}
                            className="h-36 w-36 object-cover sm:h-44 sm:w-44"
                        />

                        <div>
                            <div className="flex items-center gap-3">
                                <h1 className="text-3xl font-extrabold tracking-[-0.05em]">{agent.name}</h1>
                                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                    ● Online
                                </span>
                            </div>

                            <p className="mt-3 text-sm text-slate-500">
                                📍 {agent.city}, {agent.country}
                            </p>

                            <p className="mt-5 leading-7 text-slate-600">
                                {agent.bio}
                            </p>

                            <div className="mt-6">
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Languages</p>

                                <div className="mt-2 flex gap-2">
                                    {agent.languages.map((language) => (
                                        <span
                                            key={language}
                                            className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700"
                                        >
                                            {language}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-6 font-bold text-amber-700">
                                ★ {agent.rating} rating · {agent.reviews} reviews
                            </div>

                            <Link
                                to={`/call/${agent.id}`}
                                className="btn-primary mt-7"
                            >
                                📹 Start Live Connection
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-5 border border-teal-200 bg-teal-50/60 p-5">
                    <div className="flex items-start gap-4">
                        <div className="font-mono text-sm font-medium text-teal-700">AI</div>

                        <div>
                            <h2 className="font-bold">Language assistance, when you need it</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                Global Connect can provide translated captions and AI-assisted
                                communication when users speak different languages.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default AgentProfile;
