import { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "./Spinner";

const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;
const DEFAULT_TAG = "car";

function Tag({ theme }) {
  const [gif, setGif] = useState(null);
  const [tag, setTag] = useState(DEFAULT_TAG);
  const [loading, setLoading] = useState(true);
  const isDark = theme === "dark";

  async function fetchData(nextTag = tag, showLoader = true) {
    if (showLoader) {
      setLoading(true);
    }

    try {
      const encodedTag = encodeURIComponent(nextTag.trim() || "random");
      const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${encodedTag}`;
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
        const encodedTag = encodeURIComponent(DEFAULT_TAG);
        const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${encodedTag}`;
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

  function handleGenerate() {
    fetchData(tag);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      fetchData(tag);
    }
  }

  function changeHandler(event) {
    setTag(event.target.value);
  }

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
              isDark ? "text-sky-300" : "text-sky-700"
            }`}
          >
            Search By Tag
          </p>
          <h2
            className={`mt-2 font-serif text-3xl font-bold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Random {tag.trim() || "tag"} GIF
          </h2>
        </div>
        <div
          className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] ${
            isDark ? "bg-sky-400/15 text-sky-200" : "bg-sky-100 text-sky-800"
          }`}
        >
          Custom Prompt
        </div>
      </div>

      <div
        className={`flex flex-1 items-center justify-center rounded-[1.5rem] border p-4 shadow-inner ${
          isDark
            ? "border-sky-400/15 bg-[linear-gradient(180deg,_rgba(14,165,233,0.12),_rgba(2,6,23,0.86))]"
            : "border-sky-100 bg-[linear-gradient(180deg,_rgba(14,165,233,0.12),_rgba(255,255,255,0.92))]"
        }`}
      >
        {loading ? (
          <Spinner label="Searching the tag vault..." theme={theme} />
        ) : (
          <img
            src={gif}
            alt={`A ${tag} GIF from Giphy`}
            className="max-h-[22rem] w-full rounded-[1.25rem] object-contain shadow-[0_18px_35px_rgba(14,165,233,0.18)]"
          />
        )}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={tag}
          onChange={changeHandler}
          onKeyDown={handleKeyDown}
          placeholder="Type a mood, animal, movie..."
          className={`min-w-0 flex-1 rounded-full border px-5 py-3 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-300 ${
            isDark
              ? "border-white/10 bg-slate-900/80 text-slate-100 placeholder:text-slate-500"
              : "border-slate-200 bg-white/90 text-slate-900 placeholder:text-slate-400"
          }`}
        />

        <button
          onClick={handleGenerate}
          className={`rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] transition duration-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 ${
            isDark
              ? "bg-sky-400 text-slate-950 hover:bg-sky-300 focus:ring-offset-slate-950"
              : "bg-slate-950 text-white hover:bg-sky-600 focus:ring-offset-white"
          }`}
        >
          Generate
        </button>
      </div>
    </section>
  );
}

export default Tag;
