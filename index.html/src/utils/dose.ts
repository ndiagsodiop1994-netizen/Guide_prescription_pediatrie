import type { Medication, Form } from "../data/categories";

export type DoseCalc = {
  dosePerTakeMg?: number;       // mg par prise
  totalDailyMg?: number;        // mg / jour
  timesPerDay?: number;
  maxDailyMg?: number;
  exceededMax?: boolean;
  perFormVolumes: { form: Form; mlPerTake?: number; mlPerDay?: number }[];
  hasCalculation: boolean;
};

export function calculateDose(med: Medication, weight: number | null): DoseCalc {
  const result: DoseCalc = {
    perFormVolumes: [],
    hasCalculation: false,
  };
  if (!weight || weight <= 0) {
    // Pas de calcul possible mais on liste les formes
    if (med.forms) {
      for (const f of med.forms) result.perFormVolumes.push({ form: f });
    }
    return result;
  }

  let dosePerTake: number | undefined;
  let totalDaily: number | undefined;
  const times = med.timesPerDay ?? 1;

  if (med.posologyPerKg) {
    dosePerTake = round(med.posologyPerKg * weight, 1);
    totalDaily = round(dosePerTake * times, 1);
    result.hasCalculation = true;
  } else if (med.posologyDailyPerKg) {
    totalDaily = round(med.posologyDailyPerKg * weight, 1);
    dosePerTake = round(totalDaily / times, 1);
    result.hasCalculation = true;
  }

  // Cap par dose max absolue
  let maxDaily: number | undefined;
  if (med.maxDailyDosePerKg) {
    maxDaily = med.maxDailyDosePerKg * weight;
  }
  if (med.maxDailyDoseAbsolute) {
    maxDaily = maxDaily ? Math.min(maxDaily, med.maxDailyDoseAbsolute) : med.maxDailyDoseAbsolute;
  }

  result.dosePerTakeMg = dosePerTake;
  result.totalDailyMg = totalDaily;
  result.timesPerDay = times;
  result.maxDailyMg = maxDaily;
  result.exceededMax = maxDaily !== undefined && totalDaily !== undefined && totalDaily > maxDaily;

  if (med.forms && dosePerTake) {
    for (const f of med.forms) {
      if (f.concentrationMgPerMl && f.concentrationMgPerMl > 0) {
        const ml = round(dosePerTake / f.concentrationMgPerMl, 1);
        const mlDay = totalDaily ? round(totalDaily / f.concentrationMgPerMl, 1) : undefined;
        result.perFormVolumes.push({ form: f, mlPerTake: ml, mlPerDay: mlDay });
      } else {
        result.perFormVolumes.push({ form: f });
      }
    }
  }
  return result;
}

function round(n: number, decimals: number) {
  const f = Math.pow(10, decimals);
  return Math.round(n * f) / f;
}

export function formatMg(n?: number) {
  if (n === undefined) return "—";
  if (n >= 1000) return `${round(n / 1000, 2)} g`;
  return `${round(n, 1)} mg`;
}

export function formatMl(n?: number) {
  if (n === undefined) return "—";
  return `${round(n, 1)} mL`;
}
