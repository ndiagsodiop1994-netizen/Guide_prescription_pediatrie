import { AlertTriangle, Ban, Clock, Info, Pill, Sparkles } from "lucide-react";
import type { Medication } from "../data/categories";
import { calculateDose, formatMg, formatMl } from "../utils/dose";

type Props = {
  med: Medication;
  weight: number | null;
  accent: string; // hex color
};

export default function MedicationCard({ med, weight, accent }: Props) {
  const calc = calculateDose(med, weight);

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm">
      <div
        className="px-4 py-3 flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700"
        style={{ background: `${accent}10` }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Pill className="w-5 h-5 shrink-0" style={{ color: accent }} />
          <div className="min-w-0">
            <div className="font-bold text-slate-900 dark:text-white leading-tight">{med.dci}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {med.brandNames.join(" · ")}
            </div>
          </div>
        </div>
        {med.firstLine && (
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            1ʳᵉ intention
          </span>
        )}
      </div>

      <div className="p-4 space-y-3">
        {/* Posologie */}
        {(med.posologyPerKg || med.posologyDailyPerKg) && (
          <div className="text-sm text-slate-700 dark:text-slate-300">
            <span className="font-semibold">Posologie : </span>
            {med.posologyPerKg && `${med.posologyPerKg} ${med.posologyUnit ?? "mg/kg/prise"}`}
            {med.posologyDailyPerKg && `${med.posologyDailyPerKg} ${med.posologyUnit ?? "mg/kg/jour"}`}
            {med.frequency && <> · {med.frequency}</>}
          </div>
        )}

        {/* Doses fixes (non basées sur poids) */}
        {med.fixedDoses && med.fixedDoses.length > 0 && (
          <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-3 space-y-1.5">
            {med.fixedDoses.map((d, i) => (
              <div key={i} className="text-sm">
                <span className="font-semibold text-slate-700 dark:text-slate-200">{d.label}</span>
                <span className="text-slate-600 dark:text-slate-300"> : {d.dose}</span>
              </div>
            ))}
          </div>
        )}

        {/* Calcul automatique */}
        {calc.hasCalculation && (
          <div
            className={`rounded-xl p-3 sm:p-4 border-2 ${
              calc.exceededMax
                ? "bg-red-50 dark:bg-red-950/40 border-red-400 dark:border-red-700"
                : "bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800"
            }`}
          >
            <div className="text-[11px] uppercase tracking-wide font-bold text-slate-500 dark:text-slate-400 mb-2">
              💊 Calcul pour {weight} kg
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Dose / prise</div>
                <div className="font-bold text-lg text-slate-900 dark:text-white">
                  {formatMg(calc.dosePerTakeMg)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Dose / jour ({calc.timesPerDay}×)</div>
                <div className="font-bold text-lg text-slate-900 dark:text-white">
                  {formatMg(calc.totalDailyMg)}
                </div>
              </div>
            </div>

            {/* Volumes par forme */}
            {calc.perFormVolumes.some((v) => v.mlPerTake !== undefined) && (
              <div className="mt-3 pt-3 border-t border-sky-200 dark:border-sky-900 space-y-1.5">
                <div className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                  📏 En pratique
                </div>
                {calc.perFormVolumes
                  .filter((v) => v.mlPerTake !== undefined)
                  .map((v, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between text-sm bg-white dark:bg-slate-800 rounded-md px-2.5 py-1.5"
                    >
                      <span className="text-slate-700 dark:text-slate-200">
                        {v.form.type} {v.form.concentration && `· ${v.form.concentration}`}
                        {v.form.note && <span className="text-slate-400"> ({v.form.note})</span>}
                      </span>
                      <span className="font-bold text-sky-700 dark:text-sky-300">
                        {formatMl(v.mlPerTake)} × {calc.timesPerDay}/j
                      </span>
                    </div>
                  ))}
              </div>
            )}

            {/* Dose max */}
            {calc.maxDailyMg !== undefined && (
              <div
                className={`mt-3 text-xs flex items-start gap-1.5 ${
                  calc.exceededMax
                    ? "text-red-700 dark:text-red-300 font-bold"
                    : "text-emerald-700 dark:text-emerald-300"
                }`}
              >
                {calc.exceededMax ? (
                  <AlertTriangle className="w-4 h-4 shrink-0 animate-pulse" />
                ) : (
                  <Info className="w-4 h-4 shrink-0" />
                )}
                <span>
                  Dose max : {formatMg(calc.maxDailyMg)}/j —{" "}
                  {calc.exceededMax ? "DÉPASSÉE ⚠️" : "OK ✅"}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Si pas de poids saisi mais formule par poids existe */}
        {!calc.hasCalculation && (med.posologyPerKg || med.posologyDailyPerKg) && (
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-2.5 text-xs text-amber-800 dark:text-amber-200 flex items-center gap-2">
            <Info className="w-4 h-4 shrink-0" />
            Saisissez le poids du patient pour le calcul automatique
          </div>
        )}

        {/* Formes disponibles (si pas de calcul automatique) */}
        {!calc.hasCalculation && med.forms && med.forms.length > 0 && (
          <div className="text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold">Formes : </span>
            {med.forms.map((f, i) => (
              <span key={i}>
                {i > 0 && " · "}
                {f.type}
                {f.concentration && ` ${f.concentration}`}
                {f.dosages && ` (${f.dosages.join(", ")})`}
              </span>
            ))}
          </div>
        )}

        {/* Durée + timing */}
        <div className="grid grid-cols-1 gap-1.5 text-sm">
          {med.duration && (
            <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
              <Clock className="w-4 h-4 mt-0.5 shrink-0 text-slate-400" />
              <span>
                <span className="font-semibold">Durée : </span>
                {med.duration}
              </span>
            </div>
          )}
          {med.timing && (
            <div className="text-xs text-slate-500 dark:text-slate-400 pl-6">⏱ {med.timing}</div>
          )}
          {med.minAge && (
            <div className="text-xs text-slate-500 dark:text-slate-400 pl-6">👶 {med.minAge}</div>
          )}
        </div>

        {/* Notes */}
        {med.notes && (
          <div className="text-xs text-slate-600 dark:text-slate-300 italic bg-slate-50 dark:bg-slate-900/40 rounded-md p-2">
            {med.notes}
          </div>
        )}

        {/* CI */}
        {med.contraindications && med.contraindications.length > 0 && (
          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-lg p-2.5">
            <div className="text-[11px] font-bold uppercase text-red-700 dark:text-red-300 flex items-center gap-1 mb-1">
              <Ban className="w-3.5 h-3.5" />
              Contre-indications
            </div>
            <ul className="text-xs text-red-800 dark:text-red-200 space-y-0.5 list-disc list-inside">
              {med.contraindications.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Warnings */}
        {med.warnings && med.warnings.length > 0 && (
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg p-2.5">
            <div className="text-[11px] font-bold uppercase text-amber-700 dark:text-amber-300 flex items-center gap-1 mb-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              Précautions
            </div>
            <ul className="text-xs text-amber-800 dark:text-amber-200 space-y-0.5 list-disc list-inside">
              {med.warnings.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
