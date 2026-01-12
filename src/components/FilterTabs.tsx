import { FilterType } from "@/types/movie";
import { Film, Tv, Heart } from "lucide-react";

interface FilterTabsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  favoritesCount?: number;
}

export function FilterTabs({
  activeFilter,
  onFilterChange,
  favoritesCount = 0,
}: FilterTabsProps) {
  const filters: { id: FilterType; label: string; icon: typeof Film }[] = [
    { id: "movie", label: "Películas", icon: Film },
    { id: "series", label: "Series", icon: Tv },
    { id: "favorites", label: "Favoritos", icon: Heart },
  ];

  return (
    <div className="inline-flex p-1.5 bg-card/80 backdrop-blur-sm rounded-2xl shadow-lg border border-border/50">
      {filters.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onFilterChange(id)}
          className={`relative flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
            activeFilter === id
              ? "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25 scale-[1.02]"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          }`}
        >
          <Icon className={`h-4 w-4 transition-transform duration-200 ${activeFilter === id ? "scale-110" : ""}`} />
          <span>{label}</span>
          {id === "favorites" && favoritesCount > 0 && (
            <span
              className={`ml-1 min-w-[22px] h-[22px] flex items-center justify-center rounded-full text-xs font-bold transition-all duration-200 ${
                activeFilter === id
                  ? "bg-white/25 text-white"
                  : "bg-primary/15 text-primary"
              }`}
            >
              {favoritesCount}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
