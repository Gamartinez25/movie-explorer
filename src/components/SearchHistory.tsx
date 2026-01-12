import { Clock, X, Trash2 } from "lucide-react";
import { SearchHistoryItem } from "@/types/movie";
import { Button } from "@/components/ui/button";

interface SearchHistoryProps {
  history: SearchHistoryItem[];
  onSelectSearch: (query: string) => void;
  onRemoveItem: (timestamp: number) => void;
  onClearAll: () => void;
}

export function SearchHistory({
  history,
  onSelectSearch,
  onRemoveItem,
  onClearAll,
}: SearchHistoryProps) {
  if (history.length === 0) return null;

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Ahora";
    if (minutes < 60) return `Hace ${minutes} min`;
    if (hours < 24) return `Hace ${hours}h`;
    return `Hace ${days}d`;
  };

  return (
    <div className="bg-card rounded-2xl p-6 card-shadow">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          Búsquedas Recientes
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-muted-foreground hover:text-destructive text-xs"
        >
          <Trash2 className="h-3.5 w-3.5 mr-1" />
          Limpiar
        </Button>
      </div>

      <div className="space-y-2">
        {history.slice(0, 5).map((item) => (
          <div
            key={item.timestamp}
            className="group flex items-center justify-between p-3 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer"
            onClick={() => onSelectSearch(item.query)}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 bg-secondary rounded-lg">
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-foreground truncate">
                  {item.query}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatTime(item.timestamp)}
                </p>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemoveItem(item.timestamp);
              }}
              className="p-1.5 opacity-0 group-hover:opacity-100 hover:bg-destructive/10 rounded-lg transition-all"
              aria-label="Eliminar del historial"
            >
              <X className="h-4 w-4 text-muted-foreground hover:text-destructive" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
