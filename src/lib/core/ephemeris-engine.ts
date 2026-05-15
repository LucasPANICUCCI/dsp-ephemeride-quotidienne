// ─────────────────────────────────────────────────────────────────────────────
// DSP – Éphéméride Quotidienne · ephemeris-engine.ts
// Moteur central de génération des éphémérides
// ─────────────────────────────────────────────────────────────────────────────

import type { DailyEphemeris, DayMetadata } from './types';
import {
  getCycleForDay,
  getDayInPhase,
  getLunarPhase,
  getZodiacSign,
  formatDateFr,
  getDateForDay,
  getDayNumberForDate,
  TOTAL_DAYS,
} from './cycles';
import { getTemplatesForPhase } from '../content/templates';

// ─── Utilitaire de pseudo-aléatoire déterministe ────────────────────────────

/**
 * Générateur pseudo-aléatoire déterministe (Mulberry32)
 * Même graine → même séquence → contenu reproductible
 */
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Sélectionne un élément d'un tableau via un index déterministe
 */
function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

/**
 * Sélectionne N éléments uniques d'un tableau
 */
function pickN<T>(arr: T[], n: number, rng: () => number): T[] {
  const shuffled = [...arr].sort(() => rng() - 0.5);
  return shuffled.slice(0, Math.min(n, arr.length));
}

// ─── Moteur principal ────────────────────────────────────────────────────────

/**
 * Génère les métadonnées d'un jour donné
 */
export function buildDayMetadata(dayNumber: number): DayMetadata {
  const date = getDateForDay(dayNumber);
  const cycle = getCycleForDay(dayNumber);
  const dayInPhase = getDayInPhase(dayNumber);
  const { phase: lunarPhase, emoji: lunarEmoji } = getLunarPhase(dayNumber);
  const { sign: zodiacSign, emoji: zodiacEmoji } = getZodiacSign(date);

  return {
    dayNumber,
    date,
    formattedDate: formatDateFr(date),
    lunarPhase,
    lunarEmoji,
    zodiacSign,
    zodiacEmoji,
    phaseId: cycle.id,
    phaseName: cycle.name,
    dayInPhase,
    totalDaysInPhase: cycle.endDay - cycle.startDay + 1,
  };
}

/**
 * Génère une éphéméride complète pour un numéro de jour
 * Le contenu est déterministe : même dayNumber → même résultat
 */
export function generateEphemeris(dayNumber: number, seed = 42): DailyEphemeris {
  if (dayNumber < 1 || dayNumber > TOTAL_DAYS) {
    throw new RangeError(
      `Numéro de jour invalide : ${dayNumber}. Attendu : 1–${TOTAL_DAYS}`
    );
  }

  const metadata = buildDayMetadata(dayNumber);
  const templates = getTemplatesForPhase(metadata.phaseId);

  // Graine unique par jour : garantit la cohérence inter-session
  const rng = seededRandom(seed * 1000 + dayNumber * 7919);

  const attentionCount = 3 + Math.floor(rng() * 3); // 3, 4 ou 5 points

  const content = {
    dynamique: pick(templates.dynamiques, rng),
    attention: pickN(templates.attentions, attentionCount, rng),
    vigilance: pick(templates.vigilances, rng),
    orientation: pick(templates.orientations, rng),
    relationnel: pick(templates.relationnels, rng),
    phraseJour: pick(templates.phrases, rng),
  };

  return { metadata, content };
}

/**
 * Génère toutes les éphémérides de la période (116 jours)
 */
export function generateAllEphemerides(seed = 42): DailyEphemeris[] {
  return Array.from({ length: TOTAL_DAYS }, (_, i) =>
    generateEphemeris(i + 1, seed)
  );
}

/**
 * Génère l'éphéméride d'aujourd'hui (si dans la période)
 * Retourne null si hors période
 */
export function generateTodayEphemeris(seed = 42): DailyEphemeris | null {
  const today = new Date();
  const dayNumber = getDayNumberForDate(today);
  if (dayNumber === null) return null;
  return generateEphemeris(dayNumber, seed);
}

/**
 * Retourne l'index (numéro de jour) d'aujourd'hui dans la période
 * Retourne null si hors période
 */
export function getTodayDayNumber(): number | null {
  return getDayNumberForDate(new Date());
}
