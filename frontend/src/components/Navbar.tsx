import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
    return (
        <nav className="theme-navbar border-b border-slate-200 bg-[#f7f8f6]/95 px-5 py-4 backdrop-blur sm:px-8">
            <div className="mx-auto flex max-w-6xl items-center justify-between">
                <Link to="/home" className="text-lg font-extrabold tracking-[-0.05em] text-slate-950">
                    Global<span className="text-teal-700">Connect</span>
                </Link>

                <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Link to="/home" className="hidden transition hover:text-slate-950 sm:block">How it works</Link>
                    <ThemeToggle />
                    <Link
                        to="/explore"
                        className="btn-primary px-3.5 py-2"
                    >
                        Explore locals
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
