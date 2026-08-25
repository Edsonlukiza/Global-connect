import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";

function Welcome() {
    const navigate = useNavigate();

    const [showLogin, setShowLogin] = useState(false);
    const [email, setEmail] = useState("");

    const handleLogin = (event: React.FormEvent) => {
        event.preventDefault();

        // Temporary demo login.
        // Later this will communicate with our NestJS backend.
        localStorage.setItem("globalConnectUser", email || "Demo User");

        navigate("/home");
    };

    return (
        <main className="app-shell relative">
            <div className="absolute right-5 top-5 z-10 sm:right-8 sm:top-8"><ThemeToggle /></div>
            <div className="mx-auto flex min-h-screen max-w-6xl items-center px-5 py-10 sm:px-8">
                <div className="grid w-full items-stretch border border-slate-200 bg-white lg:grid-cols-[1.15fr_.85fr]">

                    {/* Left side */}
                    <section className="flex flex-col justify-between p-7 sm:p-12">
                        <p className="eyebrow">Global insight, made personal</p>

                        <div className="mt-16 lg:mt-24">
                        <h1 className="text-5xl font-extrabold tracking-[-0.06em] text-slate-950 sm:text-6xl sm:leading-[.98]">
                            See what is happening,
                            <span className="text-teal-700"> where it is happening.</span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-7 text-slate-600">
                            Connect with real people around the world and get trustworthy
                            information directly from someone who is physically there.
                        </p>

                        </div>
                        <div className="mt-12 grid border-t border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-slate-200">
                            <div className="py-4 sm:pr-4">
                                <p className="font-mono text-xs text-teal-700">01</p>
                                <p className="mt-2 text-sm font-bold">Local perspective</p>
                            </div>
                            <div className="py-4 sm:px-4">
                                <p className="font-mono text-xs text-teal-700">02</p>
                                <p className="mt-2 text-sm font-bold">Live connection</p>
                            </div>
                            <div className="py-4 sm:pl-4">
                                <p className="font-mono text-xs text-teal-700">03</p>
                                <p className="mt-2 text-sm font-bold">Clear communication</p>
                            </div>
                        </div>
                    </section>

                    {/* Right side */}
                    <section className="border-t border-slate-200 bg-[#eff3f0] p-7 sm:p-10 lg:border-l lg:border-t-0">
                        {!showLogin ? (
                            <div>
                                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-teal-700 text-xl text-white">
                                    GC
                                </div>

                                <h2 className="mt-7 text-3xl font-extrabold tracking-[-0.05em] text-slate-950">
                                    Begin with a better view.
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-slate-600">
                                    Find trusted local agents and see the reality before making
                                    important decisions.
                                </p>

                                <button
                                    onClick={() => setShowLogin(true)}
                                    className="btn-primary mt-8 w-full"
                                >
                                    Login to Continue
                                </button>

                                <button
                                    onClick={() => setShowLogin(true)}
                                    className="btn-secondary mt-3 w-full"
                                >
                                    Create Account
                                </button>
                            </div>
                        ) : (
                            <div>
                                <button
                                    onClick={() => setShowLogin(false)}
                                    className="text-sm font-semibold text-slate-500 hover:text-teal-700"
                                >
                                    ← Back
                                </button>

                                <h2 className="mt-7 text-3xl font-extrabold tracking-[-0.05em]">
                                    Welcome back
                                </h2>

                                <p className="mt-2 text-sm text-slate-600">
                                    Login to access Global Connect.
                                </p>

                                <form onSubmit={handleLogin} className="mt-8 space-y-5">
                                    <div>
                                        <label className="mb-2 block text-sm font-bold text-slate-700">
                                            Email Address
                                        </label>

                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(event) => setEmail(event.target.value)}
                                            placeholder="you@example.com"
                                            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-bold text-slate-700">
                                            Password
                                        </label>

                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn-primary w-full"
                                    >
                                        Sign In
                                    </button>

                                    <p className="text-center text-xs text-slate-500">
                                        Prototype mode — any email and password will work.
                                    </p>
                                </form>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
}

export default Welcome;
