import { useState } from "react";
import { X, Star, Clock, Calendar, Heart, Play, Award, Users } from "lucide-react";
import { MovieDetail } from "@/types/movie";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

interface MovieDetailModalProps {
  movie: MovieDetail | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  loading?: boolean;
}

const placeholderImage = "https://via.placeholder.com/300x450?text=No+Image";

export function MovieDetailModal({
  movie,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
  loading = false,
}: MovieDetailModalProps) {
  const [imageError, setImageError] = useState(false);

  if (loading) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-card">
          <DialogTitle className="sr-only">Cargando detalles</DialogTitle>
          <div className="flex flex-col md:flex-row animate-pulse">
            <div className="w-full md:w-1/3 aspect-[2/3] skeleton-shimmer" />
            <div className="flex-1 p-8 space-y-4">
              <div className="h-8 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-1/2" />
              <div className="h-4 bg-muted rounded w-full" />
              <div className="h-4 bg-muted rounded w-full" />
              <div className="h-4 bg-muted rounded w-3/4" />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (!movie) return null;

  const posterUrl =
    movie.Poster && movie.Poster !== "N/A" && !imageError
      ? movie.Poster
      : placeholderImage;

  const rating = parseFloat(movie.imdbRating);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 overflow-hidden bg-card border-none">
        <DialogTitle className="sr-only">{movie.Title}</DialogTitle>
        
       

        <div className="flex flex-col md:flex-row max-h-[90vh] overflow-y-auto">
          {/* Poster Section */}
          <div className="w-full md:w-2/5 relative shrink-0">
            <img
              src={posterUrl}
              alt={`Poster de ${movie.Title}`}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:bg-gradient-to-r" />
            
            {/* Action Buttons on Poster */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-3">
             
              <Button
                variant="outline"
                onClick={onToggleFavorite}
                className={`w-full h-12 rounded-xl gap-2 border-2 ${
                  isFavorite
                    ? "bg-primary/10 border-primary text-primary"
                    : "bg-white/10 border-white/30 text-white hover:bg-white/20"
                }`}
              >
                <Heart
                  className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`}
                />
                {isFavorite ? "En Favoritos" : "Agregar a Favoritos"}
              </Button>
            </div>
          </div>

          {/* Info Section */}
          <div className="flex-1 p-6 md:p-8 overflow-y-auto">
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {movie.Title}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {movie.Year}
                </span>
                <span>•</span>
                <span>{movie.Genre}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {movie.Runtime}
                </span>
                {movie.Rated && movie.Rated !== "N/A" && (
                  <>
                    <span>•</span>
                    <span className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-xs font-medium">
                      {movie.Rated}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Rating */}
            {!isNaN(rating) && (
              <div className="flex items-center gap-3 mb-6 p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-1.5">
                  <Star className="h-6 w-6 text-rating fill-current" />
                  <span className="text-2xl font-bold text-foreground">
                    {movie.imdbRating}
                  </span>
                  <span className="text-muted-foreground">/10</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ({movie.imdbVotes} votos)
                </span>
              </div>
            )}

            {/* Plot */}
            <div className="mb-6">
              <p className="text-foreground leading-relaxed">{movie.Plot}</p>
            </div>

            {/* Cast & Crew */}
            <div className="space-y-4">
              {movie.Director && movie.Director !== "N/A" && (
                <div className="flex gap-3">
                  <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide min-w-[80px]">
                    Director
                  </span>
                  <span className="text-foreground">{movie.Director}</span>
                </div>
              )}
              {movie.Actors && movie.Actors !== "N/A" && (
                <div className="flex gap-3">
                  <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide min-w-[80px]">
                    Reparto
                  </span>
                  <span className="text-foreground">{movie.Actors}</span>
                </div>
              )}
              
            </div>

            {/* Awards */}
            {movie.Awards && movie.Awards !== "N/A" && (
              <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-foreground">Premios</span>
                </div>
                <p className="text-sm text-muted-foreground">{movie.Awards}</p>
              </div>
            )}

            {/* Additional Info */}
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              {movie.Released && movie.Released !== "N/A" && (
                <div>
                  <span className="text-muted-foreground">Estreno</span>
                  <p className="font-medium text-foreground">{movie.Released}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
