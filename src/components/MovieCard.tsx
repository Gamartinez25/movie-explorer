import { useState } from "react";
import { Heart, Film, Tv, Monitor } from "lucide-react";
import { MovieSearchResult } from "@/types/movie";

interface MovieCardProps {
  movie: MovieSearchResult;
  isFavorite: boolean;
  onToggleFavorite: (movie: MovieSearchResult) => void;
  onClick: (imdbID: string) => void;
}

const placeholderImage = "https://via.placeholder.com/300x450?text=No+Image";

const typeIcons = {
  movie: Film,
  series: Tv,
  episode: Monitor,
};

const typeLabels = {
  movie: "Película",
  series: "Serie",
  episode: "Episodio",
};

export function MovieCard({
  movie,
  isFavorite,
  onToggleFavorite,
  onClick,
}: MovieCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const posterUrl =
    movie.Poster && movie.Poster !== "N/A" && !imageError
      ? movie.Poster
      : placeholderImage;

  const TypeIcon = typeIcons[movie.Type] || Film;

  return (
    <article
      className="group relative bg-card rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 cursor-pointer animate-fade-in"
      onClick={() => onClick(movie.imdbID)}
    >
      {/* Poster Container */}
      <div className="relative aspect-[2/3] overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 skeleton-shimmer" />
        )}
        <img
          src={posterUrl}
          alt={`Poster de ${movie.Title}`}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(movie);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full transition-all duration-200 ${
            isFavorite
              ? "bg-primary text-primary-foreground"
              : "bg-black/40 text-white hover:bg-black/60"
          }`}
          aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
        >
          <Heart
            className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`}
          />
        </button>

        {/* Type Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-badge text-badge-foreground text-xs font-medium">
          <TypeIcon className="h-3 w-3" />
          <span>{typeLabels[movie.Type]}</span>
        </div>

        {/* Year Badge */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/50 text-white text-xs font-medium">
          {movie.Year}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground line-clamp-2 leading-tight group-hover:text-primary transition-colors">
          {movie.Title}
        </h3>
      </div>
    </article>
  );
}
