import { useEffect, useState } from "react";
import { getLS, setLS } from "../utils/storage";

const KEY_WEIGHT = "pediaordo.weight";
const KEY_AGE_Y = "pediaordo.ageYears";
const KEY_AGE_M = "pediaordo.ageMonths";
const KEY_FAVS = "pediaordo.favorites";
const KEY_HISTORY = "pediaordo.history";
const KEY_THEME = "pediaordo.theme";
const KEY_DISCLAIMER = "pediaordo.disclaimerAccepted";

export type FavItem = { catId: string; pathId: string; name: string; addedAt: number };
export type HistoryItem = { catId: string; pathId: string; name: string; visitedAt: number };

export function useAppState() {
  const [weight, setWeightState] = useState<number | null>(() => getLS<number | null>(KEY_WEIGHT, null));
  const [ageYears, setAgeY] = useState<number | null>(() => getLS<number | null>(KEY_AGE_Y, null));
  const [ageMonths, setAgeM] = useState<number | null>(() => getLS<number | null>(KEY_AGE_M, null));
  const [favorites, setFavorites] = useState<FavItem[]>(() => getLS<FavItem[]>(KEY_FAVS, []));
  const [history, setHistory] = useState<HistoryItem[]>(() => getLS<HistoryItem[]>(KEY_HISTORY, []));
  const [theme, setTheme] = useState<"light" | "dark">(() => getLS<"light" | "dark">(KEY_THEME, "light"));
  const [disclaimerAccepted, setDisclaimerAccepted] = useState<boolean>(
    () => getLS<boolean>(KEY_DISCLAIMER, false)
  );

  useEffect(() => setLS(KEY_WEIGHT, weight), [weight]);
  useEffect(() => setLS(KEY_AGE_Y, ageYears), [ageYears]);
  useEffect(() => setLS(KEY_AGE_M, ageMonths), [ageMonths]);
  useEffect(() => setLS(KEY_FAVS, favorites), [favorites]);
  useEffect(() => setLS(KEY_HISTORY, history), [history]);
  useEffect(() => {
    setLS(KEY_THEME, theme);
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [theme]);
  useEffect(() => setLS(KEY_DISCLAIMER, disclaimerAccepted), [disclaimerAccepted]);

  const setWeight = (n: number | null) => setWeightState(n);

  const isFavorite = (catId: string, pathId: string) =>
    favorites.some((f) => f.catId === catId && f.pathId === pathId);

  const toggleFavorite = (item: Omit<FavItem, "addedAt">) => {
    if (isFavorite(item.catId, item.pathId)) {
      setFavorites((f) => f.filter((x) => !(x.catId === item.catId && x.pathId === item.pathId)));
    } else {
      setFavorites((f) => [{ ...item, addedAt: Date.now() }, ...f]);
    }
  };

  const pushHistory = (item: Omit<HistoryItem, "visitedAt">) => {
    setHistory((h) => {
      const filtered = h.filter((x) => !(x.catId === item.catId && x.pathId === item.pathId));
      return [{ ...item, visitedAt: Date.now() }, ...filtered].slice(0, 12);
    });
  };

  return {
    weight,
    setWeight,
    ageYears,
    setAgeY,
    ageMonths,
    setAgeM,
    favorites,
    isFavorite,
    toggleFavorite,
    history,
    pushHistory,
    theme,
    setTheme,
    disclaimerAccepted,
    setDisclaimerAccepted,
  };
}
