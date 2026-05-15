// ─────────────────────────────────────────────────────────────────────────────
// DSP – Éphéméride Quotidienne · export-utils.ts
// Utilitaires d'export : PDF, PNG, HTML
// Note : les exports PDF/PNG utilisent l'API browser (window.print / canvas)
// ─────────────────────────────────────────────────────────────────────────────

import type { DailyEphemeris, ExportOptions, ExportResult } from '../core/types';

/**
 * Génère le HTML complet d'une éphéméride (self-contained, styles inline)
 */
export function generateHTMLContent(ephemeris: DailyEphemeris): string {
  const { metadata, content } = ephemeris;

  const attentionItems = content.attention
    .map((item) => `<li class="attention-item">${item}</li>`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DSP – Éphéméride du ${metadata.formattedDate}</title>
  <style>
    /* ── Variables ── */
    :root {
      --cream: #FAF7F0;
      --beige: #F0EAD6;
      --blue-night: #1A2B4A;
      --blue-mid: #2D4A7A;
      --sage: #6B8E6B;
      --gold: #C8A96E;
      --gold-dark: #B8860B;
      --text-main: #2C2C2C;
      --text-light: #6B6B6B;
      --border: #D4C8A8;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 297mm; height: 210mm;
      background: var(--cream);
      font-family: 'Cambria', 'Georgia', serif;
      color: var(--text-main);
    }
    .page {
      width: 297mm; height: 210mm;
      padding: 14mm 16mm;
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: auto 1fr auto;
      gap: 0 10mm;
      overflow: hidden;
    }
    /* ── Header ── */
    .header {
      grid-column: 1 / -1;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      border-bottom: 1.5px solid var(--gold);
      padding-bottom: 4mm;
      margin-bottom: 6mm;
    }
    .header-left .brand {
      font-size: 8pt;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: var(--blue-mid);
      font-weight: 400;
    }
    .header-left .date {
      font-size: 16pt;
      font-weight: 700;
      color: var(--blue-night);
      margin-top: 1mm;
    }
    .header-right {
      text-align: right;
      font-size: 7.5pt;
      color: var(--text-light);
      line-height: 1.6;
    }
    .phase-badge {
      display: inline-block;
      background: var(--blue-mid);
      color: white;
      font-size: 6.5pt;
      letter-spacing: 2px;
      text-transform: uppercase;
      padding: 1.5mm 4mm;
      border-radius: 2px;
      margin-top: 2mm;
    }
    /* ── Colonnes ── */
    .col-left, .col-right {
      display: flex;
      flex-direction: column;
      gap: 4mm;
    }
    /* ── Blocs ── */
    .block { }
    .block-label {
      font-size: 6pt;
      letter-spacing: 2.5px;
      text-transform: uppercase;
      color: var(--gold-dark);
      margin-bottom: 1.5mm;
      font-weight: 600;
    }
    .block-content {
      font-size: 8.5pt;
      line-height: 1.55;
      color: var(--text-main);
    }
    .dynamique {
      border-left: 3px solid var(--blue-mid);
      padding-left: 4mm;
    }
    .attention-list {
      list-style: none;
      padding: 0;
    }
    .attention-item {
      font-size: 8pt;
      line-height: 1.5;
      padding-left: 5mm;
      position: relative;
      margin-bottom: 1.5mm;
    }
    .attention-item::before {
      content: '—';
      position: absolute;
      left: 0;
      color: var(--sage);
    }
    .vigilance { border-left: 3px solid #C0392B; padding-left: 4mm; }
    .orientation { border-left: 3px solid var(--sage); padding-left: 4mm; }
    /* ── Footer / Phrase ── */
    .footer {
      grid-column: 1 / -1;
      border-top: 1px solid var(--border);
      padding-top: 3mm;
      margin-top: 2mm;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .phrase {
      font-style: italic;
      font-size: 8pt;
      color: var(--blue-night);
      max-width: 200mm;
      line-height: 1.5;
    }
    .day-number {
      font-size: 7pt;
      color: var(--text-light);
      white-space: nowrap;
    }
    @media print {
      html, body { margin: 0; padding: 0; }
      .page { page-break-after: always; }
    }
  </style>
</head>
<body>
  <div class="page">
    <!-- Header -->
    <header class="header">
      <div class="header-left">
        <div class="brand">DSP · Éphéméride Quotidienne</div>
        <div class="date">${metadata.formattedDate}</div>
        <span class="phase-badge">Phase ${metadata.phaseId} · ${metadata.phaseName}</span>
      </div>
      <div class="header-right">
        ${metadata.lunarEmoji} ${metadata.lunarPhase}<br/>
        ${metadata.zodiacEmoji} ${metadata.zodiacSign}<br/>
        Jour ${metadata.dayInPhase} / ${metadata.totalDaysInPhase}
      </div>
    </header>

    <!-- Colonne gauche -->
    <div class="col-left">
      <div class="block">
        <div class="block-label">Dynamique dominante</div>
        <div class="block-content dynamique">${content.dynamique}</div>
      </div>

      <div class="block">
        <div class="block-label">Ce qui mérite attention</div>
        <ul class="attention-list">
          ${attentionItems}
        </ul>
      </div>

      <div class="block">
        <div class="block-label">Vigilance</div>
        <div class="block-content vigilance">${content.vigilance}</div>
      </div>
    </div>

    <!-- Colonne droite -->
    <div class="col-right">
      <div class="block">
        <div class="block-label">Orientation concrète</div>
        <div class="block-content orientation">${content.orientation}</div>
      </div>

      <div class="block">
        <div class="block-label">Relationnel</div>
        <div class="block-content">${content.relationnel}</div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="footer">
      <div class="phrase">${content.phraseJour}</div>
      <div class="day-number">J${metadata.dayNumber} · ${metadata.formattedDate}</div>
    </footer>
  </div>
</body>
</html>`;
}

/**
 * Télécharge un fichier HTML de l'éphéméride
 */
export function exportAsHTML(
  ephemeris: DailyEphemeris,
  options: ExportOptions = { format: 'html' }
): ExportResult {
  try {
    const html = generateHTMLContent(ephemeris);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const filename =
      options.filename ??
      `dsp-jour-${ephemeris.metadata.dayNumber}-${ephemeris.metadata.date
        .toISOString()
        .slice(0, 10)}.html`;
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return { success: true, filename, format: 'html' };
  } catch (err) {
    return {
      success: false,
      filename: '',
      format: 'html',
      error: err instanceof Error ? err.message : 'Erreur inconnue',
    };
  }
}

/**
 * Déclenche l'impression (PDF) via window.print
 * Nécessite que le composant EphemerisRenderer soit rendu dans le DOM
 */
export function exportAsPDF(
  ephemeris: DailyEphemeris,
  options: ExportOptions = { format: 'pdf' }
): ExportResult {
  try {
    const filename =
      options.filename ??
      `dsp-jour-${ephemeris.metadata.dayNumber}-${ephemeris.metadata.date
        .toISOString()
        .slice(0, 10)}.pdf`;

    // Ouvrir une fenêtre popup avec le HTML et déclencher l'impression
    const html = generateHTMLContent(ephemeris);
    const printWindow = window.open('', '_blank', 'width=1200,height=900');
    if (!printWindow) {
      throw new Error(
        'La fenêtre popup a été bloquée. Veuillez autoriser les popups pour ce site.'
      );
    }
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);

    return { success: true, filename, format: 'pdf' };
  } catch (err) {
    return {
      success: false,
      filename: '',
      format: 'pdf',
      error: err instanceof Error ? err.message : 'Erreur inconnue',
    };
  }
}

/**
 * Export PNG via Canvas API
 * Retourne une promesse pour gérer l'asynchronisme du rendu
 */
export async function exportAsPNG(
  elementId: string,
  ephemeris: DailyEphemeris,
  options: ExportOptions = { format: 'png' }
): Promise<ExportResult> {
  const filename =
    options.filename ??
    `dsp-jour-${ephemeris.metadata.dayNumber}-${ephemeris.metadata.date
      .toISOString()
      .slice(0, 10)}.png`;

  try {
    // Charge html2canvas dynamiquement (disponible via CDN ou npm)
    // Si non disponible, fallback sur l'export HTML
    if (typeof window === 'undefined') {
      throw new Error('Export PNG uniquement disponible côté client');
    }

    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error(`Élément #${elementId} introuvable dans le DOM`);
    }

    // Import dynamique — html2canvas doit être installé séparément
    // npm install html2canvas
    // const html2canvas = (await import('html2canvas')).default;
    // const canvas = await html2canvas(element, {
    //   scale: options.quality === 3 ? 3 : options.quality === 2 ? 2 : 1.5,
    //   useCORS: true,
    //   backgroundColor: '#FAF7F0',
    // });
    // const url = canvas.toDataURL('image/png');
    // const link = document.createElement('a');
    // link.href = url;
    // link.download = filename;
    // link.click();

    // ── Fallback : export HTML si html2canvas non disponible ──────────────
    return exportAsHTML(ephemeris, { ...options, format: 'html', filename: filename.replace('.png', '.html') });
  } catch (err) {
    return {
      success: false,
      filename,
      format: 'png',
      error: err instanceof Error ? err.message : 'Erreur inconnue',
    };
  }
}
