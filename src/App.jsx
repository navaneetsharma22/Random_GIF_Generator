import { useEffect, useState } from "react";
import Random from "./components/Random";
import Tag from "./components/Tag";

const THEME_KEY = "random-gif-theme";

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const isDark = theme === "dark";

  return (
    <main
      className={`min-h-screen overflow-x-hidden px-4 py-8 transition-colors duration-500 sm:px-6 lg:px-8 ${
        isDark
          ? "bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.2),_transparent_30%),linear-gradient(135deg,_#020617_0%,_#0f172a_40%,_#1d4ed8_100%)] text-slate-100"
          : "bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.3),_transparent_35%),linear-gradient(135deg,_#123458_0%,_#1f6e8c_45%,_#d4f6ff_100%)] text-slate-950"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
        <div
          className={`mb-10 w-full max-w-4xl rounded-[2rem] border px-6 py-8 text-center shadow-[0_24px_80px_rgba(8,32,58,0.28)] backdrop-blur-xl transition-colors duration-500 sm:px-10 ${
            isDark
              ? "border-white/10 bg-slate-950/45"
              : "border-white/30 bg-white/18"
          }`}
        >
          <div className="mb-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p
              className={`inline-flex rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] ${
                isDark
                  ? "border-cyan-300/30 bg-cyan-300/10 text-cyan-100"
                  : "border-white/50 bg-white/50 text-slate-700"
              }`}
            >
              Giphy Playground
            </p>

            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.28em] transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                isDark
                  ? "bg-white/10 text-slate-100 hover:bg-white/18 focus:ring-cyan-300 focus:ring-offset-slate-900"
                  : "bg-slate-950 text-white hover:bg-slate-800 focus:ring-slate-500 focus:ring-offset-white/40"
              }`}
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              title={`Switch to ${isDark ? "light" : "dark"} mode`}
            >
              <span className="text-lg leading-none" aria-hidden="true">
                {isDark ? "☀" : "☾"}
              </span>
            </button>
          </div>

          <h1
            className={`font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            Random GIF Explorer
          </h1>
          <p
            className={`mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base ${
              isDark ? "text-slate-300" : "text-slate-800/80"
            }`}
          >
            Pull a surprise GIF instantly or steer the chaos with your own tag.
            Fast, playful, and now ready for both light and dark mode.
          </p>
        </div>

        <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-2">
          <Random theme={theme} />
          <Tag theme={theme} />
        </div>
      </div>
    </main>
  );
}

export default App;
