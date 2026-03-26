import React, { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "./Spinner";

const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;

function Tag() {
  const [gif, setGif] = useState(null);
  const [tag, setTag] = useState("car");
  const [loading, setLoading] = useState(false);

  async function fetchData() {
    setLoading(true);
    try {
      const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
      const { data } = await axios.get(url);
      const imageSource = data.data.images.downsized_large.url;
      setGif(imageSource);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchData();
  }, []);

  function clickHandler() {
    fetchData();
  }

  function changeHandler(event) {
    setTag(event.target.value);
  }

  return (
    <div
      className="w-1/2 bg-blue-500 rounded-lg border border-black
      flex flex-col items-center gap-y-5 mt-[15px]"
    >
      <h1 className="text-2xl underline uppercase font-bold mt-[15px]">
        Random {tag} Gif
      </h1>

      {loading ? <Spinner /> : <img src={gif} width="450" alt="tag gif" />}

      <input
        type="text"
        value={tag}
        onChange={changeHandler}
        className="w-10/12 text-lg py-2 rounded-lg mb-[3px] text-center bg-blue-200"
      />

      <button
        onClick={clickHandler}
        className="w-10/12 bg-yellow-500 text-lg py-2 rounded-lg mb-[20px]"
      >
        Generate
      </button>
    </div>
  );
}

export default Tag;
