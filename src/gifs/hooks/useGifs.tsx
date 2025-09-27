import { useRef, useState } from "react";
import type { Gif } from "../interfaces/gif.interface";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";

//const gifsCache: Record<string, Gif[]> = {};

export const useGifs = () => {
  const previousSearch: string[] = [];
  const [gifs, setgifs] = useState<Gif[]>([]);
  const [previousTerms, setpreviousTerms] = useState(previousSearch);

  const gifsCache = useRef<Record<string, Gif[]>>({});

  const handleTermClicked = async (term: string) => {
    if (gifsCache.current[term]) {
      setgifs(gifsCache.current[term]);
      return;
    }

    const gifs = await getGifsByQuery(term);
    setgifs(gifs);
  };

  const handleSearch = async (query: string) => {
    query = query.trim().toLowerCase();
    if (query.length === 0) return;

    if (previousTerms.includes(query)) return;

    setpreviousTerms([query, ...previousTerms].slice(0, 8));

    const gifs = await getGifsByQuery(query);

    setgifs(gifs);

    gifsCache.current[query] = gifs;
  };
  return {
    gifs,
    previousTerms,
    handleSearch,
    handleTermClicked,
  };
};
