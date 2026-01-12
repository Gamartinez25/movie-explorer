import { Search, Heart, Film } from "lucide-react";

interface EmptyStateProps {
  type: "search" | "favorites" | "noResults";
  message?: string;
}

export function EmptyState({ type, message }: EmptyStateProps) {
  const configs = {
    search: {
      icon: Search,
      title: "Busca tus películas favoritas",
      description:
        "Utiliza la barra de búsqueda para encontrar películas y series de tu interés.",
    },
    favorites: {
      icon: Heart,
      title: "Sin favoritos aún",
      description:
        "Guarda tus películas y series favoritas haciendo clic en el ícono de corazón.",
    },
    noResults: {
      icon: Film,
      title: "Sin resultados",
      description:
        message || "No encontramos resultados para tu búsqueda. Intenta con otros términos.",
    },
  };

  const config = configs[type];
  const Icon = config.icon;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="p-6 bg-secondary rounded-full mb-6">
        <Icon className="h-12 w-12 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">
        {config.title}
      </h3>
      <p className="text-muted-foreground max-w-md">{config.description}</p>
    </div>
  );
}
