import { useState, useCallback } from "react";
import { MovieSearchResult, MovieSearchResponse, FilterType } from "@/types/movie";

const API_KEY = "778f7a20";
const BASE_URL = "https://www.omdbapi.com/";

export function useMovieSearch() {
  const [results, setResults] = useState<MovieSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentQuery, setCurrentQuery] = useState("");
  const [currentFilter, setCurrentFilter] = useState<FilterType>("all");

  const searchMovies = useCallback(
    async (query: string, page: number = 1, filter: FilterType = "all") => {
      if (!query.trim()) {
        setError("Por favor, ingresa un término de búsqueda");
        return;
      }

      if (query.length > 50) {
        setError("El término de búsqueda no puede exceder 50 caracteres");
        return;
      }

      setLoading(true);
      setError(null);
      setCurrentQuery(query);
      setCurrentPage(page);
      setCurrentFilter(filter);

      try {
        let url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}`;
        
        if (filter === "movie" || filter === "series") {
          url += `&type=${filter}`;
        }

        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error("Error al conectar con el servidor");
        }

        const data: MovieSearchResponse = await response.json();

        if (data.Response === "False") {
          setError(data.Error || "No se encontraron resultados");
          setResults([]);
          setTotalResults(0);
        } else {
          setResults(data.Search || []);
          setTotalResults(parseInt(data.totalResults || "0", 10));
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Ocurrió un error al buscar películas"
        );
        setResults([]);
        setTotalResults(0);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const goToPage = useCallback(
    (page: number) => {
      if (currentQuery) {
        searchMovies(currentQuery, page, currentFilter);
      }
    },
    [currentQuery, currentFilter, searchMovies]
  );

  const clearSearch = useCallback(() => {
    setResults([]);
    setError(null);
    setTotalResults(0);
    setCurrentPage(1);
    setCurrentQuery("");
  }, []);

  return {
    results,
    loading,
    error,
    totalResults,
    currentPage,
    currentQuery,
    searchMovies,
    goToPage,
    clearSearch,
  };
}
