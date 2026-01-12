import { MovieSearchResult } from "@/types/movie";
import { MovieCard } from "./MovieCard";
import { MovieGridSkeleton } from "./MovieCardSkeleton";

interface MovieGridProps {
  movies: MovieSearchResult[];
  loading?: boolean;
  isFavorite: (imdbID: string) => boolean;
  onToggleFavorite: (movie: MovieSearchResult) => void;
  onMovieClick: (imdbID: string) => void;
}

export function MovieGrid({
  movies,
  loading = false,
  isFavorite,
  onToggleFavorite,
  onMovieClick,
}: MovieGridProps) {
  if (loading) {
    return <MovieGridSkeleton />;
  }

  if (movies.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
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
  );
}
