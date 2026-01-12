import { useState, useCallback } from "react";
import { MovieDetail } from "@/types/movie";

const API_KEY = "778f7a20";
const BASE_URL = "https://www.omdbapi.com/";

export function useMovieDetail() {
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMovieDetail = useCallback(async (imdbID: string) => {
    setLoading(true);
    setError(null);

    try {
      const url = `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Error al conectar con el servidor");
      }

      const data: MovieDetail = await response.json();

      if (data.Response === "False") {
        setError(data.Error || "No se encontró la película");
        setMovie(null);
      } else {
        setMovie(data);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocurrió un error al cargar los detalles"
      );
      setMovie(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearDetail = useCallback(() => {
    setMovie(null);
    setError(null);
  }, []);

  return {
    movie,
    loading,
    error,
    fetchMovieDetail,
    clearDetail,
  };
}
