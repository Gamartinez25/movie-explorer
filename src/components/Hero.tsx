import { Film } from "lucide-react";
import { SearchBar } from "./SearchBar";

interface HeroProps {
  onSearch: (query: string) => void;
  loading?: boolean;
}

export function Hero({ onSearch, loading }: HeroProps) {
  return (
    <section className="relative overflow-hidden hero-gradient rounded-3xl p-8 md:p-12 mb-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <Film className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Explorador de Peliculas
          </h1>
        </div>

        <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl">
          Descubre miles de películas y series. Busca, explora y guarda tus
          favoritas en un solo lugar.
        </p>

        <SearchBar onSearch={onSearch} loading={loading} />
      </div>
    </section>
  );
}
