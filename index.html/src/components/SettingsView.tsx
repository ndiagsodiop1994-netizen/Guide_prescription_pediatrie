import { ArrowLeft, Heart, Info, Moon, Sun, Trash2 } from "lucide-react";
import type { FavItem } from "../hooks/useAppState";
import { CATEGORIES } from "../data/categories";

type Props = {
  onBack: () => void;
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
  favorites: FavItem[];
  removeFavorite: (catId: string, pathId: string) => void;
  onPathology: (catId: string, pathId: string) => void;
};

export default function SettingsView({
  onBack,
  theme,
  setTheme,
  favorites,
  removeFavorite,
  onPathology,
}: Props) {
  return (
    <div className="space-y-5">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour
      </button>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Paramètres</h1>

      <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-3">Apparence</h2>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setTheme("light")}
            className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl border-2 transition ${
              theme === "light"
                ? "bg-sky-50 border-sky-500 text-sky-700"
                : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            <Sun className="w-5 h-5" />
            <span className="font-semibold">Clair</span>
          </button>
          <button
            onClick={() => setTheme("dark")}
            className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl border-2 transition ${
              theme === "dark"
                ? "bg-sky-50 dark:bg-sky-950/30 border-sky-500 text-sky-700 dark:text-sky-300"
                : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            <Moon className="w-5 h-5" />
            <span className="font-semibold">Sombre</span>
          </button>
        </div>
      </section>

      <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <Heart className="w-4 h-4 text-pink-500" />
          Favoris ({favorites.length})
        </h2>
        {favorites.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 italic">
            Aucun favori. Ajoutez des ordonnances depuis leur fiche.
          </p>
        ) : (
          <ul className="divide-y divide-slate-200 dark:divide-slate-700">
            {favorites.map((f) => {
              const cat = CATEGORIES.find((c) => c.id === f.catId);
              return (
                <li key={`${f.catId}-${f.pathId}`} className="flex items-center gap-2 py-2">
                  <button
                    onClick={() => onPathology(f.catId, f.pathId)}
                    className="flex-1 flex items-center gap-2 text-left min-w-0"
                  >
                    <span className="text-xl">{cat?.icon}</span>
                    <div className="min-w-0">
                      <div className="font-medium text-slate-900 dark:text-white truncate text-sm">{f.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{cat?.name}</div>
                    </div>
                  </button>
                  <button
                    onClick={() => removeFavorite(f.catId, f.pathId)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <Info className="w-4 h-4 text-sky-500" />
          À propos & Mentions légales
        </h2>
        <div className="text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
          <p>
            <strong>PÉDIA-ORDO</strong> v1.0 — Guide d'aide à la prescription pédiatrique pour
            professionnels de santé.
          </p>
          <p>
            Les recommandations s'appuient sur les référentiels français (HAS, SFP, GPIP, ANSM)
            disponibles à la conception.
          </p>
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg p-3 text-xs text-amber-900 dark:text-amber-200">
            <strong>Avertissement.</strong> Cette application est un outil d'AIDE À LA
            PRESCRIPTION destiné aux professionnels de santé. Les posologies indiquées sont
            données à titre INDICATIF et doivent être vérifiées. Chaque prescription doit être
            adaptée au patient. L'auteur décline toute responsabilité en cas d'erreur. En cas de
            doute, référez-vous au Vidal, aux RCP et aux recommandations officielles (HAS, SFP,
            GPIP).
          </div>
          <p className="text-xs italic">
            Données stockées localement sur votre appareil (LocalStorage). Aucune donnée n'est
            transmise à un serveur.
          </p>
        </div>
      </section>
    </div>
  );
}
