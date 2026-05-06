import { Baby, Weight } from "lucide-react";

type Props = {
  weight: number | null;
  setWeight: (n: number | null) => void;
  ageYears: number | null;
  setAgeY: (n: number | null) => void;
  ageMonths: number | null;
  setAgeM: (n: number | null) => void;
  compact?: boolean;
};

export default function PatientBar({
  weight,
  setWeight,
  ageYears,
  setAgeY,
  ageMonths,
  setAgeM,
  compact,
}: Props) {
  return (
    <div
      className={`bg-gradient-to-r from-sky-50 to-blue-50 dark:from-slate-800 dark:to-slate-800/80 border border-sky-200 dark:border-slate-700 rounded-2xl ${
        compact ? "p-3" : "p-4"
      } shadow-sm`}
    >
      {!compact && (
        <div className="flex items-center gap-2 mb-3">
          <Baby className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <h2 className="font-semibold text-slate-900 dark:text-white">Patient</h2>
        </div>
      )}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
            <Weight className="w-3 h-3 inline mr-1" />
            Poids (kg)
          </label>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.1"
            value={weight ?? ""}
            onChange={(e) => setWeight(e.target.value ? parseFloat(e.target.value) : null)}
            placeholder="—"
            className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-semibold text-base focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
            Âge (années)
          </label>
          <input
            type="number"
            inputMode="numeric"
            min="0"
            max="18"
            value={ageYears ?? ""}
            onChange={(e) => setAgeY(e.target.value ? parseInt(e.target.value) : null)}
            placeholder="—"
            className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-semibold text-base focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
            Âge (mois)
          </label>
          <input
            type="number"
            inputMode="numeric"
            min="0"
            max="11"
            value={ageMonths ?? ""}
            onChange={(e) => setAgeM(e.target.value ? parseInt(e.target.value) : null)}
            placeholder="—"
            className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-semibold text-base focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
      </div>
    </div>
  );
}
