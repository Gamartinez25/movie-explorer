import { useState, useEffect } from "react";
import { MovieSearchResult, MovieSearchResponse } from "@/types/movie";
import { MovieCard } from "./MovieCard";
import { MovieGridSkeleton } from "./MovieCardSkeleton";
import { Sparkles } from "lucide-react";

interface RecommendedMoviesProps {
  isFavorite: (imdbID: string) => boolean;
  onToggleFavorite: (movie: MovieSearchResult) => void;
  onMovieClick: (imdbID: string) => void;
}

const API_KEY = "778f7a20";
const RECOMMENDED_SEARCHES = ["Batman", "Marvel", "Star Wars", "Harry Potter"];

export function RecommendedMovies({
  isFavorite,
  onToggleFavorite,
  onMovieClick,
}: RecommendedMoviesProps) {
  const [movies, setMovies] = useState<MovieSearchResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommended = async () => {
      try {
        const randomSearch =
          RECOMMENDED_SEARCHES[
            Math.floor(Math.random() * RECOMMENDED_SEARCHES.length)
          ];
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${randomSearch}&type=movie`
        );
        const data: MovieSearchResponse = await response.json();

        if (data.Response === "True" && data.Search) {
          setMovies(data.Search.slice(0, 10));
        }
      } catch (error) {
        console.error("Error fetching recommended movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommended();
  }, []);

  if (loading) {
    return (
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold text-foreground">
            Recomendadas para ti
          </h2>
        </div>
        <MovieGridSkeleton count={5} />
      </section>
    );
  }

  if (movies.length === 0) return null;

  return (
    <section className="mb-10 animate-slide-up">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold text-foreground">
          Recomendadas para ti
        </h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            isFavorite={isFavorite(movie.imdbID)}
            onToggleFavorite={onToggleFavorite}
            onClick={onMovieClick}
          />
        ))}
      </div>
    </section>
  );
}
