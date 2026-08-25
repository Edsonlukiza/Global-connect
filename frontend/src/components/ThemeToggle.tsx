import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function getInitialTheme(): Theme {
    const savedTheme = localStorage.getItem("globalConnectTheme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("globalConnectTheme", theme);
    }, [theme]);

    const nextTheme = theme === "light" ? "dark" : "light";

    return (
        <button
            type="button"
            onClick={() => setTheme(nextTheme)}
            aria-label={`Switch to ${nextTheme} mode`}
            aria-pressed={theme === "dark"}
            className="theme-toggle"
        >
            <span className="theme-toggle-icon" aria-hidden="true">
                {theme === "light" ? "☀" : "☾"}
            </span>
            <span className="sr-only">Switch to {nextTheme} mode</span>
        </button>
    );
}

export default ThemeToggle;
