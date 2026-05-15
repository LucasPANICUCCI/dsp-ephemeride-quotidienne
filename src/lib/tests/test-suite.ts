// ─────────────────────────────────────────────────────────────────────────────
// DSP – Éphéméride Quotidienne · test-suite.ts
// Suite de tests complets du moteur de génération
// ─────────────────────────────────────────────────────────────────────────────

import type { TestResult } from '../core/types';
import {
  generateEphemeris,
  buildDayMetadata,
  generateAllEphemerides,
  getTodayDayNumber,
} from '../core/ephemeris-engine';
import {
  getCycleForDay,
  getDayInPhase,
  getLunarPhase,
  getZodiacSign,
  formatDateFr,
  getDateForDay,
  getDayNumberForDate,
  TOTAL_DAYS,
  START_DATE,
  END_DATE,
} from '../core/cycles';

// ─── Utilitaires de test ──────────────────────────────────────────────────────

function assert(condition: boolean, message: string): TestResult {
  return { name: message, passed: condition, message: condition ? 'OK' : `ÉCHEC: ${message}` };
}

function assertEqual<T>(a: T, b: T, label: string): TestResult {
  const passed = a === b;
  return {
    name: label,
    passed,
    message: passed ? `OK: ${label}` : `ÉCHEC: attendu "${b}", reçu "${a}"`,
  };
}

function run(label: string, fn: () => void): TestResult {
  const start = Date.now();
  try {
    fn();
    return { name: label, passed: true, message: 'OK', duration: Date.now() - start };
  } catch (err) {
    return {
      name: label,
      passed: false,
      message: `ERREUR: ${err instanceof Error ? err.message : String(err)}`,
      duration: Date.now() - start,
    };
  }
}

// ─── Tests des cycles ─────────────────────────────────────────────────────────

function testCycles(): TestResult[] {
  const results: TestResult[] = [];

  results.push(assertEqual(TOTAL_DAYS, 116, 'TOTAL_DAYS = 116'));

  results.push(run('Cycle du jour 1 est Fondation', () => {
    const c = getCycleForDay(1);
    if (c.name !== 'Fondation') throw new Error(`Attendu Fondation, reçu ${c.name}`);
  }));

  results.push(run('Cycle du jour 20 est Fondation', () => {
    const c = getCycleForDay(20);
    if (c.name !== 'Fondation') throw new Error(`Reçu ${c.name}`);
  }));

  results.push(run('Cycle du jour 21 est Expansion', () => {
    const c = getCycleForDay(21);
    if (c.name !== 'Expansion') throw new Error(`Reçu ${c.name}`);
  }));

  results.push(run('Cycle du jour 116 est Accomplissement', () => {
    const c = getCycleForDay(116);
    if (c.name !== 'Accomplissement') throw new Error(`Reçu ${c.name}`);
  }));

  results.push(run('getDayInPhase jour 1 = 1', () => {
    if (getDayInPhase(1) !== 1) throw new Error('Attendu 1');
  }));

  results.push(run('getDayInPhase jour 21 = 1', () => {
    if (getDayInPhase(21) !== 1) throw new Error('Attendu 1');
  }));

  results.push(run('getDayInPhase jour 25 = 5', () => {
    if (getDayInPhase(25) !== 5) throw new Error('Attendu 5');
  }));

  return results;
}

// ─── Tests des phases lunaires ───────────────────────────────────────────────

function testLunarPhases(): TestResult[] {
  const results: TestResult[] = [];

  results.push(run('Phase lunaire du jour 1 retourne un objet valide', () => {
    const lp = getLunarPhase(1);
    if (!lp.phase || !lp.emoji) throw new Error('Objet incomplet');
  }));

  results.push(run('Toutes les phases lunaires couvrent 116 jours sans erreur', () => {
    for (let i = 1; i <= 116; i++) {
      const lp = getLunarPhase(i);
      if (!lp.phase || !lp.emoji) throw new Error(`Jour ${i} : phase invalide`);
    }
  }));

  return results;
}

// ─── Tests du formatage de dates ─────────────────────────────────────────────

function testDateFormatting(): TestResult[] {
  const results: TestResult[] = [];

  results.push(run('Jour 1 = 15 mai 2026', () => {
    const d = getDateForDay(1);
    const formatted = formatDateFr(d);
    if (!formatted.includes('15') || !formatted.includes('mai') || !formatted.includes('2026')) {
      throw new Error(`Formattage incorrect: ${formatted}`);
    }
  }));

  results.push(run('getDayNumberForDate retourne null hors période', () => {
    const d = new Date('2025-01-01');
    if (getDayNumberForDate(d) !== null) throw new Error('Attendu null');
  }));

  results.push(run('getDayNumberForDate retourne 1 pour le 15 mai 2026', () => {
    const d = new Date('2026-05-15');
    const n = getDayNumberForDate(d);
    if (n !== 1) throw new Error(`Attendu 1, reçu ${n}`);
  }));

  results.push(run('getZodiacSign retourne Gémeaux pour juin', () => {
    const d = new Date('2026-06-15');
    const z = getZodiacSign(d);
    if (z.sign !== 'Gémeaux') throw new Error(`Reçu ${z.sign}`);
  }));

  return results;
}

// ─── Tests du moteur de génération ──────────────────────────────────────────

function testEphemerisEngine(): TestResult[] {
  const results: TestResult[] = [];

  results.push(run('generateEphemeris jour 1 retourne un objet complet', () => {
    const e = generateEphemeris(1);
    if (!e.metadata || !e.content) throw new Error('Structure incomplète');
    if (!e.content.dynamique) throw new Error('dynamique manquante');
    if (!e.content.attention || e.content.attention.length < 3)
      throw new Error('attention insuffisante');
    if (!e.content.vigilance) throw new Error('vigilance manquante');
    if (!e.content.orientation) throw new Error('orientation manquante');
    if (!e.content.relationnel) throw new Error('relationnel manquant');
    if (!e.content.phraseJour) throw new Error('phraseJour manquante');
  }));

  results.push(run('generateEphemeris est déterministe', () => {
    const e1 = generateEphemeris(42, 42);
    const e2 = generateEphemeris(42, 42);
    if (e1.content.dynamique !== e2.content.dynamique)
      throw new Error('Résultat non déterministe');
  }));

  results.push(run('generateEphemeris varie selon le jour', () => {
    const e1 = generateEphemeris(1, 42);
    const e2 = generateEphemeris(2, 42);
    if (e1.content.dynamique === e2.content.dynamique &&
        e1.content.phraseJour === e2.content.phraseJour)
      throw new Error('Contenu identique pour deux jours différents');
  }));

  results.push(run('generateEphemeris lève une erreur hors bornes', () => {
    try {
      generateEphemeris(0);
      throw new Error('Aucune erreur levée pour jour 0');
    } catch (err) {
      if (err instanceof RangeError) return; // Attendu
      throw err;
    }
  }));

  results.push(run('generateEphemeris lève une erreur pour jour > 116', () => {
    try {
      generateEphemeris(117);
      throw new Error('Aucune erreur levée pour jour 117');
    } catch (err) {
      if (err instanceof RangeError) return;
      throw err;
    }
  }));

  results.push(run('buildDayMetadata jour 1 a les bonnes métadonnées', () => {
    const m = buildDayMetadata(1);
    if (m.dayNumber !== 1) throw new Error('dayNumber incorrect');
    if (m.phaseId !== 1) throw new Error('phaseId incorrect');
    if (m.phaseName !== 'Fondation') throw new Error('phaseName incorrect');
    if (m.dayInPhase !== 1) throw new Error('dayInPhase incorrect');
  }));

  return results;
}

// ─── Test de génération complète ─────────────────────────────────────────────

function testFullGeneration(): TestResult[] {
  const results: TestResult[] = [];

  results.push(run('generateAllEphemerides génère exactement 116 éphémérides', () => {
    const all = generateAllEphemerides(42);
    if (all.length !== 116) throw new Error(`Attendu 116, reçu ${all.length}`);
  }));

  results.push(run('Tous les 116 jours ont un contenu complet', () => {
    const all = generateAllEphemerides(42);
    for (const e of all) {
      if (!e.content.dynamique || !e.content.phraseJour) {
        throw new Error(`Jour ${e.metadata.dayNumber} : contenu incomplet`);
      }
    }
  }));

  results.push(run('Les numéros de jours sont consécutifs (1 à 116)', () => {
    const all = generateAllEphemerides(42);
    for (let i = 0; i < all.length; i++) {
      if (all[i].metadata.dayNumber !== i + 1) {
        throw new Error(`Index ${i} : attendu jour ${i + 1}, reçu ${all[i].metadata.dayNumber}`);
      }
    }
  }));

  return results;
}

// ─── Runner principal ─────────────────────────────────────────────────────────

function runAllTests(): void {
  console.log('\n╔══════════════════════════════════════════════════╗');
  console.log('║        DSP – Suite de tests complète              ║');
  console.log('╚══════════════════════════════════════════════════╝\n');

  const suites: Array<{ name: string; fn: () => TestResult[] }> = [
    { name: 'Cycles narratifs', fn: testCycles },
    { name: 'Phases lunaires', fn: testLunarPhases },
    { name: 'Formatage de dates', fn: testDateFormatting },
    { name: 'Moteur de génération', fn: testEphemerisEngine },
    { name: 'Génération complète (116 jours)', fn: testFullGeneration },
  ];

  let totalPassed = 0;
  let totalFailed = 0;

  for (const suite of suites) {
    console.log(`\n▶ ${suite.name}`);
    const results = suite.fn();
    for (const r of results) {
      const icon = r.passed ? '  ✅' : '  ❌';
      const duration = r.duration !== undefined ? ` (${r.duration}ms)` : '';
      console.log(`${icon} ${r.message}${duration}`);
      if (r.passed) totalPassed++;
      else totalFailed++;
    }
  }

  console.log('\n──────────────────────────────────────────────────');
  console.log(`Résultat : ${totalPassed} passés, ${totalFailed} échoués`);
  if (totalFailed === 0) {
    console.log('🎉 Tous les tests sont passés avec succès !\n');
  } else {
    console.log(`⚠️  ${totalFailed} test(s) en échec.\n`);
    process.exit(1);
  }
}

runAllTests();
