import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="app-shell hero-background">
            <section className="mx-auto flex min-h-[calc(100vh-65px)] max-w-6xl flex-col justify-center px-5 py-14 sm:px-8">
                <div className="grid items-end gap-10 border-b border-slate-200 pb-12 lg:grid-cols-[1.35fr_.65fr]">
                  <div>
                    <p className="eyebrow">A clearer view from anywhere</p>
                    <h1 className="mt-4 max-w-4xl text-5xl font-extrabold tracking-[-0.06em] text-slate-950 sm:text-7xl sm:leading-[.98]">
                        Make decisions with
                        <span className="text-teal-700"> someone on the ground.</span>
                    </h1>
                  </div>
                  <div className="border-l-0 border-slate-200 pb-1 lg:border-l lg:pl-8">
                    <p className="text-base leading-7 text-slate-600">
                      Global Connect pairs you with trusted local experts for a live, unfiltered look at places, markets, and opportunities.
                    </p>
                    <Link to="/explore" className="btn-primary mt-6">Find a local expert <span className="ml-2">→</span></Link>
                  </div>
                </div>
                <div className="grid divide-y divide-slate-200 text-left md:grid-cols-3 md:divide-x md:divide-y-0">
                    {[["01", "Discover", "Find an expert in the location and field that matters to you."], ["02", "Connect live", "See the detail, ask questions, and gain context in real time."], ["03", "Move forward", "Use a first-hand view to make your next decision with confidence."]].map(([number, title, copy]) => (
                      <div key={number} className="py-7 md:px-7 md:first:pl-0 md:last:pr-0">
                        <p className="font-mono text-xs text-teal-700">{number}</p><h3 className="mt-4 font-bold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
                      </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Home;
