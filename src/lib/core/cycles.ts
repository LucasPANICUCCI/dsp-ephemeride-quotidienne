// ─────────────────────────────────────────────────────────────────────────────
// DSP – Éphéméride Quotidienne · cycles.ts
// Définition des 5 cycles narratifs sur 116 jours
// ─────────────────────────────────────────────────────────────────────────────

import type { NarrativeCycle, PhaseId, LunarPhase, ZodiacSign } from './types';

/** Date de début de la période */
export const START_DATE = new Date('2026-05-15T00:00:00');

/** Date de fin de la période */
export const END_DATE = new Date('2026-09-07T23:59:59');

/** Nombre total de jours dans la période */
export const TOTAL_DAYS = 116;

/**
 * Les 5 cycles narratifs du programme DSP
 * Chaque cycle représente une phase psychologique distincte
 * adaptée au parcours des étudiants en droit et jeunes juristes
 */
export const CYCLES: NarrativeCycle[] = [
  {
    id: 1,
    name: 'Fondation',
    startDay: 1,
    endDay: 20,
    theme: 'Ancrage et clarification des intentions',
    color: '#2D4A7A',  // Bleu nuit
    description:
      'Phase initiale de prise de conscience. Les bases se posent, '
      + 'les priorités s\'affirment. Période idéale pour établir ses '
      + 'rituels de travail et identifier ses ressources internes.',
  },
  {
    id: 2,
    name: 'Expansion',
    startDay: 21,
    endDay: 50,
    theme: 'Ouverture et exploration méthodique',
    color: '#6B8E6B',  // Vert sauge
    description:
      'Phase d\'élan et d\'ouverture. L\'énergie monte, les connexions '
      + 'se multiplient. Moment propice pour l\'apprentissage intensif, '
      + 'la curiosité et l\'élargissement des perspectives juridiques.',
  },
  {
    id: 3,
    name: 'Épreuve',
    startDay: 51,
    endDay: 75,
    theme: 'Résilience face à la complexité',
    color: '#8B7355',  // Terre / doré foncé
    description:
      'Phase de résistance et d\'approfondissement. La difficulté '
      + 'devient formative. Développement de la rigueur, de la '
      + 'persévérance et de la capacité à naviguer l\'incertitude.',
  },
  {
    id: 4,
    name: 'Intégration',
    startDay: 76,
    endDay: 100,
    theme: 'Synthèse et consolidation',
    color: '#B8860B',  // Doré
    description:
      'Phase de maturation et d\'assimilation. Les acquis se cristallisent, '
      + 'la vision se précise. Période de consolidation des compétences '
      + 'et de construction de l\'identité professionnelle.',
  },
  {
    id: 5,
    name: 'Accomplissement',
    startDay: 101,
    endDay: 116,
    theme: 'Expression et rayonnement',
    color: '#C8A96E',  // Doré clair
    description:
      'Phase finale de déploiement. Ce qui a été semé porte ses fruits. '
      + 'Moment de confiance, de clarté et d\'expression authentique '
      + 'de la compétence acquise.',
  },
];

/**
 * Retourne le cycle correspondant à un numéro de jour (1-based)
 */
export function getCycleForDay(dayNumber: number): NarrativeCycle {
  const cycle = CYCLES.find(
    (c) => dayNumber >= c.startDay && dayNumber <= c.endDay
  );
  if (!cycle) {
    // Fallback sur le dernier cycle si hors limites
    return CYCLES[CYCLES.length - 1];
  }
  return cycle;
}

/**
 * Retourne le numéro de jour dans la phase courante (1-based)
 */
export function getDayInPhase(dayNumber: number): number {
  const cycle = getCycleForDay(dayNumber);
  return dayNumber - cycle.startDay + 1;
}

/**
 * Calcule la phase lunaire approximative pour un jour donné
 * Basé sur un cycle lunaire de 29.53 jours
 * Référence : nouvelle lune du 15 mai 2026
 */
export function getLunarPhase(dayNumber: number): { phase: LunarPhase; emoji: string } {
  // Référence : la nouvelle lune tombe approximativement le jour 1
  const lunarCycle = 29.53;
  const dayInCycle = ((dayNumber - 1) % lunarCycle) / lunarCycle;

  if (dayInCycle < 0.03 || dayInCycle >= 0.97)
    return { phase: 'Nouvelle Lune', emoji: '🌑' };
  if (dayInCycle < 0.12)
    return { phase: 'Premier Croissant', emoji: '🌒' };
  if (dayInCycle < 0.25)
    return { phase: 'Premier Quartier', emoji: '🌓' };
  if (dayInCycle < 0.47)
    return { phase: 'Gibbeuse Croissante', emoji: '🌔' };
  if (dayInCycle < 0.53)
    return { phase: 'Pleine Lune', emoji: '🌕' };
  if (dayInCycle < 0.72)
    return { phase: 'Gibbeuse Décroissante', emoji: '🌖' };
  if (dayInCycle < 0.85)
    return { phase: 'Dernier Quartier', emoji: '🌗' };
  return { phase: 'Dernier Croissant', emoji: '🌘' };
}

/**
 * Retourne le signe zodiacal du Soleil pour un jour donné dans la période
 * Période : 15 mai → 7 septembre 2026
 */
export function getZodiacSign(date: Date): { sign: ZodiacSign; emoji: string } {
  const month = date.getMonth() + 1; // 1-based
  const day = date.getDate();

  // Taureau : 20 avril → 20 mai
  if (month === 5 && day <= 20) return { sign: 'Taureau', emoji: '♉' };
  // Gémeaux : 21 mai → 20 juin
  if (month === 5 || (month === 6 && day <= 20)) return { sign: 'Gémeaux', emoji: '♊' };
  // Cancer : 21 juin → 22 juillet
  if (month === 6 || (month === 7 && day <= 22)) return { sign: 'Cancer', emoji: '♋' };
  // Lion : 23 juillet → 22 août
  if (month === 7 || (month === 8 && day <= 22)) return { sign: 'Lion', emoji: '♌' };
  // Vierge : 23 août → 22 septembre
  return { sign: 'Vierge', emoji: '♍' };
}

/** Noms des jours en français */
const JOUR_NOMS = [
  'Dimanche', 'Lundi', 'Mardi', 'Mercredi',
  'Jeudi', 'Vendredi', 'Samedi',
];

/** Noms des mois en français */
const MOIS_NOMS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

/**
 * Formate une date en français long
 * Ex: "Vendredi 15 mai 2026"
 */
export function formatDateFr(date: Date): string {
  const jour = JOUR_NOMS[date.getDay()];
  const num = date.getDate();
  const mois = MOIS_NOMS[date.getMonth()];
  const annee = date.getFullYear();
  return `${jour} ${num} ${mois} ${annee}`;
}

/**
 * Retourne la date correspondant au numéro de jour (1-based)
 */
export function getDateForDay(dayNumber: number): Date {
  const date = new Date(START_DATE);
  date.setDate(date.getDate() + dayNumber - 1);
  return date;
}

/**
 * Retourne le numéro de jour pour une date donnée
 * Retourne null si hors période
 */
export function getDayNumberForDate(date: Date): number | null {
  const start = new Date(START_DATE);
  start.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  const diffMs = target.getTime() - start.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24)) + 1;
  if (diffDays < 1 || diffDays > TOTAL_DAYS) return null;
  return diffDays;
}
