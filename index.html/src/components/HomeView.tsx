import { Clock, Star } from "lucide-react";
import { CATEGORIES } from "../data/categories";
import type { FavItem, HistoryItem } from "../hooks/useAppState";

type Props = {
  onCategory: (id: string) => void;
  onPathology: (catId: string, pathId: string) => void;
  favorites: FavItem[];
  history: HistoryItem[];
};

export default function HomeView({ onCategory, onPathology, favorites, history }: Props) {
  return (
    <div className="space-y-6">
      {favorites.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            <h2 className="font-semibold text-slate-900 dark:text-white text-lg">Mes favoris</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {favorites.slice(0, 6).map((f) => {
              const cat = CATEGORIES.find((c) => c.id === f.catId);
              return (
                <button
                  key={`${f.catId}-${f.pathId}`}
                  onClick={() => onPathology(f.catId, f.pathId)}
                  className="text-left bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-400 dark:hover:border-sky-500 rounded-xl p-3 flex items-center gap-3 transition shadow-sm hover:shadow"
                >
                  <span className="text-2xl">{cat?.icon}</span>
                  <div className="min-w-0">
                    <div className="font-medium text-slate-900 dark:text-white truncate">{f.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{cat?.name}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {history.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-slate-500" />
            <h2 className="font-semibold text-slate-900 dark:text-white text-lg">Récemment consultées</h2>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-3 px-3">
            {history.slice(0, 8).map((h) => {
              const cat = CATEGORIES.find((c) => c.id === h.catId);
              return (
                <button
                  key={`${h.catId}-${h.pathId}-${h.visitedAt}`}
                  onClick={() => onPathology(h.catId, h.pathId)}
                  className="shrink-0 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-400 rounded-xl px-3 py-2 flex items-center gap-2 transition shadow-sm"
                >
                  <span className="text-lg">{cat?.icon}</span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap">
                    {h.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <section>
        <h2 className="font-semibold text-slate-900 dark:text-white text-lg mb-3">Catégories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategory(cat.id)}
              className="group relative overflow-hidden rounded-2xl p-4 text-left bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:scale-[1.02] hover:shadow-lg transition shadow-sm min-h-[120px] flex flex-col justify-between"
            >
              <div
                className="absolute top-0 left-0 w-full h-1.5"
                style={{ backgroundColor: cat.color }}
              />
              <div>
                <div className="text-3xl mb-2">{cat.icon}</div>
                <div className="font-semibold text-slate-900 dark:text-white text-sm leading-tight">
                  {cat.name}
                </div>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">
                {cat.description}
              </div>
              <div
                className="absolute bottom-2 right-3 text-[10px] font-bold uppercase tracking-wide"
                style={{ color: cat.color }}
              >
                {cat.pathologies.length} fiche{cat.pathologies.length > 1 ? "s" : ""}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
