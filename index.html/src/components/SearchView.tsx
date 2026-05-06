import { ChevronRight, Search } from "lucide-react";
import { searchAll } from "../data/categories";

type Props = {
  query: string;
  onPathology: (catId: string, pathId: string) => void;
};

export default function SearchView({ query, onPathology }: Props) {
  const results = searchAll(query);

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Search className="w-5 h-5 text-slate-500" />
        <h2 className="font-semibold text-slate-900 dark:text-white text-lg">
          Résultats pour « {query} »
        </h2>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-10 text-slate-500 dark:text-slate-400">
          <div className="text-5xl mb-2">🔍</div>
          <p className="font-medium">Aucun résultat</p>
          <p className="text-sm mt-1">Essayez un autre terme (DCI, nom commercial, pathologie)</p>
        </div>
      ) : (
        <ul className="space-y-2">
          {results.map((r, i) => (
            <li key={i}>
              <button
                onClick={() => onPathology(r.categoryId, r.pathologyId)}
                className="w-full text-left bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-400 rounded-xl p-3 sm:p-4 flex items-center gap-3 transition shadow-sm"
              >
                <span className="text-2xl shrink-0">{r.category.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-slate-900 dark:text-white truncate">
                    {r.pathology.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    <span className="font-medium" style={{ color: r.category.color }}>
                      {r.category.name}
                    </span>
                    {r.matchType === "medication" && (
                      <span> · 💊 {r.matchText}</span>
                    )}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
