import { useState, useEffect, useCallback } from "react";
import { MovieSearchResult } from "@/types/movie";

const FAVORITES_KEY = "movie-explorer-favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<MovieSearchResult[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch {
        setFavorites([]);
      }
    }
  }, []);

  const saveFavorites = useCallback((newFavorites: MovieSearchResult[]) => {
    setFavorites(newFavorites);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
  }, []);

  const addFavorite = useCallback(
    (movie: MovieSearchResult) => {
      const exists = favorites.some((f) => f.imdbID === movie.imdbID);
      if (!exists) {
        saveFavorites([...favorites, movie]);
      }
    },
    [favorites, saveFavorites]
  );

  const removeFavorite = useCallback(
    (imdbID: string) => {
      saveFavorites(favorites.filter((f) => f.imdbID !== imdbID));
    },
    [favorites, saveFavorites]
  );

  const isFavorite = useCallback(
    (imdbID: string) => {
      return favorites.some((f) => f.imdbID === imdbID);
    },
    [favorites]
  );

  const toggleFavorite = useCallback(
    (movie: MovieSearchResult) => {
      if (isFavorite(movie.imdbID)) {
        removeFavorite(movie.imdbID);
      } else {
        addFavorite(movie);
      }
    },
    [isFavorite, removeFavorite, addFavorite]
  );

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    toggleFavorite,
  };
}
