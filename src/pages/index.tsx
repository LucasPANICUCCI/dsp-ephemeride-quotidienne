// ─────────────────────────────────────────────────────────────────────────────
// DSP – Éphéméride Quotidienne · index.tsx
// Interface utilisateur principale
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useCallback, useMemo } from 'react';
import type { NextPage } from 'next';
import EphemerisRenderer from '@/components/EphemerisRenderer';
import { generateEphemeris, getTodayDayNumber } from '@/lib/core/ephemeris-engine';
import { exportAsHTML, exportAsPDF } from '@/lib/export/export-utils';
import { TOTAL_DAYS } from '@/lib/core/cycles';
import type { DailyEphemeris } from '@/lib/core/types';

// ─── Constantes ───────────────────────────────────────────────────────────────

const SEED = 42;

// ─── Composant principal ──────────────────────────────────────────────────────

const HomePage: NextPage = () => {
  const todayDay = getTodayDayNumber();
  const initialDay = todayDay ?? 1;

  const [selectedDay, setSelectedDay] = useState<number>(initialDay);
  const [isExporting, setIsExporting] = useState(false);
  const [exportMsg, setExportMsg] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'preview' | 'fullscreen'>('preview');

  // Génération mémorisée
  const ephemeris: DailyEphemeris = useMemo(
    () => generateEphemeris(selectedDay, SEED),
    [selectedDay]
  );

  // ── Navigation ────────────────────────────────────────────────────────────

  const goPrev = useCallback(() => {
    setSelectedDay((d) => Math.max(1, d - 1));
  }, []);

  const goNext = useCallback(() => {
    setSelectedDay((d) => Math.min(TOTAL_DAYS, d + 1));
  }, []);

  const goToday = useCallback(() => {
    if (todayDay !== null) setSelectedDay(todayDay);
  }, [todayDay]);

  // ── Export ────────────────────────────────────────────────────────────────

  const handleExportHTML = useCallback(async () => {
    setIsExporting(true);
    setExportMsg(null);
    const result = exportAsHTML(ephemeris);
    setIsExporting(false);
    setExportMsg(result.success ? `✅ ${result.filename} téléchargé` : `❌ ${result.error}`);
    setTimeout(() => setExportMsg(null), 4000);
  }, [ephemeris]);

  const handleExportPDF = useCallback(async () => {
    setIsExporting(true);
    setExportMsg(null);
    const result = exportAsPDF(ephemeris);
    setIsExporting(false);
    setExportMsg(result.success ? '✅ Impression lancée' : `❌ ${result.error}`);
    setTimeout(() => setExportMsg(null), 4000);
  }, [ephemeris]);

  // ── Render ────────────────────────────────────────────────────────────────

  const { metadata } = ephemeris;
  const progress = Math.round((selectedDay / TOTAL_DAYS) * 100);

  return (
    <div style={ui.root}>
      {/* ── Sidebar ── */}
      <aside style={ui.sidebar} className="no-print">
        {/* Logo */}
        <div style={ui.logo}>
          <div style={ui.logoText}>DSP</div>
          <div style={ui.logoSub}>Éphéméride Quotidienne</div>
        </div>

        {/* Navigation par jour */}
        <div style={ui.navSection}>
          <div style={ui.sectionLabel}>Navigation</div>

          <div style={ui.dayDisplay}>
            <div style={ui.dayNumber}>Jour {selectedDay}</div>
            <div style={ui.dayDate}>{metadata.formattedDate}</div>
          </div>

          <div style={ui.navControls}>
            <button
              onClick={goPrev}
              disabled={selectedDay === 1}
              style={{ ...ui.navBtn, opacity: selectedDay === 1 ? 0.3 : 1 }}
              title="Jour précédent"
            >
              ‹ Préc
            </button>
            <button
              onClick={goToday}
              disabled={todayDay === null}
              style={{ ...ui.navBtn, ...ui.navBtnToday }}
              title="Aller à aujourd'hui"
            >
              Aujourd'hui
            </button>
            <button
              onClick={goNext}
              disabled={selectedDay === TOTAL_DAYS}
              style={{ ...ui.navBtn, opacity: selectedDay === TOTAL_DAYS ? 0.3 : 1 }}
              title="Jour suivant"
            >
              Suiv ›
            </button>
          </div>

          {/* Slider */}
          <input
            type="range"
            min={1}
            max={TOTAL_DAYS}
            value={selectedDay}
            onChange={(e) => setSelectedDay(Number(e.target.value))}
            style={ui.slider}
            title={`Jour ${selectedDay} sur ${TOTAL_DAYS}`}
          />
          <div style={ui.sliderLabels}>
            <span>15 mai</span>
            <span>{progress}%</span>
            <span>7 sept</span>
          </div>
        </div>

        {/* Phase courante */}
        <div style={ui.phaseSection}>
          <div style={ui.sectionLabel}>Phase courante</div>
          <div style={ui.phaseName}>{metadata.phaseName}</div>
          <div style={ui.phaseSub}>
            Jour {metadata.dayInPhase} / {metadata.totalDaysInPhase}
          </div>
          <div style={ui.phaseProgress}>
            <div
              style={{
                ...ui.phaseProgressBar,
                width: `${Math.round((metadata.dayInPhase / metadata.totalDaysInPhase) * 100)}%`,
              }}
            />
          </div>
        </div>

        {/* Métadonnées astronomiques */}
        <div style={ui.astroSection}>
          <div style={ui.sectionLabel}>Astronomie</div>
          <div style={ui.astroItem}>{metadata.lunarEmoji} {metadata.lunarPhase}</div>
          <div style={ui.astroItem}>{metadata.zodiacEmoji} {metadata.zodiacSign}</div>
        </div>

        {/* Export */}
        <div style={ui.exportSection}>
          <div style={ui.sectionLabel}>Exporter</div>
          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            style={ui.exportBtn}
          >
            🖨 Imprimer / PDF
          </button>
          <button
            onClick={handleExportHTML}
            disabled={isExporting}
            style={{ ...ui.exportBtn, ...ui.exportBtnSecondary }}
          >
            ⬇ Télécharger HTML
          </button>
          {exportMsg && (
            <div style={ui.exportMsg}>{exportMsg}</div>
          )}
        </div>

        {/* Footer sidebar */}
        <div style={ui.sidebarFooter}>
          v0.1.0 · {TOTAL_DAYS} jours
        </div>
      </aside>

      {/* ── Zone de prévisualisation ── */}
      <main style={ui.main}>
        <div style={ui.previewWrapper}>
          {/* Indicateur "aujourd'hui" */}
          {todayDay === selectedDay && (
            <div style={ui.todayBadge} className="no-print">
              ● Aujourd'hui
            </div>
          )}
          {todayDay === null && (
            <div style={{ ...ui.todayBadge, backgroundColor: '#8B7355' }} className="no-print">
              ● Hors période (15 mai – 7 sept. 2026)
            </div>
          )}

          {/* Rendu A4 */}
          <div style={ui.a4Wrapper}>
            <EphemerisRenderer ephemeris={ephemeris} />
          </div>
        </div>
      </main>
    </div>
  );
};

// ─── UI Styles ────────────────────────────────────────────────────────────────

const C = {
  cream: '#FAF7F0', beige: '#F0EAD6',
  blueNight: '#1A2B4A', blueMid: '#2D4A7A',
  sage: '#6B8E6B', gold: '#C8A96E', goldDark: '#B8860B',
  text: '#2C2C2C', textLight: '#6B6B6B', border: '#D4C8A8',
  bg: '#EDEBE3',
};

const ui: Record<string, React.CSSProperties> = {
  root: {
    display: 'flex', minHeight: '100vh',
    backgroundColor: C.bg, fontFamily: "'Cambria', Georgia, serif",
  },
  sidebar: {
    width: '220px', flexShrink: 0,
    backgroundColor: C.blueNight, color: 'white',
    padding: '20px 16px',
    display: 'flex', flexDirection: 'column', gap: '20px',
    position: 'sticky', top: 0, height: '100vh',
    overflowY: 'auto',
  },
  logo: { borderBottom: `1px solid rgba(200,169,110,0.4)`, paddingBottom: '16px' },
  logoText: { fontSize: '22px', fontWeight: 700, color: C.gold, letterSpacing: '4px' },
  logoSub: { fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginTop: '3px' },
  sectionLabel: { fontSize: '8px', letterSpacing: '2.5px', textTransform: 'uppercase', color: C.gold, marginBottom: '8px', fontWeight: 700 },
  navSection: { display: 'flex', flexDirection: 'column', gap: '8px' },
  dayDisplay: { textAlign: 'center', padding: '8px 0' },
  dayNumber: { fontSize: '28px', fontWeight: 700, color: 'white', lineHeight: 1 },
  dayDate: { fontSize: '10px', color: 'rgba(255,255,255,0.6)', marginTop: '3px' },
  navControls: { display: 'flex', gap: '4px', justifyContent: 'space-between' },
  navBtn: {
    flex: 1, padding: '6px 4px', border: `1px solid rgba(200,169,110,0.3)`,
    backgroundColor: 'transparent', color: 'rgba(255,255,255,0.8)',
    cursor: 'pointer', borderRadius: '4px', fontSize: '11px', fontFamily: 'inherit',
  },
  navBtnToday: {
    backgroundColor: 'rgba(200,169,110,0.15)',
    borderColor: C.gold, color: C.gold,
  },
  slider: { width: '100%', cursor: 'pointer', accentColor: C.gold },
  sliderLabels: {
    display: 'flex', justifyContent: 'space-between',
    fontSize: '8px', color: 'rgba(255,255,255,0.4)',
  },
  phaseSection: { display: 'flex', flexDirection: 'column', gap: '4px' },
  phaseName: { fontSize: '14px', fontWeight: 600, color: C.gold },
  phaseSub: { fontSize: '10px', color: 'rgba(255,255,255,0.5)' },
  phaseProgress: { height: '3px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '4px' },
  phaseProgressBar: { height: '100%', backgroundColor: C.gold, borderRadius: '2px', transition: 'width 0.3s ease' },
  astroSection: { display: 'flex', flexDirection: 'column', gap: '4px' },
  astroItem: { fontSize: '11px', color: 'rgba(255,255,255,0.7)' },
  exportSection: { display: 'flex', flexDirection: 'column', gap: '6px', marginTop: 'auto' },
  exportBtn: {
    padding: '9px 12px', border: 'none',
    backgroundColor: C.gold, color: C.blueNight,
    cursor: 'pointer', borderRadius: '4px',
    fontSize: '11px', fontWeight: 700, fontFamily: 'inherit',
    textAlign: 'center',
  },
  exportBtnSecondary: {
    backgroundColor: 'transparent',
    border: `1px solid rgba(200,169,110,0.5)`,
    color: C.gold,
  },
  exportMsg: {
    fontSize: '10px', color: 'rgba(255,255,255,0.7)',
    textAlign: 'center', lineHeight: 1.3,
  },
  sidebarFooter: {
    fontSize: '9px', color: 'rgba(255,255,255,0.25)',
    textAlign: 'center', marginTop: '8px',
  },
  main: {
    flex: 1, display: 'flex', justifyContent: 'center',
    alignItems: 'flex-start', padding: '32px 20px',
    overflowX: 'auto',
  },
  previewWrapper: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
  },
  todayBadge: {
    backgroundColor: C.sage, color: 'white',
    padding: '4px 14px', borderRadius: '20px',
    fontSize: '11px', fontWeight: 600, letterSpacing: '1px',
  },
  a4Wrapper: {
    boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
    borderRadius: '2px',
    transform: 'scale(0.82)',
    transformOrigin: 'top center',
  },
};

export default HomePage;
