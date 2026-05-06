import { AlertTriangle, ShieldCheck } from "lucide-react";

type Props = { onAccept: () => void };

export default function Disclaimer({ onAccept }: Props) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
        <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-5 text-white">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-8 h-8" />
            <div>
              <h2 className="font-bold text-lg leading-tight">Avertissement médico-légal</h2>
              <p className="text-sm text-amber-50">À lire impérativement</p>
            </div>
          </div>
        </div>
        <div className="p-5 space-y-3 text-sm text-slate-700 dark:text-slate-200 max-h-[60vh] overflow-y-auto">
          <p>
            <strong>PÉDIA-ORDO est un outil d'AIDE À LA PRESCRIPTION</strong> destiné aux
            professionnels de santé exerçant en pédiatrie.
          </p>
          <p>
            Les posologies, indications et contre-indications affichées sont données à titre{" "}
            <strong>strictement indicatif</strong> et reflètent l'état des recommandations
            françaises (HAS, SFP, GPIP, ANSM) au moment de la conception. Elles doivent être{" "}
            <strong>vérifiées</strong> par le prescripteur avant toute prescription.
          </p>
          <p>
            Cette application <strong>ne se substitue en aucun cas</strong> au jugement clinique,
            au Vidal, aux RCP officiels ni aux recommandations institutionnelles. Chaque
            prescription doit être adaptée individuellement au patient (âge, poids, terrain,
            antécédents, traitements en cours, allergies).
          </p>
          <p>
            L'auteur et l'éditeur de cette application <strong>déclinent toute responsabilité</strong>{" "}
            en cas d'erreur, d'omission ou de mésusage.
          </p>
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3 text-amber-900 dark:text-amber-200 text-xs">
            En continuant, vous reconnaissez avoir lu et compris cet avertissement et acceptez
            d'utiliser PÉDIA-ORDO sous votre propre responsabilité professionnelle.
          </div>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={onAccept}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white font-semibold text-base shadow-md flex items-center justify-center gap-2 transition"
          >
            <ShieldCheck className="w-5 h-5" />
            J'ai lu et j'accepte
          </button>
        </div>
      </div>
    </div>
  );
}
