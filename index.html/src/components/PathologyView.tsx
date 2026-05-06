import { ArrowLeft, BookOpen, Check, Copy, Heart, Printer, Siren } from "lucide-react";
import { useEffect, useState } from "react";
import type { Category, Medication, Pathology } from "../data/categories";
import { calculateDose, formatMg, formatMl } from "../utils/dose";
import MedicationCard from "./MedicationCard";
import PatientBar from "./PatientBar";

type Props = {
  category: Category;
  pathology: Pathology;
  onBack: () => void;
  weight: number | null;
  setWeight: (n: number | null) => void;
  ageYears: number | null;
  setAgeY: (n: number | null) => void;
  ageMonths: number | null;
  setAgeM: (n: number | null) => void;
  isFavorite: boolean;
  toggleFavorite: () => void;
};

function buildOrdoText(
  pathology: Pathology,
  weight: number | null,
  ageYears: number | null,
  ageMonths: number | null
): string {
  const lines: string[] = [];
  lines.push(`PÉDIA-ORDO — ${pathology.name}`);
  if (weight) lines.push(`Patient : ${weight} kg${ageYears !== null ? ` · ${ageYears} an(s)${ageMonths ? " " + ageMonths + " mois" : ""}` : ""}`);
  lines.push("");
  lines.push("ORDONNANCE :");
  lines.push("");

  const allMeds: Medication[] = [...pathology.medications];

  for (const med of allMeds) {
    lines.push(`• ${med.dci} (${med.brandNames[0]})`);
    const calc = calculateDose(med, weight);
    if (calc.hasCalculation) {
      const firstForm = calc.perFormVolumes.find((v) => v.mlPerTake !== undefined);
      if (firstForm) {
        lines.push(
          `  ${formatMg(calc.dosePerTakeMg)} (${formatMl(firstForm.mlPerTake)}) × ${calc.timesPerDay}/j`
        );
      } else {
        lines.push(`  ${formatMg(calc.dosePerTakeMg)} × ${calc.timesPerDay}/j`);
      }
    } else if (med.fixedDoses) {
      med.fixedDoses.forEach((d) => lines.push(`  ${d.label} : ${d.dose}`));
    }
    if (med.duration) lines.push(`  Durée : ${med.duration}`);
    if (med.timing) lines.push(`  ${med.timing}`);
    lines.push("");
  }

  if (pathology.nonMedical && pathology.nonMedical.length) {
    lines.push("MESURES ASSOCIÉES :");
    pathology.nonMedical.forEach((m) => lines.push(`- ${m}`));
    lines.push("");
  }
  if (pathology.redFlags && pathology.redFlags.length) {
    lines.push("RECONSULTER EN URGENCE SI :");
    pathology.redFlags.forEach((m) => lines.push(`- ${m}`));
  }
  return lines.join("\n");
}

export default function PathologyView({
  category,
  pathology,
  onBack,
  weight,
  setWeight,
  ageYears,
  setAgeY,
  ageMonths,
  setAgeM,
  isFavorite,
  toggleFavorite,
}: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathology.id]);

  const handleCopy = async () => {
    const text = buildOrdoText(pathology, weight, ageYears, ageMonths);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const handlePrint = () => window.print();

  return (
    <div className="space-y-4">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium print:hidden"
      >
        <ArrowLeft className="w-4 h-4" />
        {category.name}
      </button>

      {/* Header pathologie */}
      <div
        className="rounded-2xl p-4 sm:p-5 text-white shadow-md"
        style={{ background: `linear-gradient(135deg, ${category.color}, ${category.color}dd)` }}
      >
        <div className="flex items-start gap-3">
          <span className="text-3xl shrink-0">{category.icon}</span>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold uppercase tracking-wide text-white/80 mb-1">
              {category.name}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold leading-tight">{pathology.name}</h1>
            {pathology.ageRange && (
              <span className="inline-block mt-2 text-xs font-semibold px-2 py-1 rounded-full bg-white/25 backdrop-blur-sm">
                👶 {pathology.ageRange}
              </span>
            )}
          </div>
        </div>
        <p className="text-sm text-white/90 mt-3 leading-relaxed">{pathology.summary}</p>
      </div>

      {/* Patient bar */}
      <div className="print:hidden">
        <PatientBar
          weight={weight}
          setWeight={setWeight}
          ageYears={ageYears}
          setAgeY={setAgeY}
          ageMonths={ageMonths}
          setAgeM={setAgeM}
          compact
        />
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 print:hidden">
        <button
          onClick={handleCopy}
          className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold text-sm hover:opacity-90 transition shadow-sm"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? "Copié !" : "Copier l'ordonnance"}
        </button>
        <button
          onClick={toggleFavorite}
          className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl font-semibold text-sm border transition ${
            isFavorite
              ? "bg-pink-50 dark:bg-pink-950/40 border-pink-300 dark:border-pink-700 text-pink-700 dark:text-pink-300"
              : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
          {isFavorite ? "Favori" : "Favoris"}
        </button>
        <button
          onClick={handlePrint}
          className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm transition"
        >
          <Printer className="w-4 h-4" />
          Imprimer
        </button>
      </div>

      {/* Médicaments */}
      <section>
        <div className="flex items-center gap-2 mb-2.5">
          <BookOpen className="w-5 h-5" style={{ color: category.color }} />
          <h2 className="font-bold text-slate-900 dark:text-white">Ordonnance</h2>
        </div>
        <div className="space-y-3">
          {pathology.medications.map((med, i) => (
            <MedicationCard key={i} med={med} weight={weight} accent={category.color} />
          ))}
        </div>
      </section>

      {/* Alternatives */}
      {pathology.alternatives && pathology.alternatives.length > 0 && (
        <section className="space-y-3">
          {pathology.alternatives.map((alt, i) => (
            <div key={i}>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm uppercase tracking-wide mb-2">
                ↪ {alt.title}
              </h3>
              <div className="space-y-3">
                {alt.meds.map((med, j) => (
                  <MedicationCard key={j} med={med} weight={weight} accent={category.color} />
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Mesures associées */}
      {pathology.nonMedical && pathology.nonMedical.length > 0 && (
        <section className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 rounded-2xl p-4">
          <h3 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2 flex items-center gap-2">
            🌿 Mesures associées
          </h3>
          <ul className="space-y-1.5 text-sm text-emerald-900 dark:text-emerald-100">
            {pathology.nonMedical.map((m, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-500 mt-0.5">•</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Red flags */}
      {pathology.redFlags && pathology.redFlags.length > 0 && (
        <section className="bg-red-50 dark:bg-red-950/30 border-2 border-red-300 dark:border-red-800 rounded-2xl p-4">
          <h3 className="font-bold text-red-800 dark:text-red-200 mb-2 flex items-center gap-2">
            <Siren className="w-5 h-5" />
            Reconsulter en urgence si
          </h3>
          <ul className="space-y-1.5 text-sm text-red-900 dark:text-red-100">
            {pathology.redFlags.map((m, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5 font-bold">⚠</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Disclaimer */}
      <div className="text-center text-[11px] text-slate-500 dark:text-slate-400 italic px-2 print:block">
        ⚖ Posologies indicatives — Vérifier le Vidal/RCP — Adapter au patient
      </div>
    </div>
  );
}
