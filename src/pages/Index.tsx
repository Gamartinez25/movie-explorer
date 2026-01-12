import { useState, useCallback } from "react";
import { Hero } from "@/components/Hero";
import { SearchBar } from "@/components/SearchBar";
import { FilterTabs } from "@/components/FilterTabs";
import { MovieGrid } from "@/components/MovieGrid";
import { MovieDetailModal } from "@/components/MovieDetailModal";
import { SearchHistory } from "@/components/SearchHistory";
import { RecommendedMovies } from "@/components/RecommendedMovies";
import { Pagination } from "@/components/Pagination";
import { EmptyState } from "@/components/EmptyState";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useMovieSearch } from "@/hooks/useMovieSearch";
import { useMovieDetail } from "@/hooks/useMovieDetail";
import { useFavorites } from "@/hooks/useFavorites";
import { useSearchHistory } from "@/hooks/useSearchHistory";
import { FilterType, MovieSearchResult } from "@/types/movie";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("movie");
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);

  const {
    results,
    loading,
    error,
    totalResults,
    currentPage,
    currentQuery,
    searchMovies,
    goToPage,
    clearSearch,
  } = useMovieSearch();

  const {
    movie: movieDetail,
    loading: detailLoading,
    fetchMovieDetail,
    clearDetail,
  } = useMovieDetail();

  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const { history, addToHistory, removeFromHistory, clearHistory } =
    useSearchHistory();

  const handleSearch = useCallback(
    (query: string) => {
      const filter = activeFilter === "favorites" ? "all" : activeFilter;
      searchMovies(query, 1, filter);
      addToHistory(query, filter);
      setHasSearched(true);
      if (activeFilter === "favorites") {
        setActiveFilter("movie");
      }
    },
    [activeFilter, searchMovies, addToHistory]
  );

  const handleFilterChange = useCallback(
    (filter: FilterType) => {
      setActiveFilter(filter);
      if (filter !== "favorites" && currentQuery) {
        searchMovies(currentQuery, 1, filter);
      }
    },
    [currentQuery, searchMovies]
  );

  const handleHistorySelect = useCallback(
    (query: string) => {
      handleSearch(query);
    },
    [handleSearch]
  );

  const handleMovieClick = useCallback(
    (imdbID: string) => {
      setSelectedMovieId(imdbID);
      fetchMovieDetail(imdbID);
    },
    [fetchMovieDetail]
  );

  const handleCloseDetail = useCallback(() => {
    setSelectedMovieId(null);
    clearDetail();
  }, [clearDetail]);

  const handleToggleFavoriteInModal = useCallback(() => {
    if (movieDetail) {
      const movieResult: MovieSearchResult = {
        imdbID: movieDetail.imdbID,
        Title: movieDetail.Title,
        Year: movieDetail.Year,
        Type: movieDetail.Type,
        Poster: movieDetail.Poster,
      };
      toggleFavorite(movieResult);
    }
  }, [movieDetail, toggleFavorite]);

  const handleBackToHome = useCallback(() => {
    clearSearch();
    setHasSearched(false);
    setActiveFilter("movie");
  }, [clearSearch]);

  const displayedMovies =
    activeFilter === "favorites" ? favorites : results;

  const showRecommended =
    !hasSearched && activeFilter !== "favorites" && results.length === 0;

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Theme Toggle - Fixed Position */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <div className="container py-6 md:py-10">
        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          {/* Left Column - Main Content */}
          <div>
            {/* Hero / Search Section */}
            {!hasSearched ? (
              <Hero onSearch={handleSearch} loading={loading} />
            ) : (
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-6">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleBackToHome}
                    className="rounded-xl"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                  <div className="flex-1">
                    <SearchBar
                      onSearch={handleSearch}
                      loading={loading}
                      initialValue={currentQuery}
                      compact
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Filters */}
            <div className="mb-6">
              <FilterTabs
                activeFilter={activeFilter}
                onFilterChange={handleFilterChange}
                favoritesCount={favorites.length}
              />
            </div>

            {/* Error Message */}
            {error && activeFilter !== "favorites" && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 mb-6">
                <p className="text-destructive font-medium">{error}</p>
              </div>
            )}

            {/* Results Info */}
            {hasSearched && totalResults > 0 && activeFilter !== "favorites" && (
              <div className="mb-6">
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {totalResults.toLocaleString()}
                  </span>{" "}
                  resultados para "
                  <span className="font-medium text-foreground">
                    {currentQuery}
                  </span>
                  "
                </p>
              </div>
            )}

            {/* Content */}
            {activeFilter === "favorites" ? (
              favorites.length > 0 ? (
                <MovieGrid
                  movies={favorites}
                  isFavorite={isFavorite}
                  onToggleFavorite={toggleFavorite}
                  onMovieClick={handleMovieClick}
                />
              ) : (
                <EmptyState type="favorites" />
              )
            ) : showRecommended ? (
              <RecommendedMovies
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onMovieClick={handleMovieClick}
              />
            ) : loading ? (
              <MovieGrid
                movies={[]}
                loading={true}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onMovieClick={handleMovieClick}
              />
            ) : results.length > 0 ? (
              <>
                <MovieGrid
                  movies={results}
                  isFavorite={isFavorite}
                  onToggleFavorite={toggleFavorite}
                  onMovieClick={handleMovieClick}
                />
                <Pagination
                  currentPage={currentPage}
                  totalResults={totalResults}
                  onPageChange={goToPage}
                />
              </>
            ) : hasSearched && !error ? (
              <EmptyState type="noResults" message={error || undefined} />
            ) : null}
          </div>

          {/* Right Column - Sidebar */}
          <aside className="space-y-6">
            {/* Search History */}
            <SearchHistory
              history={history}
              onSelectSearch={handleHistorySelect}
              onRemoveItem={removeFromHistory}
              onClearAll={clearHistory}
            />

            {/* Quick Info */}
            {!hasSearched && (
              <div className="bg-card rounded-2xl p-6 card-shadow">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Search className="h-5 w-5 text-primary" />
                  Consejos de búsqueda
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Busca por título de película o serie</li>
                  <li>• Usa filtros para refinar resultados</li>
                  <li>• Guarda tus favoritas con el ❤️</li>
                  <li>• Haz clic en una película para ver detalles</li>
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>

      {/* Movie Detail Modal */}
      <MovieDetailModal
        movie={movieDetail}
        isOpen={selectedMovieId !== null}
        onClose={handleCloseDetail}
        isFavorite={selectedMovieId ? isFavorite(selectedMovieId) : false}
        onToggleFavorite={handleToggleFavoriteInModal}
        loading={detailLoading}
      />
    </div>
  );
};

export default Index;
