export type Form = {
  type: string;
  concentration?: string;
  concentrationMgPerMl?: number;
  dosages?: string[];
  note?: string;
};

export type Medication = {
  dci: string;
  brandNames: string[];
  forms?: Form[];
  posologyPerKg?: number;          // mg/kg/prise
  posologyDailyPerKg?: number;     // mg/kg/jour (alternative)
  posologyUnit?: string;
  frequency?: string;
  timesPerDay?: number;
  maxDailyDosePerKg?: number;
  maxDailyDoseAbsolute?: number;   // mg
  duration?: string;
  minAge?: string;
  minWeight?: number;
  timing?: string;
  contraindications?: string[];
  warnings?: string[];
  fixedDoses?: { label: string; dose: string }[]; // pour doses non basées sur le poids
  firstLine?: boolean;
  notes?: string;
};

export type Pathology = {
  id: string;
  name: string;
  ageRange?: string;
  summary: string;
  medications: Medication[];
  nonMedical?: string[];
  redFlags?: string[];
  alternatives?: { title: string; meds: Medication[] }[];
};

export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;        // hex
  bgClass: string;      // tailwind background
  textClass: string;    // tailwind text
  borderClass: string;
  description: string;
  pathologies: Pathology[];
};

export const CATEGORIES: Category[] = [
  // ============================================================
  // 1. FIÈVRE & DOULEUR
  // ============================================================
  {
    id: "fievre-douleur",
    name: "Fièvre & Douleur",
    icon: "🌡️",
    color: "#EF4444",
    bgClass: "bg-red-500",
    textClass: "text-red-600 dark:text-red-400",
    borderClass: "border-red-500",
    description: "Antipyrétiques, antalgiques, coliques",
    pathologies: [
      {
        id: "fievre-isolee",
        name: "Fièvre isolée",
        ageRange: "0 - 18 ans",
        summary: "Prise en charge symptomatique de la fièvre. Privilégier la monothérapie.",
        medications: [
          {
            dci: "Paracétamol",
            brandNames: ["Doliprane®", "Efferalgan®", "Dafalgan®"],
            firstLine: true,
            forms: [
              { type: "Suspension buvable", concentration: "2,4 %", concentrationMgPerMl: 24, note: "Doliprane sirop" },
              { type: "Sachet", dosages: ["100 mg", "150 mg", "200 mg", "300 mg"] },
              { type: "Suppositoire", dosages: ["100 mg", "150 mg", "200 mg", "300 mg"] },
            ],
            posologyPerKg: 15,
            posologyUnit: "mg/kg/prise",
            frequency: "Toutes les 6 heures",
            timesPerDay: 4,
            maxDailyDosePerKg: 60,
            maxDailyDoseAbsolute: 4000,
            duration: "Tant que la fièvre persiste (max 3 j sans avis)",
            minAge: "Dès la naissance",
            timing: "Indifférent des repas",
            contraindications: ["Insuffisance hépatique sévère", "Allergie au paracétamol"],
            warnings: [
              "Respecter l'intervalle de 6 h entre les prises",
              "Ne jamais associer 2 spécialités contenant du paracétamol",
            ],
          },
          {
            dci: "Ibuprofène",
            brandNames: ["Advil®", "Nureflex®"],
            forms: [
              { type: "Suspension buvable", concentration: "2 %", concentrationMgPerMl: 20, note: "20 mg/mL" },
            ],
            posologyPerKg: 10,
            posologyUnit: "mg/kg/prise",
            frequency: "Toutes les 8 heures",
            timesPerDay: 3,
            maxDailyDosePerKg: 30,
            maxDailyDoseAbsolute: 1200,
            duration: "≤ 3 jours sans avis",
            minAge: "≥ 3 mois",
            minWeight: 5,
            timing: "Pendant ou après le repas",
            contraindications: [
              "Varicelle (risque de fasciite nécrosante)",
              "Déshydratation, insuffisance rénale",
              "Infection bactérienne sévère suspectée",
              "Antécédent ulcère gastro-duodénal",
            ],
            warnings: [
              "EN ALTERNATIVE au paracétamol, pas en alternance systématique",
              "Vérifier hydratation correcte",
            ],
          },
        ],
        nonMedical: [
          "Découvrir l'enfant (ne pas surcouvrir)",
          "Proposer à boire régulièrement",
          "Pièce à 19 - 20 °C",
          "Bains tièdes : non recommandés",
        ],
        redFlags: [
          "Nourrisson < 3 mois avec T° ≥ 38 °C → URGENCES",
          "Fièvre > 5 jours → Consultation",
          "Purpura → Appel 15 immédiat",
          "Troubles de conscience, geignement → Urgences",
          "Convulsions → Urgences (15)",
        ],
      },
      {
        id: "douleur-palier2",
        name: "Douleur modérée à sévère (Palier 2)",
        ageRange: "≥ 3 ans",
        summary: "Après échec du palier 1. Codéine CONTRE-INDIQUÉE < 12 ans.",
        medications: [
          {
            dci: "Tramadol",
            brandNames: ["Topalgic®", "Contramal®"],
            forms: [
              { type: "Solution buvable", concentration: "100 mg/mL", concentrationMgPerMl: 100, note: "1 goutte = 2,5 mg" },
            ],
            posologyPerKg: 1.5,
            posologyUnit: "mg/kg/prise",
            frequency: "Toutes les 6-8 heures",
            timesPerDay: 4,
            maxDailyDosePerKg: 8,
            maxDailyDoseAbsolute: 400,
            duration: "Durée la plus courte possible",
            minAge: "≥ 3 ans",
            contraindications: ["< 3 ans", "Insuffisance respiratoire", "Épilepsie non contrôlée"],
            warnings: ["Surveillance somnolence et constipation"],
          },
        ],
        nonMedical: ["Mesures non médicamenteuses associées (immobilisation, glace, distraction)"],
        redFlags: ["Douleur résistante au palier 2 → avis spécialisé"],
      },
      {
        id: "coliques-nourrisson",
        name: "Coliques du nourrisson",
        ageRange: "0 - 4 mois",
        summary: "Phénomène bénin et résolutif. Pas de traitement médicamenteux systématique.",
        medications: [
          {
            dci: "Siméticone",
            brandNames: ["Polysilane®", "Siméticone Biogaran®"],
            forms: [{ type: "Gel oral / suspension", note: "Selon spécialité" }],
            fixedDoses: [
              { label: "Polysilane gel", dose: "½ cuillère mesure × 3 / j avant les repas" },
            ],
            duration: "Selon évolution",
            warnings: ["Efficacité modeste, pas d'effet secondaire"],
          },
        ],
        nonMedical: [
          "Rassurer les parents (résolution vers 3-4 mois)",
          "Bercement, contact peau à peau, portage",
          "Vérifier la technique d'allaitement / biberon (rythme, prise d'air)",
          "Probiotiques (L. reuteri) : effet possible",
        ],
        redFlags: [
          "Cassure de la courbe de poids → consultation",
          "Vomissements, sang dans les selles → consultation",
        ],
      },
    ],
  },

  // ============================================================
  // 2. ORL & PNEUMOLOGIE
  // ============================================================
  {
    id: "orl-pneumo",
    name: "ORL & Pneumologie",
    icon: "🫁",
    color: "#3B82F6",
    bgClass: "bg-blue-500",
    textClass: "text-blue-600 dark:text-blue-400",
    borderClass: "border-blue-500",
    description: "Rhino, otite, angine, bronchiolite, asthme...",
    pathologies: [
      {
        id: "rhinopharyngite",
        name: "Rhinopharyngite",
        ageRange: "Tout âge",
        summary: "Infection virale bénigne. AUCUN antibiotique. Évolution 7-10 j.",
        medications: [
          {
            dci: "Sérum physiologique (NaCl 0,9 %)",
            brandNames: ["Physiomer®", "Prorhinel®", "Stérimar®"],
            forms: [{ type: "Dosettes 5 mL ou spray nasal" }],
            fixedDoses: [{ label: "DRP", dose: "6 à 8 lavages / jour" }],
            duration: "Jusqu'à amélioration",
            timing: "Avant les repas et le coucher",
          },
          {
            dci: "Paracétamol",
            brandNames: ["Doliprane®"],
            forms: [{ type: "Suspension 2,4 %", concentrationMgPerMl: 24 }],
            posologyPerKg: 15,
            posologyUnit: "mg/kg/prise",
            frequency: "Toutes les 6 h si fièvre > 38,5 °C ou inconfort",
            timesPerDay: 4,
            maxDailyDosePerKg: 60,
            duration: "Si besoin",
          },
        ],
        nonMedical: [
          "Hydratation",
          "Air ambiant frais et humidifié",
          "Position proclive du nourrisson",
        ],
        redFlags: [
          "Fièvre > 3 j",
          "Otalgie, otorrhée",
          "Difficulté respiratoire",
          "Refus alimentaire complet",
        ],
      },
      {
        id: "otite-moyenne-aigue",
        name: "Otite moyenne aiguë (OMA)",
        ageRange: "≥ 3 mois",
        summary: "ATB d'emblée si < 2 ans. Surveillance 48-72 h possible si ≥ 2 ans peu symptomatique.",
        medications: [
          {
            dci: "Amoxicilline",
            brandNames: ["Clamoxyl®", "Amoxicilline Biogaran®"],
            firstLine: true,
            forms: [
              { type: "Suspension", concentration: "250 mg/5 mL", concentrationMgPerMl: 50 },
              { type: "Suspension", concentration: "500 mg/5 mL", concentrationMgPerMl: 100 },
              { type: "Sachet", dosages: ["125 mg", "250 mg", "500 mg", "1 g"] },
            ],
            posologyDailyPerKg: 80,
            posologyUnit: "mg/kg/jour (80-90)",
            frequency: "En 2 à 3 prises / j",
            timesPerDay: 3,
            maxDailyDoseAbsolute: 3000,
            duration: "8-10 j si < 2 ans · 5 j si ≥ 2 ans",
            timing: "Au début des repas",
            contraindications: ["Allergie aux bêta-lactamines"],
            warnings: ["Réévaluation à 48 h obligatoire si pas d'amélioration"],
          },
          {
            dci: "Paracétamol",
            brandNames: ["Doliprane®"],
            forms: [{ type: "Suspension 2,4 %", concentrationMgPerMl: 24 }],
            posologyPerKg: 15,
            posologyUnit: "mg/kg/prise",
            frequency: "Toutes les 6 h",
            timesPerDay: 4,
            maxDailyDosePerKg: 60,
            duration: "Le temps de la douleur",
          },
        ],
        alternatives: [
          {
            title: "Si allergie pénicilline (sans réaction croisée)",
            meds: [
              {
                dci: "Cefpodoxime",
                brandNames: ["Orelox®"],
                forms: [{ type: "Suspension", concentration: "40 mg/5 mL", concentrationMgPerMl: 8 }],
                posologyDailyPerKg: 8,
                posologyUnit: "mg/kg/jour",
                frequency: "En 2 prises",
                timesPerDay: 2,
                duration: "5 jours",
                maxDailyDoseAbsolute: 400,
              },
            ],
          },
          {
            title: "Si échec à 48 h",
            meds: [
              {
                dci: "Amoxicilline + Acide clavulanique",
                brandNames: ["Augmentin®"],
                forms: [
                  { type: "Suspension", concentration: "100 mg/12,5 mg/mL", note: "Nourrisson" },
                  { type: "Suspension", concentration: "500 mg/62,5 mg/5 mL", concentrationMgPerMl: 100, note: "Enfant" },
                ],
                posologyDailyPerKg: 80,
                posologyUnit: "mg/kg/jour (composante amox)",
                frequency: "En 3 prises",
                timesPerDay: 3,
                duration: "8-10 j",
                maxDailyDoseAbsolute: 3000,
                warnings: ["Diarrhée fréquente"],
              },
            ],
          },
        ],
        nonMedical: ["Mouchage / DRP", "Pas de baignade en piscine si tympan perforé"],
        redFlags: [
          "Aggravation à 48 h malgré ATB",
          "Mastoïdite (douleur et tuméfaction rétro-auriculaire)",
          "Paralysie faciale",
        ],
      },
      {
        id: "angine",
        name: "Angine (TDR)",
        ageRange: "≥ 3 ans",
        summary: "TDR systématique ≥ 3 ans. ATB UNIQUEMENT si TDR positif (strepto A).",
        medications: [
          {
            dci: "Amoxicilline",
            brandNames: ["Clamoxyl®"],
            firstLine: true,
            forms: [
              { type: "Suspension", concentration: "250 mg/5 mL", concentrationMgPerMl: 50 },
              { type: "Suspension", concentration: "500 mg/5 mL", concentrationMgPerMl: 100 },
            ],
            posologyDailyPerKg: 50,
            posologyUnit: "mg/kg/jour",
            frequency: "En 2 prises",
            timesPerDay: 2,
            duration: "6 jours",
            maxDailyDoseAbsolute: 2000,
            notes: "Uniquement si TDR positif",
          },
        ],
        alternatives: [
          {
            title: "Si allergie pénicilline",
            meds: [
              {
                dci: "Azithromycine",
                brandNames: ["Zithromax®"],
                forms: [{ type: "Suspension", concentration: "200 mg/5 mL", concentrationMgPerMl: 40 }],
                posologyDailyPerKg: 20,
                posologyUnit: "mg/kg/jour",
                frequency: "En 1 prise",
                timesPerDay: 1,
                duration: "3 jours",
                maxDailyDoseAbsolute: 500,
              },
              {
                dci: "Cefpodoxime",
                brandNames: ["Orelox®"],
                forms: [{ type: "Suspension", concentration: "40 mg/5 mL", concentrationMgPerMl: 8 }],
                posologyDailyPerKg: 8,
                posologyUnit: "mg/kg/jour",
                frequency: "En 2 prises",
                timesPerDay: 2,
                duration: "5 jours",
              },
            ],
          },
        ],
        nonMedical: ["Hydratation", "Antalgiques (paracétamol)", "Repos"],
        redFlags: [
          "Trismus, voix étouffée → phlegmon",
          "Dyspnée, dysphagie sévère → urgences",
          "Récidive fréquente → avis ORL",
        ],
      },
      {
        id: "sinusite",
        name: "Sinusite aiguë",
        ageRange: "≥ 3 ans",
        summary: "Diagnostic clinique. ATB si forme aiguë sévère ou prolongée.",
        medications: [
          {
            dci: "Amoxicilline",
            brandNames: ["Clamoxyl®"],
            firstLine: true,
            forms: [
              { type: "Suspension", concentration: "500 mg/5 mL", concentrationMgPerMl: 100 },
            ],
            posologyDailyPerKg: 80,
            posologyUnit: "mg/kg/jour (80-90)",
            frequency: "En 2 à 3 prises",
            timesPerDay: 3,
            duration: "8-10 j",
            maxDailyDoseAbsolute: 3000,
          },
          {
            dci: "Sérum physiologique",
            brandNames: ["Physiomer®"],
            forms: [{ type: "Spray nasal" }],
            fixedDoses: [{ label: "DRP", dose: "× 4 à 6 / j" }],
            duration: "10 j",
          },
        ],
        alternatives: [
          {
            title: "Si échec",
            meds: [
              {
                dci: "Amoxicilline + Acide clavulanique",
                brandNames: ["Augmentin®"],
                forms: [{ type: "Suspension", concentration: "500 mg/5 mL", concentrationMgPerMl: 100 }],
                posologyDailyPerKg: 80,
                posologyUnit: "mg/kg/jour",
                frequency: "En 3 prises",
                timesPerDay: 3,
                duration: "8-10 j",
              },
            ],
          },
        ],
        redFlags: ["Œdème palpébral, exophtalmie → urgence (ethmoïdite)", "Céphalée intense, vomissements → urgences"],
      },
      {
        id: "laryngite",
        name: "Laryngite aiguë sous-glottique",
        ageRange: "6 mois - 6 ans",
        summary: "Toux aboyante, dysphonie, stridor. Corticothérapie en dose unique.",
        medications: [
          {
            dci: "Bétaméthasone",
            brandNames: ["Célestène® gouttes"],
            firstLine: true,
            forms: [{ type: "Solution buvable", concentration: "0,05 %", note: "1 goutte = 0,05 mg" }],
            fixedDoses: [{ label: "Forme légère à modérée", dose: "10 gouttes / kg en dose UNIQUE PO" }],
            duration: "Dose unique",
            warnings: ["Renouvelable 1 fois si récidive dans les 24-48 h"],
          },
          {
            dci: "Dexaméthasone",
            brandNames: ["Dectancyl®", "Solupred® (alternative)"],
            forms: [{ type: "Comprimé / sol. buvable" }],
            posologyPerKg: 0.6,
            posologyUnit: "mg/kg en dose unique (max 16 mg)",
            timesPerDay: 1,
            duration: "Dose unique PO ou IM",
            notes: "Forme modérée à sévère",
          },
        ],
        nonMedical: [
          "Air frais, humidifié",
          "Calmer l'enfant (position assise dans les bras)",
          "Aérosols d'adrénaline si sévérité (en milieu hospitalier)",
        ],
        redFlags: [
          "Stridor au repos, tirage important → SAMU",
          "Cyanose, troubles de conscience → SAMU",
          "Pas d'amélioration après corticothérapie",
        ],
      },
      {
        id: "bronchiolite",
        name: "Bronchiolite du nourrisson",
        ageRange: "< 24 mois",
        summary: "Prise en charge SYMPTOMATIQUE. Pas de bronchodilatateurs, pas de corticoïdes, pas d'ATB (HAS 2019).",
        medications: [
          {
            dci: "Sérum physiologique",
            brandNames: ["Physiomer®"],
            forms: [{ type: "Dosettes" }],
            fixedDoses: [{ label: "DRP", dose: "Avant chaque repas et au coucher (× 6/j)" }],
            duration: "Durée des symptômes",
          },
        ],
        nonMedical: [
          "Fractionnement des repas",
          "Position proclive 30°",
          "Hydratation",
          "Surveillance fréquence respiratoire, signes de lutte, alimentation",
          "Kinésithérapie respiratoire NON systématique",
        ],
        redFlags: [
          "Apnées, malaise",
          "FR > 60/min, signes de lutte importants",
          "SpO2 < 94 % en air ambiant",
          "Refus alimentaire > 50 % sur 3 prises",
          "Déshydratation",
          "Âge < 6 semaines",
        ],
      },
      {
        id: "asthme-crise",
        name: "Asthme - Crise (exacerbation)",
        ageRange: "Tout âge",
        summary: "BDCA en chambre d'inhalation + corticoïde oral si modéré/sévère.",
        medications: [
          {
            dci: "Salbutamol",
            brandNames: ["Ventoline®"],
            forms: [{ type: "Aérosol-doseur 100 µg/bouffée", note: "EN CHAMBRE D'INHALATION" }],
            fixedDoses: [
              { label: "Crise", dose: "1 bouffée / 2 kg (min 2, max 10) toutes les 20 min × 3 sur 1 h" },
              { label: "Puis", dose: "Toutes les 4 à 6 h selon évolution × 24-48 h" },
            ],
            duration: "Selon évolution",
            warnings: ["Réévaluation à 1 h indispensable"],
          },
          {
            dci: "Bétaméthasone",
            brandNames: ["Célestène® gouttes"],
            forms: [{ type: "Solution buvable" }],
            fixedDoses: [{ label: "Crise modérée à sévère", dose: "10 gouttes / kg / j en 1 prise" }],
            duration: "3 à 5 jours",
          },
          {
            dci: "Prednisolone",
            brandNames: ["Solupred®"],
            forms: [{ type: "Cp orodispersible 5 / 20 mg" }],
            posologyDailyPerKg: 2,
            posologyUnit: "mg/kg/jour (1-2)",
            frequency: "En 1 prise le matin",
            timesPerDay: 1,
            duration: "3 à 5 jours",
            maxDailyDoseAbsolute: 60,
          },
        ],
        nonMedical: [
          "Position assise",
          "Calme, rassurer",
          "Vérifier la technique d'inhalation",
        ],
        redFlags: [
          "Cyanose, troubles de la parole, sueurs",
          "FR très élevée ou très basse (épuisement)",
          "SpO2 < 92 %",
          "Pas d'amélioration après 1 h de BDCA → SAMU",
        ],
      },
      {
        id: "asthme-fond",
        name: "Asthme - Traitement de fond",
        ageRange: "Tout âge",
        summary: "Adapter par paliers. Réévaluation à 3 mois.",
        medications: [
          {
            dci: "Fluticasone propionate",
            brandNames: ["Flixotide®"],
            forms: [{ type: "Aérosol 50 / 125 / 250 µg", note: "Chambre d'inhalation < 6 ans" }],
            fixedDoses: [
              { label: "Palier 2 - faible dose", dose: "50 à 100 µg × 2 / j" },
              { label: "Palier 3 - moyenne dose", dose: "200 µg × 2 / j" },
            ],
            duration: "Au long cours",
            warnings: ["Rinçage de bouche après inhalation"],
          },
        ],
        nonMedical: [
          "Éviction tabagisme passif",
          "Plan d'action écrit personnalisé",
          "Vaccin antigrippal annuel",
        ],
        redFlags: ["≥ 1 exacerbation grave / an → escalade thérapeutique"],
      },
      {
        id: "otite-externe",
        name: "Otite externe",
        ageRange: "Tout âge",
        summary: "Otalgie à la traction du tragus. Tympan normal. ATB local.",
        medications: [
          {
            dci: "Ofloxacine auriculaire",
            brandNames: ["Oflocet® auriculaire"],
            forms: [{ type: "Solution auriculaire" }],
            fixedDoses: [{ label: "Posologie", dose: "2 instillations × 2 / j" }],
            duration: "7 jours",
          },
        ],
        alternatives: [
          {
            title: "Si tympan certain non perforé",
            meds: [
              {
                dci: "Polymyxine B + Néomycine + Dexaméthasone",
                brandNames: ["Polydexa® auriculaire"],
                forms: [{ type: "Solution auriculaire" }],
                fixedDoses: [{ label: "Posologie", dose: "1 à 5 gouttes × 2 / j" }],
                duration: "7 jours",
                contraindications: ["Tympan perforé"],
              },
            ],
          },
        ],
        nonMedical: [
          "Pas de baignade pendant le traitement",
          "Antalgiques généraux si douleur",
        ],
        redFlags: ["Cellulite, paralysie faciale → otite externe maligne (rare)"],
      },
      {
        id: "coqueluche",
        name: "Coqueluche",
        ageRange: "Tout âge",
        summary: "ATB pour réduire la contagiosité. Vérifier vaccination de l'entourage.",
        medications: [
          {
            dci: "Azithromycine",
            brandNames: ["Zithromax®"],
            firstLine: true,
            forms: [{ type: "Suspension", concentration: "200 mg/5 mL", concentrationMgPerMl: 40 }],
            posologyDailyPerKg: 20,
            posologyUnit: "mg/kg/jour",
            frequency: "En 1 prise",
            timesPerDay: 1,
            duration: "3 jours",
            maxDailyDoseAbsolute: 500,
          },
        ],
        alternatives: [
          {
            title: "Alternative",
            meds: [
              {
                dci: "Clarithromycine",
                brandNames: ["Zeclar®"],
                forms: [{ type: "Suspension", concentration: "250 mg/5 mL", concentrationMgPerMl: 50 }],
                posologyDailyPerKg: 15,
                posologyUnit: "mg/kg/jour",
                frequency: "En 2 prises",
                timesPerDay: 2,
                duration: "7 jours",
                maxDailyDoseAbsolute: 1000,
              },
            ],
          },
        ],
        nonMedical: [
          "Éviction scolaire 5 jours après début ATB",
          "Vérifier le carnet de vaccination de TOUS les contacts",
          "Antibioprophylaxie des sujets contacts non immunisés",
        ],
        redFlags: ["Apnée, cyanose chez le nourrisson → hospitalisation"],
      },
    ],
  },

  // ============================================================
  // 3. GASTRO
  // ============================================================
  {
    id: "gastro",
    name: "Gastro-entérologie",
    icon: "🤢",
    color: "#22C55E",
    bgClass: "bg-green-500",
    textClass: "text-green-600 dark:text-green-400",
    borderClass: "border-green-500",
    description: "GEA, constipation, RGO, vers...",
    pathologies: [
      {
        id: "gea",
        name: "Gastro-entérite aiguë (GEA)",
        ageRange: "Tout âge",
        summary: "Réhydratation orale +++. Réalimentation précoce. Pas de Lopéramide.",
        medications: [
          {
            dci: "SRO (Soluté de Réhydratation Orale)",
            brandNames: ["Adiaril®", "Fanolyte®", "GES 45®"],
            firstLine: true,
            forms: [{ type: "Sachet à diluer dans 200 mL d'eau" }],
            fixedDoses: [
              { label: "Déshydratation < 5 %", dose: "50 à 100 mL/kg sur 4 h, par petites quantités fréquentes" },
              { label: "Entretien", dose: "À volonté (10 mL/kg après chaque selle liquide)" },
            ],
            duration: "Tant que diarrhée",
          },
          {
            dci: "Racécadotril",
            brandNames: ["Tiorfan®"],
            forms: [{ type: "Sachet 10 / 30 mg" }],
            fixedDoses: [
              { label: "< 9 kg", dose: "10 mg × 3 / j" },
              { label: "9 - 13 kg", dose: "20 mg × 3 / j" },
              { label: "13 - 27 kg", dose: "30 mg × 3 / j" },
              { label: "> 27 kg", dose: "60 mg × 3 / j" },
            ],
            duration: "Max 7 jours",
            timing: "Avant les repas",
            minAge: "≥ 3 mois",
            warnings: ["Toujours en complément du SRO"],
          },
        ],
        nonMedical: [
          "Réalimentation précoce (4-6 h)",
          "Maintenir l'allaitement maternel",
          "Régime normal (éviter jus de fruits, sodas)",
          "PAS de Lopéramide (Imodium®) chez l'enfant",
          "Probiotiques possibles (L. rhamnosus GG)",
        ],
        redFlags: [
          "Perte de poids ≥ 5 %",
          "Refus de boire, vomissements incoercibles",
          "Léthargie, troubles de conscience",
          "Sang dans les selles",
          "Âge < 3 mois",
        ],
      },
      {
        id: "constipation",
        name: "Constipation",
        ageRange: "> 6 mois",
        summary: "RHD + laxatif osmotique au long cours, décroissance progressive.",
        medications: [
          {
            dci: "Macrogol (PEG 4000)",
            brandNames: ["Forlax®", "Movicol Junior®"],
            firstLine: true,
            forms: [
              { type: "Sachet", dosages: ["4 g (Forlax pédia)", "Movicol Junior 6,9 g"] },
            ],
            posologyDailyPerKg: 0.5,
            posologyUnit: "g/kg/jour (0,4-0,8)",
            fixedDoses: [
              { label: "Forlax 4 g", dose: "1-2 sachets / j" },
              { label: "Movicol Junior", dose: "1 sachet / j (2-6 ans), 2 sachets / j (6-12 ans)" },
            ],
            frequency: "En 1 à 2 prises",
            duration: "Plusieurs mois - décroissance progressive",
            warnings: ["Bien diluer dans un grand verre d'eau"],
          },
        ],
        alternatives: [
          {
            title: "Alternative",
            meds: [
              {
                dci: "Lactulose",
                brandNames: ["Duphalac®"],
                forms: [{ type: "Sirop", concentration: "667 mg/mL" }],
                posologyDailyPerKg: 2,
                posologyUnit: "mL/kg/jour (1-3)",
                frequency: "En 1 à 2 prises",
                duration: "Au long cours",
                warnings: ["Météorisme possible"],
              },
            ],
          },
        ],
        nonMedical: [
          "Hydratation",
          "Fibres (fruits, légumes, céréales complètes)",
          "Activité physique",
          "Routine d'aller aux toilettes après les repas (réflexe gastro-colique)",
          "Si fécalome : lavement (Normacol® ou PEG forte dose)",
        ],
        redFlags: [
          "Constipation néonatale → Hirschsprung ?",
          "Cassure de courbe staturo-pondérale",
          "Encoprésie résistante",
        ],
      },
      {
        id: "rgo",
        name: "Reflux gastro-œsophagien (RGO)",
        ageRange: "Nourrisson",
        summary: "RGO simple = bénin. IPP UNIQUEMENT si œsophagite ou complications.",
        medications: [
          {
            dci: "Épaississant - Lait AR",
            brandNames: ["Gélopectose®", "Magic Mix®", "Laits AR"],
            forms: [{ type: "Poudre à ajouter au lait" }],
            fixedDoses: [{ label: "RGO simple", dose: "Selon notice (1 mesure / 100 mL)" }],
            duration: "Selon évolution",
          },
        ],
        alternatives: [
          {
            title: "Si œsophagite confirmée",
            meds: [
              {
                dci: "Oméprazole",
                brandNames: ["Mopral®"],
                forms: [{ type: "Gélule", dosages: ["10 mg", "20 mg"] }],
                posologyDailyPerKg: 1,
                posologyUnit: "mg/kg/jour",
                frequency: "En 1 prise",
                timesPerDay: 1,
                duration: "4 à 8 semaines",
                timing: "Avant le repas",
                maxDailyDoseAbsolute: 40,
              },
              {
                dci: "Ésoméprazole",
                brandNames: ["Inexium®"],
                forms: [{ type: "Sachet pédiatrique" }],
                fixedDoses: [
                  { label: "< 10 kg", dose: "2,5 mg / j" },
                  { label: "10 - 20 kg", dose: "5 - 10 mg / j" },
                  { label: "> 20 kg", dose: "10 - 20 mg / j" },
                ],
                duration: "4 à 8 semaines",
                timing: "Avant le repas",
              },
            ],
          },
        ],
        nonMedical: [
          "Position proclive 30° (pas de coussin)",
          "Fractionner les repas",
          "Faire faire le rot",
          "Pas de tabagisme passif",
          "Rassurer les parents (RGO physiologique disparaît à 12-18 mois)",
        ],
        redFlags: [
          "Cassure pondérale",
          "Hématémèse, méléna",
          "Dysphagie, refus alimentaire",
          "Pleurs incessants, malaise",
        ],
      },
      {
        id: "dab-fonctionnelles",
        name: "Douleurs abdominales fonctionnelles",
        ageRange: "> 4 ans",
        summary: "Diagnostic d'élimination. Rassurer +++. Pas d'examens inutiles.",
        medications: [
          {
            dci: "Trimébutine",
            brandNames: ["Débridat®"],
            forms: [{ type: "Suspension buvable" }],
            fixedDoses: [
              { label: "Nourrisson", dose: "5 mL × 3 / j" },
              { label: "Enfant", dose: "10 mL × 3 / j" },
            ],
            duration: "Selon évolution",
            timing: "Avant les repas",
          },
          {
            dci: "Phloroglucinol",
            brandNames: ["Spasfon® Lyoc"],
            forms: [{ type: "Lyoc 80 mg" }],
            fixedDoses: [{ label: "> 6 ans", dose: "1 lyoc × 3 / j si spasme" }],
            duration: "À la demande",
          },
        ],
        nonMedical: [
          "Rassurer parents et enfant",
          "Tenir un agenda des douleurs",
          "Évaluer le contexte psycho-social (école, anxiété)",
        ],
        redFlags: [
          "Réveil nocturne par la douleur",
          "Localisation FID, douleur fixe",
          "Vomissements bilieux, AEG",
          "Sang dans les selles",
        ],
      },
      {
        id: "oxyurose",
        name: "Oxyurose (vers)",
        ageRange: "> 6 mois",
        summary: "Traiter TOUTE la famille. Renouveler à J15.",
        medications: [
          {
            dci: "Flubendazole",
            brandNames: ["Fluvermal®"],
            forms: [{ type: "Cp 100 mg / Suspension" }],
            fixedDoses: [{ label: "Tout âge > 6 mois", dose: "1 cp ou 1 cuillère mesure en PRISE UNIQUE - À renouveler à J15" }],
            duration: "Prise unique × 2 (J0 et J15)",
            warnings: ["Traiter TOUS les membres de la famille"],
          },
        ],
        nonMedical: [
          "Ongles courts",
          "Lavage des mains",
          "Douche le matin",
          "Lavage du linge de lit à 60 °C",
          "Pas de partage de serviettes",
        ],
        redFlags: ["Récidives multiples → vérifier observance familiale"],
      },
      {
        id: "giardiase",
        name: "Giardiase",
        ageRange: "Tout âge",
        summary: "Diarrhée chronique, malabsorption. Diagnostic parasitologique.",
        medications: [
          {
            dci: "Métronidazole",
            brandNames: ["Flagyl®"],
            forms: [{ type: "Suspension", concentration: "125 mg/5 mL", concentrationMgPerMl: 25 }],
            posologyDailyPerKg: 30,
            posologyUnit: "mg/kg/jour",
            frequency: "En 2-3 prises",
            timesPerDay: 3,
            duration: "5 jours",
            maxDailyDoseAbsolute: 750,
            warnings: ["Effet antabuse - éviter alcool"],
          },
        ],
      },
    ],
  },

  // ============================================================
  // 4. INFECTIOLOGIE
  // ============================================================
  {
    id: "infectiologie",
    name: "Infectiologie & ATB",
    icon: "🦠",
    color: "#F97316",
    bgClass: "bg-orange-500",
    textClass: "text-orange-600 dark:text-orange-400",
    borderClass: "border-orange-500",
    description: "IU, impétigo, scarlatine, pneumonie, varicelle...",
    pathologies: [
      {
        id: "cystite",
        name: "Cystite (fille > 3 ans)",
        ageRange: "> 3 ans",
        summary: "ECBU systématique. ATB après prélèvement.",
        medications: [
          {
            dci: "Cotrimoxazole (SMX-TMP)",
            brandNames: ["Bactrim®"],
            firstLine: true,
            forms: [{ type: "Suspension", concentration: "200 mg SMX + 40 mg TMP / 5 mL" }],
            posologyDailyPerKg: 30,
            posologyUnit: "mg/kg/jour de SMX",
            frequency: "En 2 prises",
            timesPerDay: 2,
            duration: "5 jours",
            contraindications: ["< 1 mois", "Déficit en G6PD"],
          },
        ],
        alternatives: [
          {
            title: "Alternatives",
            meds: [
              {
                dci: "Amoxicilline + Ac. clavulanique",
                brandNames: ["Augmentin®"],
                forms: [{ type: "Suspension", concentration: "500 mg/5 mL", concentrationMgPerMl: 100 }],
                posologyDailyPerKg: 80,
                posologyUnit: "mg/kg/jour",
                frequency: "En 3 prises",
                timesPerDay: 3,
                duration: "5 jours",
                maxDailyDoseAbsolute: 3000,
              },
              {
                dci: "Céfixime",
                brandNames: ["Oroken®"],
                forms: [{ type: "Suspension", concentration: "40 mg/5 mL", concentrationMgPerMl: 8 }],
                posologyDailyPerKg: 8,
                posologyUnit: "mg/kg/jour",
                frequency: "En 2 prises",
                timesPerDay: 2,
                duration: "5 jours",
                maxDailyDoseAbsolute: 400,
              },
            ],
          },
        ],
        nonMedical: ["Boissons abondantes", "Mictions régulières", "Hygiène d'avant en arrière"],
        redFlags: ["Fièvre, frissons, douleur lombaire → pyélonéphrite"],
      },
      {
        id: "pyelonephrite",
        name: "Pyélonéphrite aiguë",
        ageRange: "Tout âge",
        summary: "Hospitalisation si < 3 mois. Bi-thérapie initiale puis relais oral.",
        medications: [
          {
            dci: "Ceftriaxone",
            brandNames: ["Rocéphine®"],
            forms: [{ type: "IV / IM" }],
            posologyDailyPerKg: 50,
            posologyUnit: "mg/kg/jour",
            frequency: "En 1 injection",
            timesPerDay: 1,
            duration: "2 à 4 jours puis relais oral",
            maxDailyDoseAbsolute: 2000,
          },
          {
            dci: "Céfixime (relais)",
            brandNames: ["Oroken®"],
            forms: [{ type: "Suspension", concentration: "40 mg/5 mL", concentrationMgPerMl: 8 }],
            posologyDailyPerKg: 8,
            posologyUnit: "mg/kg/jour",
            frequency: "En 2 prises",
            timesPerDay: 2,
            duration: "10 jours au total",
          },
        ],
        nonMedical: ["Échographie rénale", "Évaluation urologique selon contexte"],
        redFlags: ["AEG, signes de choc → SAMU", "Récidives → bilan uro"],
      },
      {
        id: "impetigo",
        name: "Impétigo",
        ageRange: "Tout âge",
        summary: "ATB local si < 5 lésions. ATB systémique si étendu.",
        medications: [
          {
            dci: "Mupirocine",
            brandNames: ["Mupiderm®"],
            firstLine: true,
            forms: [{ type: "Pommade 2 %" }],
            fixedDoses: [{ label: "Forme localisée", dose: "× 2-3 / j sur les lésions" }],
            duration: "5 jours",
          },
        ],
        alternatives: [
          {
            title: "Forme étendue / sévère",
            meds: [
              {
                dci: "Amoxicilline + Ac. clavulanique",
                brandNames: ["Augmentin®"],
                forms: [{ type: "Suspension", concentration: "500 mg/5 mL", concentrationMgPerMl: 100 }],
                posologyDailyPerKg: 80,
                posologyUnit: "mg/kg/jour",
                frequency: "En 3 prises",
                timesPerDay: 3,
                duration: "7 jours",
                maxDailyDoseAbsolute: 3000,
              },
              {
                dci: "Céfalexine",
                brandNames: ["Keforal®"],
                forms: [{ type: "Suspension", concentration: "250 mg/5 mL", concentrationMgPerMl: 50 }],
                posologyDailyPerKg: 50,
                posologyUnit: "mg/kg/jour",
                frequency: "En 2-3 prises",
                timesPerDay: 3,
                duration: "7 jours",
              },
            ],
          },
        ],
        nonMedical: [
          "Lavage à l'eau et au savon",
          "Couvrir les lésions",
          "Éviction scolaire 72 h après début ATB ou si lésions non protégeables",
          "Linge personnel",
        ],
        redFlags: ["Fièvre, AEG, cellulite → hospitalisation"],
      },
      {
        id: "scarlatine",
        name: "Scarlatine",
        ageRange: "> 2 ans",
        summary: "Strepto A. ATB systématique pour éviter complications.",
        medications: [
          {
            dci: "Amoxicilline",
            brandNames: ["Clamoxyl®"],
            firstLine: true,
            forms: [{ type: "Suspension", concentration: "500 mg/5 mL", concentrationMgPerMl: 100 }],
            posologyDailyPerKg: 50,
            posologyUnit: "mg/kg/jour",
            frequency: "En 2 prises",
            timesPerDay: 2,
            duration: "6 jours",
            maxDailyDoseAbsolute: 2000,
          },
        ],
        nonMedical: [
          "Éviction scolaire 48 h après début ATB",
          "Antalgiques / antipyrétiques",
          "Surveiller l'entourage (RAA, GNA)",
        ],
        redFlags: ["Articulations douloureuses, urines colorées (post-strepto)"],
      },
      {
        id: "conjonctivite-bact",
        name: "Conjonctivite bactérienne",
        ageRange: "Tout âge",
        summary: "Sécrétions purulentes. Lavage + collyre ATB.",
        medications: [
          {
            dci: "Sérum physiologique",
            brandNames: ["Dosettes"],
            forms: [{ type: "Dosette 5 mL" }],
            fixedDoses: [{ label: "Lavage", dose: "× 4 à 6 / j" }],
            duration: "7 j",
          },
          {
            dci: "Rifamycine",
            brandNames: ["Rifamycine® collyre"],
            firstLine: true,
            forms: [{ type: "Collyre" }],
            fixedDoses: [{ label: "Posologie", dose: "1 goutte × 4-6 / j" }],
            duration: "7 j",
          },
        ],
        alternatives: [
          {
            title: "Alternatives",
            meds: [
              {
                dci: "Azithromycine collyre",
                brandNames: ["Azyter®"],
                forms: [{ type: "Unidose collyre 15 mg/g" }],
                fixedDoses: [{ label: "Posologie", dose: "1 goutte × 2 / j" }],
                duration: "3 jours",
              },
              {
                dci: "Tobramycine",
                brandNames: ["Tobrex®"],
                forms: [{ type: "Collyre" }],
                fixedDoses: [{ label: "Posologie", dose: "1 goutte × 4-6 / j" }],
                duration: "7 j",
              },
            ],
          },
        ],
        redFlags: ["Œdème palpébral, fièvre, baisse acuité visuelle → ophtalmo"],
      },
      {
        id: "pneumonie",
        name: "Pneumonie communautaire",
        ageRange: "Tout âge",
        summary: "Amoxicilline = 1ère intention. Réévaluation à 48-72 h.",
        medications: [
          {
            dci: "Amoxicilline",
            brandNames: ["Clamoxyl®"],
            firstLine: true,
            forms: [
              { type: "Suspension", concentration: "500 mg/5 mL", concentrationMgPerMl: 100 },
            ],
            posologyDailyPerKg: 90,
            posologyUnit: "mg/kg/jour (80-100)",
            frequency: "En 3 prises",
            timesPerDay: 3,
            duration: "10 jours",
            maxDailyDoseAbsolute: 3000,
            notes: "Pneumocoque probable surtout < 3 ans",
          },
        ],
        alternatives: [
          {
            title: "Tableau atypique > 3 ans (mycoplasme)",
            meds: [
              {
                dci: "Azithromycine",
                brandNames: ["Zithromax®"],
                forms: [{ type: "Suspension", concentration: "200 mg/5 mL", concentrationMgPerMl: 40 }],
                posologyDailyPerKg: 20,
                posologyUnit: "mg/kg/jour",
                frequency: "En 1 prise",
                timesPerDay: 1,
                duration: "3 jours",
                maxDailyDoseAbsolute: 500,
              },
              {
                dci: "Clarithromycine",
                brandNames: ["Zeclar®"],
                forms: [{ type: "Suspension", concentration: "250 mg/5 mL", concentrationMgPerMl: 50 }],
                posologyDailyPerKg: 15,
                posologyUnit: "mg/kg/jour",
                frequency: "En 2 prises",
                timesPerDay: 2,
                duration: "10 jours",
              },
            ],
          },
        ],
        nonMedical: ["Hydratation", "Surveillance signes de gravité"],
        redFlags: [
          "Détresse respiratoire, SpO2 < 94 %",
          "Fièvre persistante > 48 h sous ATB",
          "Épanchement pleural",
        ],
      },
      {
        id: "varicelle",
        name: "Varicelle",
        ageRange: "Tout âge",
        summary: "Évolution bénigne. PAS d'AINS. Aciclovir si terrain à risque.",
        medications: [
          {
            dci: "Paracétamol",
            brandNames: ["Doliprane®"],
            forms: [{ type: "Suspension 2,4 %", concentrationMgPerMl: 24 }],
            posologyPerKg: 15,
            posologyUnit: "mg/kg/prise",
            frequency: "Toutes les 6 h",
            timesPerDay: 4,
            maxDailyDosePerKg: 60,
            duration: "Si fièvre",
            warnings: ["JAMAIS d'AINS (ibuprofène) - risque fasciite nécrosante"],
          },
          {
            dci: "Chlorhexidine aqueuse",
            brandNames: ["Diaseptyl®"],
            forms: [{ type: "Solution" }],
            fixedDoses: [{ label: "Application", dose: "× 1-2 / j sur les lésions" }],
            duration: "Jusqu'à croûtation",
          },
          {
            dci: "Hydroxyzine",
            brandNames: ["Atarax®"],
            forms: [{ type: "Sirop", concentration: "2 mg/mL", concentrationMgPerMl: 2 }],
            posologyDailyPerKg: 1,
            posologyUnit: "mg/kg/jour",
            frequency: "En 2-3 prises",
            timesPerDay: 3,
            duration: "Selon prurit",
            maxDailyDoseAbsolute: 100,
            notes: "Si prurit important",
          },
        ],
        nonMedical: [
          "Ongles courts",
          "Douche quotidienne",
          "Pas de talc, pas de pommades grasses",
          "Éviction scolaire jusqu'à croûtation complète",
          "PAS D'AINS, PAS de corticoïdes",
        ],
        redFlags: [
          "Surinfection cutanée importante",
          "Fièvre > 38,5 °C persistante",
          "Troubles neuro (céphalée, vomissements, ataxie)",
          "Détresse respiratoire (varicelle pulmonaire)",
        ],
      },
      {
        id: "gingivo-stomatite",
        name: "Gingivo-stomatite herpétique",
        ageRange: "6 mois - 5 ans",
        summary: "Douleur intense, refus alimentaire. Aciclovir si vu < 72 h.",
        medications: [
          {
            dci: "Paracétamol",
            brandNames: ["Doliprane®"],
            forms: [{ type: "Suspension 2,4 %", concentrationMgPerMl: 24 }],
            posologyPerKg: 15,
            posologyUnit: "mg/kg/prise",
            frequency: "Toutes les 6 h",
            timesPerDay: 4,
            maxDailyDosePerKg: 60,
            duration: "Le temps de la douleur",
          },
          {
            dci: "Aciclovir",
            brandNames: ["Zovirax®"],
            forms: [{ type: "Suspension", concentration: "200 mg/5 mL", concentrationMgPerMl: 40 }],
            fixedDoses: [
              { label: "> 2 ans", dose: "200 mg × 5 / j" },
              { label: "< 2 ans", dose: "20 mg/kg/prise (max 200 mg) × 5 / j" },
            ],
            duration: "5 à 7 jours",
            notes: "Uniquement si pris dans les 72 h",
          },
        ],
        nonMedical: [
          "Hydratation +++ (eau, bouillon)",
          "Alimentation froide, molle (yaourt, glace, compote)",
          "Éviter aliments acides",
          "Hygiène buccale douce",
        ],
        redFlags: [
          "Refus total de boire → risque déshydratation",
          "Extension péri-orale",
          "Terrain immunodéprimé",
        ],
      },
    ],
  },

  // ============================================================
  // 5. ALLERGOLOGIE
  // ============================================================
  {
    id: "allergologie",
    name: "Allergologie",
    icon: "🤧",
    color: "#8B5CF6",
    bgClass: "bg-violet-500",
    textClass: "text-violet-600 dark:text-violet-400",
    borderClass: "border-violet-500",
    description: "Rhinite, urticaire, eczéma, anaphylaxie",
    pathologies: [
      {
        id: "rhinite-allergique",
        name: "Rhinite allergique",
        ageRange: "> 2 ans",
        summary: "Antihistaminique oral ± corticoïde nasal. Lavage nasal.",
        medications: [
          {
            dci: "Cétirizine",
            brandNames: ["Zyrtec®", "Cétirizine Biogaran®"],
            firstLine: true,
            forms: [
              { type: "Solution buvable", concentration: "10 mg/mL en gouttes", note: "1 goutte = 0,5 mg" },
              { type: "Comprimé 10 mg" },
            ],
            fixedDoses: [
              { label: "2 - 6 ans", dose: "2,5 mg × 2 / j ou 5 mg × 1 / j" },
              { label: "> 6 ans", dose: "10 mg / j en 1 prise" },
            ],
            duration: "Saisonnier ou continu selon symptômes",
            warnings: ["Somnolence possible (mais minime)"],
          },
          {
            dci: "Desloratadine",
            brandNames: ["Aerius®"],
            forms: [{ type: "Sirop 0,5 mg/mL" }],
            fixedDoses: [
              { label: "1 - 5 ans", dose: "1,25 mg / j (2,5 mL)" },
              { label: "6 - 11 ans", dose: "2,5 mg / j (5 mL)" },
              { label: "> 12 ans", dose: "5 mg / j" },
            ],
            duration: "Selon symptômes",
          },
          {
            dci: "Mométasone",
            brandNames: ["Nasonex®"],
            forms: [{ type: "Spray nasal 50 µg/pulv" }],
            fixedDoses: [{ label: "> 6 ans", dose: "1 pulvérisation / narine / j" }],
            duration: "Selon symptômes",
          },
        ],
        nonMedical: [
          "Lavage nasal au sérum physiologique",
          "Éviction de l'allergène si possible",
          "Aération des chambres",
          "Housse anti-acariens",
        ],
        redFlags: ["Asthme associé non contrôlé", "Échec après 2-4 semaines → bilan allergo"],
      },
      {
        id: "urticaire",
        name: "Urticaire aiguë",
        ageRange: "Tout âge",
        summary: "Antihistaminique en 1ère intention. Pas de corticoïdes en routine.",
        medications: [
          {
            dci: "Cétirizine",
            brandNames: ["Zyrtec®"],
            firstLine: true,
            forms: [{ type: "Solution buvable / Cp 10 mg" }],
            fixedDoses: [
              { label: "2 - 6 ans", dose: "2,5 mg × 2 / j (doublement possible si sévère)" },
              { label: "> 6 ans", dose: "10 mg / j (jusqu'à 20 mg si sévère)" },
            ],
            duration: "5 à 7 jours",
          },
        ],
        redFlags: [
          "Œdème de Quincke (visage, lèvres, langue) → urgence",
          "Dyspnée, dysphonie → adrénaline + 15",
          "Hypotension, malaise → SAMU",
        ],
      },
      {
        id: "anaphylaxie-trousse",
        name: "Trousse d'urgence (allergie alimentaire)",
        ageRange: "Tout âge",
        summary: "Adrénaline auto-injectable + plan d'action personnalisé (PAI).",
        medications: [
          {
            dci: "Adrénaline auto-injecteur",
            brandNames: ["Anapen®", "EpiPen®", "Jext®", "Emerade®"],
            forms: [{ type: "Stylo auto-injecteur" }],
            fixedDoses: [
              { label: "15 - 30 kg", dose: "150 µg (Junior)" },
              { label: "> 30 kg", dose: "300 µg" },
            ],
            duration: "À renouveler après 5-10 min si nécessaire",
            warnings: ["Face antéro-latérale de cuisse - à travers les vêtements si besoin"],
          },
          {
            dci: "Cétirizine",
            brandNames: ["Zyrtec®"],
            forms: [{ type: "Cp / sol. buvable" }],
            fixedDoses: [{ label: "Doses selon âge", dose: "Voir rhinite allergique" }],
            duration: "À la demande",
          },
          {
            dci: "Bétaméthasone",
            brandNames: ["Célestène® gouttes"],
            forms: [{ type: "Solution buvable" }],
            fixedDoses: [{ label: "Tout âge", dose: "10 gouttes / kg en dose unique" }],
            duration: "Dose unique en cas d'urgence",
          },
          {
            dci: "Salbutamol",
            brandNames: ["Ventoline®"],
            forms: [{ type: "Aérosol-doseur" }],
            fixedDoses: [{ label: "Crise", dose: "Selon protocole asthme" }],
          },
        ],
        nonMedical: [
          "PAI à l'école obligatoire",
          "Carte d'allergique",
          "Formation des parents et de l'enfant",
          "Vérification des dates de péremption",
        ],
        redFlags: ["TOUTE réaction systémique → adrénaline IM + 15"],
      },
      {
        id: "dermatite-atopique",
        name: "Dermatite atopique / Eczéma",
        ageRange: "Tout âge",
        summary: "Émollients quotidiens +++ et dermocorticoïdes sur les poussées.",
        medications: [
          {
            dci: "Émollients",
            brandNames: ["Dexeryl®", "Lipikar AP+®", "Xéracalm®", "Atoderm®"],
            firstLine: true,
            forms: [{ type: "Crème / Baume" }],
            fixedDoses: [{ label: "Application", dose: "1 à 2 / j sur tout le corps - quantité généreuse" }],
            duration: "À VIE",
          },
          {
            dci: "Désonide (DC modéré)",
            brandNames: ["Tridésonit®", "Locapred®"],
            forms: [{ type: "Crème 0,1 %" }],
            fixedDoses: [{ label: "Visage, plis, < 2 ans", dose: "1 application / j" }],
            duration: "Jusqu'à disparition (puis arrêt brutal possible)",
            warnings: ["Règle de l'unité phalangette"],
          },
          {
            dci: "Bétaméthasone (DC fort)",
            brandNames: ["Diprosone®", "Betneval®"],
            forms: [{ type: "Crème 0,05 %" }],
            fixedDoses: [{ label: "Corps, > 2 ans", dose: "1 application / j" }],
            duration: "7 à 14 jours par poussée",
          },
        ],
        nonMedical: [
          "Bain court tiède (5 min, < 35 °C)",
          "Savon surgras / syndet",
          "Émollient dans les 3 min après la sortie du bain",
          "Coton (pas de laine ni synthétique au contact)",
          "Éviter les températures excessives",
          "PAS d'éviction alimentaire sans bilan",
        ],
        redFlags: [
          "Surinfection (impétigo) → ATB",
          "Eczéma herpéticum (vésicules diffuses, fièvre) → urgence",
          "Cassure pondérale → bilan",
        ],
      },
    ],
  },

  // ============================================================
  // 6. DERMATOLOGIE
  // ============================================================
  {
    id: "dermatologie",
    name: "Dermatologie",
    icon: "🧴",
    color: "#EAB308",
    bgClass: "bg-yellow-500",
    textClass: "text-yellow-600 dark:text-yellow-400",
    borderClass: "border-yellow-500",
    description: "Mycoses, molluscum, poux, gale, muguet...",
    pathologies: [
      {
        id: "mycose-cutanee",
        name: "Mycose cutanée (dermatophytie)",
        ageRange: "Tout âge",
        summary: "Antifongique local 2-4 semaines. Griséofulvine PO si teigne.",
        medications: [
          {
            dci: "Éconazole",
            brandNames: ["Pévaryl®"],
            firstLine: true,
            forms: [{ type: "Crème 1 %" }],
            fixedDoses: [{ label: "Application", dose: "× 2 / j" }],
            duration: "2 à 4 semaines",
          },
          {
            dci: "Ciclopirox",
            brandNames: ["Mycoster®"],
            forms: [{ type: "Crème 1 %" }],
            fixedDoses: [{ label: "Application", dose: "× 2 / j" }],
            duration: "2 à 4 semaines",
          },
        ],
        alternatives: [
          {
            title: "Teigne du cuir chevelu",
            meds: [
              {
                dci: "Griséofulvine",
                brandNames: ["Griséofulvine®"],
                forms: [{ type: "Cp 250 / 500 mg" }],
                posologyDailyPerKg: 20,
                posologyUnit: "mg/kg/jour",
                frequency: "En 1 prise au repas (gras)",
                timesPerDay: 1,
                duration: "6 à 8 semaines",
                timing: "Au repas le plus gras",
                warnings: ["+ Antifongique local", "Bilan hépatique si prolongé"],
              },
            ],
          },
        ],
        nonMedical: [
          "Hygiène : bien sécher les plis",
          "Pas de partage de linge",
          "Traiter les animaux domestiques si suspectés",
        ],
      },
      {
        id: "molluscum",
        name: "Molluscum contagiosum",
        ageRange: "Tout âge",
        summary: "Résolution spontanée en 6-18 mois. Abstention possible.",
        medications: [
          {
            dci: "Hydroxyde de potassium",
            brandNames: ["Molusderm®", "MolutrexS®"],
            forms: [{ type: "Solution" }],
            fixedDoses: [{ label: "Application", dose: "1 à 2 / j sur chaque lésion" }],
            duration: "Jusqu'à inflammation puis arrêt",
          },
        ],
        nonMedical: [
          "Pas de partage de serviettes",
          "Pas de grattage",
          "Curetage par dermatologue si nombreux ou gêne",
          "Activités sportives autorisées",
        ],
      },
      {
        id: "verrues",
        name: "Verrues",
        ageRange: "Tout âge",
        summary: "Traitement long. Cryothérapie si échec.",
        medications: [
          {
            dci: "Acide salicylique + Acide lactique",
            brandNames: ["Duofilm®", "Kerafilm®"],
            forms: [{ type: "Solution filmogène" }],
            fixedDoses: [{ label: "Application", dose: "1 / j sous occlusion (pansement)" }],
            duration: "Plusieurs semaines à mois",
            warnings: ["Protéger la peau saine périphérique"],
          },
        ],
        nonMedical: [
          "Limage à la pierre ponce avant l'application",
          "Cryothérapie (azote liquide) en consultation si échec",
        ],
      },
      {
        id: "pediculose",
        name: "Pédiculose (poux)",
        ageRange: "Tout âge",
        summary: "Diméticone + peigne fin. Renouveler à J7-10.",
        medications: [
          {
            dci: "Diméticone",
            brandNames: ["Pouxit®", "Nyda®"],
            firstLine: true,
            forms: [{ type: "Lotion / Spray" }],
            fixedDoses: [{ label: "Application", dose: "Selon notice, laisser poser - À renouveler à J7-J10" }],
            duration: "2 applications espacées de 7-10 j",
          },
        ],
        nonMedical: [
          "Peigne fin métallique TOUS LES 2 JOURS pendant 2 semaines",
          "Examiner et traiter TOUTE la fratrie atteinte",
          "Lavage du linge à 60 °C ou enfermé 72 h dans un sac",
          "Lavage des bonnets, brosses, peluches",
          "PAS d'éviction scolaire systématique",
        ],
      },
      {
        id: "gale",
        name: "Gale",
        ageRange: "Tout âge",
        summary: "Traitement de TOUTE la famille + linge + environnement. Renouveler à J14.",
        medications: [
          {
            dci: "Ivermectine",
            brandNames: ["Stromectol®"],
            firstLine: true,
            forms: [{ type: "Cp 3 mg" }],
            fixedDoses: [{ label: "> 15 kg", dose: "200 µg/kg PO en prise unique à jeun - À renouveler à J14" }],
            duration: "2 prises (J0 et J14)",
            timing: "À jeun (2 h avant ou après le repas)",
            minWeight: 15,
          },
          {
            dci: "Perméthrine 5 %",
            brandNames: ["Topiscab®"],
            forms: [{ type: "Crème" }],
            fixedDoses: [{ label: "Application", dose: "1 application sur tout le corps, laisser 8-12 h, rincer - Renouveler à J7" }],
            duration: "2 applications (J0 et J7)",
          },
        ],
        nonMedical: [
          "Traiter TOUS les contacts (famille, partenaire)",
          "Traiter le linge et la literie : lavage 60 °C OU enfermer 72 h dans un sac plastique",
          "Émollients après le traitement (prurit persiste 2-4 semaines)",
          "Ongles courts",
        ],
        redFlags: [
          "Échec → suspicion gale profuse / hyperkératosique",
          "Surinfection cutanée",
        ],
      },
      {
        id: "muguet",
        name: "Muguet buccal (candidose)",
        ageRange: "Nourrisson surtout",
        summary: "Antifongique local. Stériliser tétines et sucettes.",
        medications: [
          {
            dci: "Miconazole gel buccal",
            brandNames: ["Daktarin® gel buccal"],
            firstLine: true,
            forms: [{ type: "Gel buccal 2 %" }],
            fixedDoses: [{ label: "Posologie", dose: "¼ cuillère mesure × 4 / j après les repas" }],
            duration: "7 à 14 jours",
            minAge: "≥ 4 mois",
            contraindications: ["< 4 mois (risque fausse route)"],
          },
        ],
        alternatives: [
          {
            title: "Si < 4 mois ou intolérance",
            meds: [
              {
                dci: "Nystatine",
                brandNames: ["Mycostatine®"],
                forms: [{ type: "Suspension" }],
                fixedDoses: [{ label: "Posologie", dose: "1 à 2 mL × 4 / j en badigeonnage" }],
                duration: "14 jours",
              },
            ],
          },
        ],
        nonMedical: [
          "Stériliser tétines, sucettes, anneaux",
          "Si allaitement : traiter les mamelons (Daktarin gel ou éconazole)",
          "Sécher la bouche avant l'application",
        ],
      },
    ],
  },

  // ============================================================
  // 7. OPHTALMOLOGIE
  // ============================================================
  {
    id: "ophtalmologie",
    name: "Ophtalmologie",
    icon: "👁️",
    color: "#EC4899",
    bgClass: "bg-pink-500",
    textClass: "text-pink-600 dark:text-pink-400",
    borderClass: "border-pink-500",
    description: "Conjonctivite, canal lacrymal, orgelet",
    pathologies: [
      {
        id: "conjonctivite-virale",
        name: "Conjonctivite virale",
        ageRange: "Tout âge",
        summary: "Pas d'antibiotique. Lavage + antiseptique.",
        medications: [
          {
            dci: "Sérum physiologique",
            brandNames: ["Dosettes 5 mL"],
            forms: [{ type: "Dosette" }],
            fixedDoses: [{ label: "Lavage", dose: "× 6 à 8 / j" }],
            duration: "7 j",
          },
          {
            dci: "Picloxydine",
            brandNames: ["Vitabact®"],
            forms: [{ type: "Collyre 0,05 %" }],
            fixedDoses: [{ label: "Posologie", dose: "1 goutte × 4 / j" }],
            duration: "7 jours",
          },
        ],
        nonMedical: [
          "Hygiène des mains +++",
          "Linge personnel, mouchoirs jetables",
          "Pas de port de lentilles",
        ],
      },
      {
        id: "canal-lacrymal",
        name: "Obstruction du canal lacrymal",
        ageRange: "Nourrisson",
        summary: "Massage du sac lacrymal. Sondage si persistance > 6-9 mois.",
        medications: [
          {
            dci: "Sérum physiologique",
            brandNames: ["Dosettes"],
            forms: [{ type: "Dosette" }],
            fixedDoses: [{ label: "Lavage", dose: "× 4 à 6 / j" }],
            duration: "Selon évolution",
          },
          {
            dci: "Picloxydine (si surinfection)",
            brandNames: ["Vitabact®"],
            forms: [{ type: "Collyre" }],
            fixedDoses: [{ label: "Posologie", dose: "1 gtte × 4 / j × 7 j" }],
            duration: "7 j",
          },
        ],
        nonMedical: [
          "Massage du sac lacrymal × 4-6 / j (technique à expliquer)",
          "Avis ophtalmo si persistance > 9-12 mois → sondage",
        ],
      },
      {
        id: "orgelet",
        name: "Orgelet / Chalazion",
        ageRange: "Tout âge",
        summary: "Compresses tièdes + pommade ATB.",
        medications: [
          {
            dci: "Oxytétracycline + Dexaméthasone",
            brandNames: ["Sterdex®"],
            forms: [{ type: "Pommade ophtalmique unidose" }],
            fixedDoses: [{ label: "Application", dose: "× 2 / j en cul-de-sac conjonctival" }],
            duration: "7 jours",
          },
        ],
        nonMedical: [
          "Compresses tièdes × 4 / j (5 min)",
          "Massage doux dans l'axe",
          "Avis ophtalmo si persistance",
        ],
      },
    ],
  },

  // ============================================================
  // 8. VITAMINES
  // ============================================================
  {
    id: "vitamines",
    name: "Vitamines & Suppléments",
    icon: "💊",
    color: "#06B6D4",
    bgClass: "bg-cyan-500",
    textClass: "text-cyan-600 dark:text-cyan-400",
    borderClass: "border-cyan-500",
    description: "Vitamine D, K, fer, fluor",
    pathologies: [
      {
        id: "vitamine-d",
        name: "Vitamine D",
        ageRange: "0 - 18 ans",
        summary: "Supplémentation systématique chez tous les enfants.",
        medications: [
          {
            dci: "Cholécalciférol (D3)",
            brandNames: ["ZymaD®", "Adrigyl®", "Uvedose®"],
            firstLine: true,
            forms: [
              { type: "Gouttes ZymaD®", note: "300 UI/goutte" },
              { type: "Gouttes Adrigyl®", note: "333 UI/goutte" },
              { type: "Ampoule ZymaD® 80 000 UI" },
              { type: "Ampoule Uvedose® 100 000 UI" },
            ],
            fixedDoses: [
              { label: "Nourrisson allaité", dose: "1000 - 1200 UI/j (3-4 gouttes ZymaD)" },
              { label: "Nourrisson lait enrichi", dose: "600 - 800 UI/j (2-3 gouttes ZymaD)" },
              { label: "Enfant 2-18 ans", dose: "400-800 UI/j OU 80 000-100 000 UI / trimestre" },
            ],
            duration: "À VIE de novembre à mars (a minima)",
          },
        ],
        nonMedical: ["Exposition solaire raisonnable", "Alimentation variée (poissons gras)"],
      },
      {
        id: "vitamine-k",
        name: "Vitamine K (nouveau-né)",
        ageRange: "Nouveau-né",
        summary: "Prévention de la maladie hémorragique du nouveau-né.",
        medications: [
          {
            dci: "Phytoménadione",
            brandNames: ["Vitamine K1 Roche®"],
            forms: [{ type: "Solution buvable / injectable 2 mg / 0,2 mL" }],
            fixedDoses: [
              { label: "Allaitement maternel exclusif", dose: "2 mg PO à la naissance, J4-J7, et 1 mois" },
              { label: "Lait artificiel", dose: "2 mg PO à la naissance et J4-J7 uniquement" },
            ],
            duration: "Selon mode d'alimentation",
          },
        ],
      },
      {
        id: "fer",
        name: "Fer (carence martiale)",
        ageRange: "Tout âge",
        summary: "Fer ferreux PO. Durée 3-6 mois (3 mois après normalisation).",
        medications: [
          {
            dci: "Fer ferreux",
            brandNames: ["Ferrostrane®", "Tardyferon®"],
            forms: [{ type: "Sirop Ferrostrane® 0,68 mg/mL" }],
            posologyDailyPerKg: 7,
            posologyUnit: "mg/kg/jour de fer élément (5-10)",
            frequency: "En 2-3 prises",
            timesPerDay: 3,
            duration: "3 à 6 mois (3 mois après normalisation)",
            timing: "À jeun, ou avec vitamine C, JAMAIS avec lait/thé",
            warnings: ["Selles noires (normal)", "Constipation possible"],
          },
        ],
        nonMedical: [
          "Régime riche en fer (viande rouge, légumineuses)",
          "Vitamine C en parallèle (jus d'orange)",
          "Éviter le thé, le calcium au moment de la prise",
          "Contrôle NFS à 1 mois puis à 3 mois",
        ],
      },
      {
        id: "fluor",
        name: "Fluor",
        ageRange: "Tout âge",
        summary: "Dentifrice fluoré adapté à l'âge. Supplémentation systémique non systématique.",
        medications: [
          {
            dci: "Fluor topique (dentifrice)",
            brandNames: ["Dentifrice fluoré"],
            forms: [{ type: "Dentifrice" }],
            fixedDoses: [
              { label: "< 3 ans", dose: "Dentifrice 1000 ppm - dose grain de riz" },
              { label: "3 - 6 ans", dose: "Dentifrice 1000-1500 ppm - dose petit pois" },
              { label: "> 6 ans", dose: "Dentifrice ≥ 1450 ppm - 1-2 cm" },
            ],
            duration: "À VIE",
          },
        ],
        nonMedical: ["Brossage × 2 / j", "Avis dentiste si risque carieux pour supplémentation orale"],
      },
    ],
  },

  // ============================================================
  // 9. NEUROLOGIE
  // ============================================================
  {
    id: "neurologie",
    name: "Neurologie",
    icon: "🧠",
    color: "#A855F7",
    bgClass: "bg-purple-500",
    textClass: "text-purple-600 dark:text-purple-400",
    borderClass: "border-purple-500",
    description: "Convulsions fébriles, migraine",
    pathologies: [
      {
        id: "convulsions-febriles",
        name: "Convulsions fébriles (au domicile)",
        ageRange: "6 mois - 5 ans",
        summary: "PLS, ne rien dans la bouche. Diazépam IR si > 5 min.",
        medications: [
          {
            dci: "Diazépam intra-rectal",
            brandNames: ["Valium® intra-rectal"],
            forms: [{ type: "Solution rectale 5 / 10 mg" }],
            posologyPerKg: 0.5,
            posologyUnit: "mg/kg en intra-rectal",
            maxDailyDoseAbsolute: 10,
            duration: "Dose unique - À renouveler 1 fois après 5 min si persistance",
            warnings: ["Si crise > 5 min", "Surveillance respiratoire"],
          },
          {
            dci: "Paracétamol",
            brandNames: ["Doliprane®"],
            forms: [{ type: "Suspension 2,4 %", concentrationMgPerMl: 24 }],
            posologyPerKg: 15,
            posologyUnit: "mg/kg/prise",
            frequency: "Toutes les 6 h",
            timesPerDay: 4,
            maxDailyDosePerKg: 60,
            duration: "Si fièvre - confort uniquement",
            notes: "Aucune preuve de prévention de récidive",
          },
        ],
        nonMedical: [
          "PLS (Position Latérale de Sécurité)",
          "Ne rien mettre dans la bouche",
          "Noter l'heure de début et la durée",
          "Découvrir l'enfant",
          "1er épisode → consultation aux urgences SYSTÉMATIQUE",
        ],
        redFlags: [
          "Crise > 15 min → SAMU",
          "Convulsion focale → SAMU",
          "Récidive dans les 24 h → urgences",
          "État post-critique anormalement long",
        ],
      },
      {
        id: "migraine",
        name: "Migraine de l'enfant",
        ageRange: "> 5 ans",
        summary: "Ibuprofène en 1ère intention dès le début de la crise.",
        medications: [
          {
            dci: "Ibuprofène",
            brandNames: ["Advil®", "Nureflex®"],
            firstLine: true,
            forms: [{ type: "Suspension 2 %", concentrationMgPerMl: 20 }],
            posologyPerKg: 10,
            posologyUnit: "mg/kg/prise",
            frequency: "Toutes les 8 h si nécessaire",
            timesPerDay: 3,
            maxDailyDosePerKg: 30,
            maxDailyDoseAbsolute: 1200,
            duration: "1 à 2 jours",
            timing: "Pendant le repas",
          },
          {
            dci: "Paracétamol",
            brandNames: ["Doliprane®"],
            forms: [{ type: "Suspension 2,4 %", concentrationMgPerMl: 24 }],
            posologyPerKg: 15,
            posologyUnit: "mg/kg/prise",
            frequency: "Toutes les 6 h",
            timesPerDay: 4,
            maxDailyDosePerKg: 60,
            duration: "Si CI à l'ibuprofène",
          },
        ],
        nonMedical: [
          "Repos au calme, dans le noir",
          "Sommeil",
          "Sucre rapide possible",
          "Tenir un agenda des crises (déclencheurs)",
          "Hygiène de vie : sommeil, hydratation, repas réguliers",
        ],
        redFlags: [
          "Céphalée brutale en coup de tonnerre → urgences",
          "Signes neuro focaux",
          "Fièvre, raideur méningée",
          "Migraines fréquentes (≥ 2/sem) → avis neuropédiatrique",
        ],
      },
    ],
  },

  // ============================================================
  // 10. URGENCES
  // ============================================================
  {
    id: "urgences",
    name: "Urgences",
    icon: "🆘",
    color: "#DC2626",
    bgClass: "bg-red-600",
    textClass: "text-red-700 dark:text-red-400",
    borderClass: "border-red-600",
    description: "Anaphylaxie, déshydratation, asthme grave",
    pathologies: [
      {
        id: "anaphylaxie",
        name: "Choc anaphylactique",
        ageRange: "Tout âge",
        summary: "ADRÉNALINE IM IMMÉDIATEMENT + appel 15.",
        medications: [
          {
            dci: "Adrénaline IM",
            brandNames: ["Anapen®", "EpiPen®", "Jext®"],
            firstLine: true,
            forms: [{ type: "Auto-injecteur" }],
            fixedDoses: [
              { label: "< 6 ans (15-30 kg)", dose: "0,15 mg IM (Junior)" },
              { label: "6 - 12 ans", dose: "0,3 mg IM" },
              { label: "> 12 ans", dose: "0,3 - 0,5 mg IM" },
            ],
            duration: "À renouveler à 5-10 min si pas d'amélioration",
            timing: "Face antéro-latérale de cuisse - À TRAVERS les vêtements si besoin",
            warnings: ["NE JAMAIS RETARDER l'adrénaline"],
          },
        ],
        nonMedical: [
          "🆘 APPEL 15 / SAMU IMMÉDIAT",
          "Position allongée, jambes surélevées",
          "Si dyspnée : position assise",
          "Si vomissement / inconscience : PLS",
          "O2 si disponible",
          "Surveillance continue",
        ],
        redFlags: [
          "TOUTE réaction systémique (≥ 2 organes) = anaphylaxie",
          "Hypotension, tachycardie",
          "Bronchospasme, dysphonie, stridor",
          "Surveillance hospitalière 6-24 h obligatoire (réaction biphasique)",
        ],
      },
      {
        id: "deshydratation",
        name: "Déshydratation aiguë",
        ageRange: "Tout âge",
        summary: "Évaluer le degré (perte de poids %). Hospitalisation si ≥ 5 %.",
        medications: [
          {
            dci: "SRO",
            brandNames: ["Adiaril®", "Fanolyte®"],
            firstLine: true,
            forms: [{ type: "Sachet à diluer dans 200 mL d'eau" }],
            fixedDoses: [
              { label: "Légère < 5 %", dose: "50 mL/kg sur 4 h" },
              { label: "Modérée 5-9 %", dose: "100 mL/kg sur 4 h - SNG si refus" },
              { label: "Sévère ≥ 10 %", dose: "Réhydratation IV en milieu hospitalier" },
            ],
            duration: "Jusqu'à reprise de poids",
            warnings: ["Petites quantités fréquentes (5 mL toutes les 5 min si vomissements)"],
          },
          {
            dci: "NaCl 0,9 % (hospitalier)",
            brandNames: ["NaCl 0,9 %"],
            forms: [{ type: "IV" }],
            fixedDoses: [{ label: "Choc / Sévère", dose: "20 mL/kg en bolus IV - À renouveler si besoin" }],
            duration: "Jusqu'à stabilisation hémodynamique",
          },
        ],
        nonMedical: [
          "Pesée +++",
          "Signes cliniques : pli cutané, fontanelle, yeux creux, muqueuses, conscience",
          "Diurèse",
          "Évaluer la perte digestive en cours",
        ],
        redFlags: [
          "Perte de poids ≥ 10 %",
          "Choc (TRC > 3s, marbrures, hypotension) → SAMU",
          "Troubles de la conscience",
          "Refus total de boire, vomissements incoercibles",
          "Âge < 3 mois",
        ],
      },
      {
        id: "asthme-grave",
        name: "Asthme aigu grave",
        ageRange: "Tout âge",
        summary: "Salbutamol nébulisé + corticoïdes + O2 + APPEL 15.",
        medications: [
          {
            dci: "Salbutamol nébulisé",
            brandNames: ["Ventoline® unidose"],
            forms: [{ type: "Solution pour nébulisation 1,25 / 2,5 / 5 mg" }],
            fixedDoses: [
              { label: "< 16 kg", dose: "2,5 mg en nébulisation × 3 sur 1 h" },
              { label: "≥ 16 kg", dose: "5 mg en nébulisation × 3 sur 1 h" },
            ],
            duration: "Jusqu'à amélioration, sous O2 6 L/min",
          },
          {
            dci: "Bétaméthasone",
            brandNames: ["Célestène® gouttes"],
            forms: [{ type: "Solution buvable" }],
            fixedDoses: [{ label: "Tout âge", dose: "10 gouttes / kg / j en 1 prise × 3-5 j" }],
            duration: "3 à 5 jours",
          },
        ],
        nonMedical: [
          "🆘 APPEL 15",
          "Position assise",
          "O2 pour SpO2 > 94 %",
          "Surveillance FR, SpO2, FC, conscience",
          "Voie d'abord",
        ],
        redFlags: [
          "Cyanose, troubles de la parole, sueurs, agitation",
          "FR > 30/min ou bradypnée",
          "SpO2 < 92 %",
          "Silence auscultatoire",
          "Bradycardie (épuisement) → ARRÊT IMMINENT",
        ],
      },
    ],
  },
];

// Helper pour trouver pathologie par id
export function findPathology(catId: string, pathId: string) {
  const cat = CATEGORIES.find((c) => c.id === catId);
  if (!cat) return null;
  const path = cat.pathologies.find((p) => p.id === pathId);
  if (!path) return null;
  return { category: cat, pathology: path };
}

// Helper pour la recherche globale
export type SearchResult = {
  categoryId: string;
  pathologyId: string;
  category: Category;
  pathology: Pathology;
  matchType: "pathology" | "medication";
  matchText: string;
};

export function searchAll(query: string): SearchResult[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase().trim();
  const results: SearchResult[] = [];
  for (const cat of CATEGORIES) {
    for (const path of cat.pathologies) {
      if (
        path.name.toLowerCase().includes(q) ||
        path.summary.toLowerCase().includes(q) ||
        cat.name.toLowerCase().includes(q)
      ) {
        results.push({
          categoryId: cat.id,
          pathologyId: path.id,
          category: cat,
          pathology: path,
          matchType: "pathology",
          matchText: path.name,
        });
        continue;
      }
      for (const med of path.medications) {
        const matched =
          med.dci.toLowerCase().includes(q) ||
          med.brandNames.some((b) => b.toLowerCase().includes(q));
        if (matched) {
          results.push({
            categoryId: cat.id,
            pathologyId: path.id,
            category: cat,
            pathology: path,
            matchType: "medication",
            matchText: `${med.dci} (${med.brandNames[0]})`,
          });
          break;
        }
      }
    }
  }
  return results;
}
