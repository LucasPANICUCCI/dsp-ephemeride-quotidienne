// ─────────────────────────────────────────────────────────────────────────────
// DSP – Éphéméride Quotidienne · EphemerisRenderer.tsx
// Composant de rendu A4 paysage d'une éphéméride quotidienne
// ─────────────────────────────────────────────────────────────────────────────

import React from 'react';
import type { DailyEphemeris } from '@/lib/core/types';

interface EphemerisRendererProps {
  ephemeris: DailyEphemeris;
  id?: string;
  className?: string;
}

const EphemerisRenderer: React.FC<EphemerisRendererProps> = ({
  ephemeris,
  id = 'ephemeris-page',
  className = '',
}) => {
  const { metadata, content } = ephemeris;

  return (
    <div
      id={id}
      className={`ephemeris-page ${className}`}
      style={styles.page}
    >
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.brand}>DSP · Éphéméride Quotidienne</div>
          <div style={styles.date}>{metadata.formattedDate}</div>
          <span style={styles.phaseBadge}>
            Phase {metadata.phaseId} · {metadata.phaseName}
          </span>
        </div>
        <div style={styles.headerRight}>
          <div>{metadata.lunarEmoji} {metadata.lunarPhase}</div>
          <div>{metadata.zodiacEmoji} {metadata.zodiacSign}</div>
          <div style={styles.dayCounter}>
            Jour {metadata.dayInPhase}&thinsp;/&thinsp;{metadata.totalDaysInPhase}
          </div>
        </div>
      </header>

      {/* ── Corps ────────────────────────────────────────────────────────── */}
      <div style={styles.body}>
        {/* Colonne gauche */}
        <div style={styles.colLeft}>
          {/* Dynamique dominante */}
          <section style={styles.block}>
            <div style={styles.blockLabel}>Dynamique dominante</div>
            <div style={{ ...styles.blockContent, ...styles.dynamique }}>
              {content.dynamique}
            </div>
          </section>

          {/* Ce qui mérite attention */}
          <section style={styles.block}>
            <div style={styles.blockLabel}>Ce qui mérite attention</div>
            <ul style={styles.attentionList}>
              {content.attention.map((item, i) => (
                <li key={i} style={styles.attentionItem}>
                  <span style={styles.attentionDash}>—</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Vigilance */}
          <section style={styles.block}>
            <div style={styles.blockLabel}>Vigilance</div>
            <div style={{ ...styles.blockContent, ...styles.vigilance }}>
              {content.vigilance}
            </div>
          </section>
        </div>

        {/* Divider vertical */}
        <div style={styles.divider} />

        {/* Colonne droite */}
        <div style={styles.colRight}>
          {/* Orientation concrète */}
          <section style={styles.block}>
            <div style={styles.blockLabel}>Orientation concrète</div>
            <div style={{ ...styles.blockContent, ...styles.orientation }}>
              {content.orientation}
            </div>
          </section>

          {/* Relationnel */}
          <section style={styles.block}>
            <div style={styles.blockLabel}>Relationnel</div>
            <div style={styles.blockContent}>{content.relationnel}</div>
          </section>
        </div>
      </div>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer style={styles.footer}>
        <div style={styles.phrase}>{content.phraseJour}</div>
        <div style={styles.dayNumber}>
          J{metadata.dayNumber} · {metadata.date.toISOString().slice(0, 10)}
        </div>
      </footer>
    </div>
  );
};

// ─── Palette ──────────────────────────────────────────────────────────────────

const C = {
  cream:    '#FAF7F0',
  beige:    '#F0EAD6',
  blueNight:'#1A2B4A',
  blueMid:  '#2D4A7A',
  sage:     '#6B8E6B',
  gold:     '#C8A96E',
  goldDark: '#B8860B',
  red:      '#C0392B',
  text:     '#2C2C2C',
  textLight:'#6B6B6B',
  border:   '#D4C8A8',
};

const FONT = "'Cambria', 'Georgia', 'Times New Roman', serif";

// ─── Styles (React CSSProperties) ────────────────────────────────────────────

const styles: Record<string, React.CSSProperties> = {
  page: {
    width:          '297mm',
    height:         '210mm',
    padding:        '14mm 16mm',
    backgroundColor: C.cream,
    fontFamily:     FONT,
    color:          C.text,
    display:        'flex',
    flexDirection:  'column',
    boxSizing:      'border-box',
    overflow:       'hidden',
    position:       'relative',
  },
  header: {
    display:        'flex',
    justifyContent: 'space-between',
    alignItems:     'flex-end',
    borderBottom:   `1.5px solid ${C.gold}`,
    paddingBottom:  '4mm',
    marginBottom:   '5mm',
    flexShrink:     0,
  },
  headerLeft: {
    display:        'flex',
    flexDirection:  'column',
    gap:            '1mm',
  },
  brand: {
    fontSize:       '7pt',
    letterSpacing:  '3px',
    textTransform:  'uppercase',
    color:          C.blueMid,
    fontFamily:     FONT,
    fontWeight:     400,
  },
  date: {
    fontSize:       '16pt',
    fontWeight:     700,
    color:          C.blueNight,
    fontFamily:     FONT,
  },
  phaseBadge: {
    display:        'inline-block',
    backgroundColor: C.blueMid,
    color:          'white',
    fontSize:       '6pt',
    letterSpacing:  '2px',
    textTransform:  'uppercase',
    padding:        '1.5mm 4mm',
    borderRadius:   '2px',
    alignSelf:      'flex-start',
  },
  headerRight: {
    textAlign:      'right',
    fontSize:       '7.5pt',
    color:          C.textLight,
    lineHeight:     1.6,
    fontFamily:     FONT,
  },
  dayCounter: {
    marginTop:      '1mm',
    fontSize:       '7pt',
    color:          C.goldDark,
    fontWeight:     600,
  },
  body: {
    display:        'flex',
    flex:           1,
    gap:            0,
    overflow:       'hidden',
    minHeight:      0,
  },
  colLeft: {
    flex:           '0 0 48%',
    display:        'flex',
    flexDirection:  'column',
    gap:            '4mm',
    paddingRight:   '5mm',
    overflow:       'hidden',
  },
  divider: {
    width:          '1px',
    backgroundColor: C.border,
    flexShrink:     0,
    margin:         '0 5mm',
    alignSelf:      'stretch',
  },
  colRight: {
    flex:           1,
    display:        'flex',
    flexDirection:  'column',
    gap:            '4mm',
    overflow:       'hidden',
  },
  block: {
    flexShrink:     0,
  },
  blockLabel: {
    fontSize:       '5.5pt',
    letterSpacing:  '2.5px',
    textTransform:  'uppercase',
    color:          C.goldDark,
    marginBottom:   '1.5mm',
    fontWeight:     700,
    fontFamily:     FONT,
  },
  blockContent: {
    fontSize:       '8pt',
    lineHeight:     1.55,
    color:          C.text,
    fontFamily:     FONT,
  },
  dynamique: {
    borderLeft:     `3px solid ${C.blueMid}`,
    paddingLeft:    '4mm',
  },
  vigilance: {
    borderLeft:     `3px solid ${C.red}`,
    paddingLeft:    '4mm',
  },
  orientation: {
    borderLeft:     `3px solid ${C.sage}`,
    paddingLeft:    '4mm',
  },
  attentionList: {
    listStyle:      'none',
    padding:        0,
    margin:         0,
    display:        'flex',
    flexDirection:  'column',
    gap:            '1.5mm',
  },
  attentionItem: {
    fontSize:       '7.5pt',
    lineHeight:     1.5,
    paddingLeft:    '5mm',
    position:       'relative',
    color:          C.text,
    fontFamily:     FONT,
  },
  attentionDash: {
    position:       'absolute',
    left:           0,
    color:          C.sage,
    fontWeight:     700,
  },
  footer: {
    display:        'flex',
    justifyContent: 'space-between',
    alignItems:     'flex-end',
    borderTop:      `1px solid ${C.border}`,
    paddingTop:     '3mm',
    marginTop:      '3mm',
    flexShrink:     0,
  },
  phrase: {
    fontStyle:      'italic',
    fontSize:       '8pt',
    color:          C.blueNight,
    maxWidth:       '200mm',
    lineHeight:     1.5,
    fontFamily:     FONT,
  },
  dayNumber: {
    fontSize:       '7pt',
    color:          C.textLight,
    whiteSpace:     'nowrap',
    fontFamily:     FONT,
  },
};

export default EphemerisRenderer;
