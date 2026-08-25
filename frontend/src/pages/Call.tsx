import { useParams, Link } from "react-router-dom";
import { agents } from "../data/agents";

function Call() {
    const { id } = useParams();

    const agent = agents.find((item) => item.id === Number(id));

    return (
        <main className="app-shell p-5 sm:p-8">
            <div className="mx-auto max-w-6xl">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">● Connected</p>
                        <h1 className="mt-1 text-xl font-extrabold tracking-tight">
                            Live with {agent?.name}
                        </h1>
                    </div>

                    <div className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800">
                        AI translation · On
                    </div>
                </div>

                <div className="relative flex h-[60vh] items-center justify-center overflow-hidden border border-slate-300 bg-slate-900 text-white">
                    <div className="text-center">
                        <img
                            src={agent?.image}
                            alt={agent?.name}
                            className="mx-auto h-28 w-28 rounded-full border-2 border-white/20 object-cover"
                        />

                        <h2 className="mt-5 text-2xl font-extrabold tracking-tight">{agent?.name}</h2>

                        <p className="mt-2 text-slate-400">
                            Live video will appear here
                        </p>
                    </div>

                    <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-4">
                        <button aria-label="Mute microphone" className="rounded-full border border-white/15 bg-white/10 px-5 py-3.5 transition hover:bg-white/20">
                            🎤
                        </button>

                        <button aria-label="Toggle camera" className="rounded-full border border-white/15 bg-white/10 px-5 py-3.5 transition hover:bg-white/20">
                            📹
                        </button>

                        <Link
                            to="/agents"
                            className="rounded-full bg-rose-600 px-5 py-3.5 text-sm font-bold transition hover:bg-rose-500"
                        >
                            End Call
                        </Link>
                    </div>
                </div>

                <div className="mt-5 border border-slate-200 bg-white p-5">
                    <p className="eyebrow">
                        AI LIVE CAPTIONS
                    </p>

                    <p className="mt-3 text-sm leading-6 text-slate-700">
                        <span className="font-semibold">{agent?.name}:</span> Welcome! I
                        am currently at the market. Tell me what products you would like to
                        see.
                    </p>
                </div>
            </div>
        </main>
    );
}

export default Call;
