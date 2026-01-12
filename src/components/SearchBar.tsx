import { useState, FormEvent, KeyboardEvent } from "react";
import { Search, X, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  onSearch: (query: string) => void;
  loading?: boolean;
  initialValue?: string;
  compact?: boolean;
}

export function SearchBar({
  onSearch,
  loading = false,
  initialValue = "",
  compact = false,
}: SearchBarProps) {
  const [query, setQuery] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  const handleClear = () => {
    setQuery("");
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={`relative flex items-center gap-3 ${
          compact ? "" : "max-w-2xl mx-auto"
        }`}
      >
        <div 
          className={`relative flex-1 transition-all duration-300 ${
            isFocused ? "scale-[1.01]" : ""
          }`}
        >
          <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-xl transition-opacity duration-300 ${isFocused ? "opacity-100" : "opacity-0"}`} />
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-primary/10">
              <Search className={`h-5 w-5 transition-colors duration-200 ${isFocused ? "text-primary" : "text-muted-foreground"}`} />
            </div>
            <Input
              type="text"
              placeholder="Buscar películas o series..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              maxLength={50}
              className={`pl-16 pr-12 ${
                compact
                  ? "h-12 text-sm"
                  : "h-16 text-base"
              } bg-card/95 backdrop-blur-sm border-2 border-border/50 rounded-2xl focus:border-primary/50 focus:ring-4 focus:ring-primary/10 shadow-lg transition-all duration-300 placeholder:text-muted-foreground/60`}
              disabled={loading}
            />
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
        {!compact && (
          <Button
            type="submit"
            disabled={loading || !query.trim()}
            className="h-16 px-8 rounded-2xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
          >
            <Sparkles className="h-5 w-5 mr-2" />
            {loading ? "Buscando..." : "Buscar"}
          </Button>
        )}
      </div>
      {!compact && (
        <p className="text-center text-sm text-white/70 mt-4 font-medium">
          {query.length}/50 caracteres
        </p>
      )}
    </form>
  );
}
