// ─────────────────────────────────────────────────────────────────────────────
// DSP – Éphéméride Quotidienne · types.ts
// Toutes les interfaces TypeScript du projet
// ─────────────────────────────────────────────────────────────────────────────

/** Phase narrative du cycle DSP (1 à 5) */
export type PhaseId = 1 | 2 | 3 | 4 | 5;

/** Nom de la phase narrative */
export type PhaseName =
  | 'Fondation'
  | 'Expansion'
  | 'Épreuve'
  | 'Intégration'
  | 'Accomplissement';

/** Phase lunaire simplifiée */
export type LunarPhase =
  | 'Nouvelle Lune'
  | 'Premier Croissant'
  | 'Premier Quartier'
  | 'Gibbeuse Croissante'
  | 'Pleine Lune'
  | 'Gibbeuse Décroissante'
  | 'Dernier Quartier'
  | 'Dernier Croissant';

/** Signe astrologique du Soleil */
export type ZodiacSign =
  | 'Taureau'
  | 'Gémeaux'
  | 'Cancer'
  | 'Lion'
  | 'Vierge';

/** Représentation d'un cycle narratif */
export interface NarrativeCycle {
  id: PhaseId;
  name: PhaseName;
  startDay: number;   // Numéro de jour dans la période (1-based)
  endDay: number;
  theme: string;      // Thème psychologique dominant
  color: string;      // Couleur CSS associée à la phase
  description: string;
}

/** Métadonnées astronomiques d'un jour */
export interface DayMetadata {
  dayNumber: number;           // Position dans la période (1-116)
  date: Date;
  formattedDate: string;       // Ex: "Vendredi 15 mai 2026"
  lunarPhase: LunarPhase;
  lunarEmoji: string;
  zodiacSign: ZodiacSign;
  zodiacEmoji: string;
  phaseId: PhaseId;
  phaseName: PhaseName;
  dayInPhase: number;          // Position dans la phase courante
  totalDaysInPhase: number;
}

/** Contenu d'une éphéméride quotidienne */
export interface EphemerisContent {
  dynamique: string;           // Dynamique dominante (climat psychologique)
  attention: string[];         // Ce qui mérite attention (3–5 points)
  vigilance: string;           // Risques / pièges du jour
  orientation: string;         // Action concrète
  relationnel: string;         // Posture dans les échanges
  phraseJour: string;          // Citation forte
}

/** Éphéméride complète pour un jour donné */
export interface DailyEphemeris {
  metadata: DayMetadata;
  content: EphemerisContent;
}

/** Options d'export */
export interface ExportOptions {
  format: 'pdf' | 'png' | 'html';
  filename?: string;
  quality?: number;            // Pour PNG : 1–3 (normal/haute/ultra)
}

/** Résultat d'un export */
export interface ExportResult {
  success: boolean;
  filename: string;
  format: ExportOptions['format'];
  error?: string;
}

/** Résultat d'un test unitaire */
export interface TestResult {
  name: string;
  passed: boolean;
  message: string;
  duration?: number;
}
