import { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "./Spinner";

const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;

function Random({ theme }) {
  const [gif, setGif] = useState(null);
  const [loading, setLoading] = useState(true);
  const isDark = theme === "dark";

  async function fetchData(showLoader = true) {
    if (showLoader) {
      setLoading(true);
    }

    try {
      const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
      const { data } = await axios.get(url);
      const imageSource = data.data.images.downsized_large.url;
      setGif(imageSource);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  useEffect(() => {
    async function loadInitialGif() {
      try {
        const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
        const { data } = await axios.get(url);
        const imageSource = data.data.images.downsized_large.url;
        setGif(imageSource);
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    }

    loadInitialGif();
  }, []);

  return (
    <section
      className={`group flex min-h-[34rem] flex-col rounded-[2rem] border p-5 shadow-[0_20px_60px_rgba(15,23,42,0.16)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 sm:p-6 ${
        isDark ? "border-white/10 bg-slate-950/55" : "border-white/45 bg-white/70"
      }`}
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-[0.3em] ${
              isDark ? "text-emerald-300" : "text-emerald-700"
            }`}
          >
            Surprise Mode
          </p>
          <h2
            className={`mt-2 font-serif text-3xl font-bold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            A Random GIF
          </h2>
        </div>
        <div
          className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] ${
            isDark
              ? "bg-emerald-400/15 text-emerald-200"
              : "bg-emerald-100 text-emerald-800"
          }`}
        >
          Live Fetch
        </div>
      </div>

      <div
        className={`flex flex-1 items-center justify-center rounded-[1.5rem] border p-4 shadow-inner ${
          isDark
            ? "border-emerald-400/15 bg-[linear-gradient(180deg,_rgba(16,185,129,0.12),_rgba(2,6,23,0.86))]"
            : "border-emerald-100 bg-[linear-gradient(180deg,_rgba(16,185,129,0.12),_rgba(255,255,255,0.92))]"
        }`}
      >
        {loading ? (
          <Spinner label="Finding a fresh GIF..." theme={theme} />
        ) : (
          <img
            src={gif}
            alt="A random GIF from Giphy"
            className="max-h-[22rem] w-full rounded-[1.25rem] object-contain shadow-[0_18px_35px_rgba(16,185,129,0.18)]"
          />
        )}
      </div>

      <button
        onClick={() => fetchData()}
        className={`mt-5 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] transition duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 ${
          isDark
            ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400 focus:ring-offset-slate-950"
            : "bg-slate-950 text-white hover:bg-emerald-600 focus:ring-offset-white"
        }`}
      >
        Generate Another
      </button>
    </section>
  );
}

export default Random;
