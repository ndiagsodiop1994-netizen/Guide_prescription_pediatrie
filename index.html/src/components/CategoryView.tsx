import { ArrowLeft, ChevronRight } from "lucide-react";
import type { Category } from "../data/categories";

type Props = {
  category: Category;
  onBack: () => void;
  onPathology: (id: string) => void;
};

export default function CategoryView({ category, onBack, onPathology }: Props) {
  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white mb-3 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Catégories
      </button>

      <div
        className="rounded-2xl p-5 mb-4 text-white shadow-md"
        style={{ background: `linear-gradient(135deg, ${category.color}, ${category.color}cc)` }}
      >
        <div className="flex items-center gap-3">
          <span className="text-4xl">{category.icon}</span>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold leading-tight">{category.name}</h1>
            <p className="text-sm text-white/85 mt-0.5">{category.description}</p>
          </div>
        </div>
      </div>

      <ul className="space-y-2">
        {category.pathologies.map((p) => (
          <li key={p.id}>
            <button
              onClick={() => onPathology(p.id)}
              className="w-full text-left bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-400 dark:hover:border-sky-500 rounded-xl p-4 flex items-center justify-between gap-3 transition shadow-sm hover:shadow"
            >
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-slate-900 dark:text-white">{p.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                  {p.summary}
                </div>
                {p.ageRange && (
                  <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    {p.ageRange}
                  </span>
                )}
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
