import { Moon, Search, Stethoscope, Sun, Settings as SettingsIcon } from "lucide-react";

type Props = {
  search: string;
  setSearch: (s: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  onHome: () => void;
  onSettings: () => void;
};

export default function Header({ search, setSearch, theme, toggleTheme, onHome, onSettings }: Props) {
  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onHome}
            className="flex items-center gap-2 shrink-0 group"
            aria-label="Accueil"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition">
              <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-slate-900 dark:text-white leading-tight">PÉDIA-ORDO</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">Guide d'ordonnances</div>
            </div>
          </button>

          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un médicament, une pathologie..."
              className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-sky-500 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 text-slate-900 dark:text-white placeholder:text-slate-400 transition"
            />
          </div>

          <button
            onClick={toggleTheme}
            aria-label="Changer de thème"
            className="shrink-0 w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 transition"
          >
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button
            onClick={onSettings}
            aria-label="Paramètres"
            className="shrink-0 w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 transition hidden sm:flex"
          >
            <SettingsIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
