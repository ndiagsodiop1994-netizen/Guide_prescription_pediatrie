import { useEffect, useMemo, useState } from "react";
import CategoryView from "./components/CategoryView";
import Disclaimer from "./components/Disclaimer";
import Header from "./components/Header";
import HomeView from "./components/HomeView";
import PathologyView from "./components/PathologyView";
import PatientBar from "./components/PatientBar";
import SearchView from "./components/SearchView";
import SettingsView from "./components/SettingsView";
import { CATEGORIES, findPathology } from "./data/categories";
import { useAppState } from "./hooks/useAppState";

type Route =
  | { name: "home" }
  | { name: "category"; catId: string }
  | { name: "pathology"; catId: string; pathId: string }
  | { name: "settings" };

export default function App() {
  const state = useAppState();
  const [route, setRoute] = useState<Route>({ name: "home" });
  const [search, setSearch] = useState("");

  // Apply theme on mount
  useEffect(() => {
    if (state.theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, []); // eslint-disable-line

  const goHome = () => {
    setSearch("");
    setRoute({ name: "home" });
  };
  const goCategory = (catId: string) => {
    setSearch("");
    setRoute({ name: "category", catId });
  };
  const goPathology = (catId: string, pathId: string) => {
    const found = findPathology(catId, pathId);
    if (found) {
      state.pushHistory({ catId, pathId, name: found.pathology.name });
    }
    setSearch("");
    setRoute({ name: "pathology", catId, pathId });
  };
  const goSettings = () => setRoute({ name: "settings" });

  const currentCategory = useMemo(() => {
    if (route.name === "category" || route.name === "pathology") {
      return CATEGORIES.find((c) => c.id === route.catId) ?? null;
    }
    return null;
  }, [route]);

  const currentPathology = useMemo(() => {
    if (route.name === "pathology") {
      return currentCategory?.pathologies.find((p) => p.id === route.pathId) ?? null;
    }
    return null;
  }, [route, currentCategory]);

  const showSearch = search.trim().length > 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {!state.disclaimerAccepted && (
        <Disclaimer onAccept={() => state.setDisclaimerAccepted(true)} />
      )}

      <Header
        search={search}
        setSearch={setSearch}
        theme={state.theme}
        toggleTheme={() => state.setTheme(state.theme === "dark" ? "light" : "dark")}
        onHome={goHome}
        onSettings={goSettings}
      />

      <main className="max-w-5xl mx-auto px-3 sm:px-4 py-4 pb-24">
        {/* PatientBar visible sur Home */}
        {route.name === "home" && !showSearch && (
          <div className="mb-5">
            <PatientBar
              weight={state.weight}
              setWeight={state.setWeight}
              ageYears={state.ageYears}
              setAgeY={state.setAgeY}
              ageMonths={state.ageMonths}
              setAgeM={state.setAgeM}
            />
          </div>
        )}

        {showSearch ? (
          <SearchView query={search} onPathology={goPathology} />
        ) : route.name === "home" ? (
          <HomeView
            onCategory={goCategory}
            onPathology={goPathology}
            favorites={state.favorites}
            history={state.history}
          />
        ) : route.name === "category" && currentCategory ? (
          <CategoryView
            category={currentCategory}
            onBack={goHome}
            onPathology={(pathId) => goPathology(currentCategory.id, pathId)}
          />
        ) : route.name === "pathology" && currentCategory && currentPathology ? (
          <PathologyView
            category={currentCategory}
            pathology={currentPathology}
            onBack={() => goCategory(currentCategory.id)}
            weight={state.weight}
            setWeight={state.setWeight}
            ageYears={state.ageYears}
            setAgeY={state.setAgeY}
            ageMonths={state.ageMonths}
            setAgeM={state.setAgeM}
            isFavorite={state.isFavorite(currentCategory.id, currentPathology.id)}
            toggleFavorite={() =>
              state.toggleFavorite({
                catId: currentCategory.id,
                pathId: currentPathology.id,
                name: currentPathology.name,
              })
            }
          />
        ) : route.name === "settings" ? (
          <SettingsView
            onBack={goHome}
            theme={state.theme}
            setTheme={state.setTheme}
            favorites={state.favorites}
            removeFavorite={(catId, pathId) =>
              state.toggleFavorite({ catId, pathId, name: "" })
            }
            onPathology={goPathology}
          />
        ) : (
          <div className="text-center text-slate-500 py-10">Page introuvable</div>
        )}
      </main>

      {/* Footer permanent */}
      <footer className="fixed bottom-0 inset-x-0 z-20 bg-amber-50 dark:bg-amber-950/40 border-t border-amber-200 dark:border-amber-900 px-3 py-2 text-[11px] text-amber-900 dark:text-amber-200 text-center print:hidden">
        ⚖ <strong>Outil d'aide</strong> — Vérifier le Vidal/RCP — Ne se substitue pas au jugement
        clinique
      </footer>
    </div>
  );
}
