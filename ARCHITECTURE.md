# 🏛 Architecture technique — DSP

## Vue d'ensemble

```
┌─────────────────────────────────────────────────────┐
│                   NAVIGATEUR (Client)                │
│                                                     │
│  ┌──────────────┐    ┌───────────────────────────┐  │
│  │  index.tsx   │───▶│  EphemerisRenderer.tsx    │  │
│  │ (Interface)  │    │  (Rendu A4 React)          │  │
│  └──────┬───────┘    └───────────────────────────┘  │
│         │                                           │
│         ▼                                           │
│  ┌──────────────────────────────────────┐           │
│  │        ephemeris-engine.ts           │           │
│  │   generateEphemeris(dayNumber, seed) │           │
│  └───────┬──────────────────────────────┘           │
│          │                                          │
│    ┌─────┴──────┐  ┌──────────────┐                 │
│    │ cycles.ts  │  │templates.ts  │                 │
│    │ (Metadata) │  │ (Contenu)    │                 │
│    └────────────┘  └──────────────┘                 │
│                                                     │
│  ┌──────────────────────────┐                       │
│  │    export-utils.ts       │                       │
│  │  PDF · PNG · HTML        │                       │
│  └──────────────────────────┘                       │
└─────────────────────────────────────────────────────┘
```

---

## Modules clés

### `src/lib/core/types.ts`
Toutes les interfaces TypeScript du projet. Source unique de vérité pour les types.

Interfaces principales :
- `DailyEphemeris` — structure complète d'une éphéméride
- `DayMetadata` — métadonnées d'un jour (date, phase, lune, zodiaque)
- `EphemerisContent` — contenu (dynamique, attention, vigilance, etc.)
- `NarrativeCycle` — définition d'une phase narrative
- `ExportOptions` / `ExportResult` — paramètres et résultats d'export

### `src/lib/core/cycles.ts`
Gestion des 5 phases narratives et des données astronomiques.

Fonctions clés :
- `getCycleForDay(n)` — retourne la phase pour un jour donné
- `getLunarPhase(n)` — calcule la phase lunaire (cycle 29.53 jours)
- `getZodiacSign(date)` — retourne le signe solaire
- `formatDateFr(date)` — formatage français ("Vendredi 15 mai 2026")
- `getDayNumberForDate(date)` — numéro de jour pour une date

### `src/lib/core/ephemeris-engine.ts`
Moteur central de génération. Utilise un générateur pseudo-aléatoire déterministe (Mulberry32).

**Principe de déterminisme :**
```
seed × 1000 + dayNumber × 7919 → graine unique par jour
→ même graine = même contenu (reproductible entre sessions)
```

Fonctions clés :
- `generateEphemeris(day, seed)` — génère une éphéméride complète
- `generateAllEphemerides(seed)` — génère les 116 éphémérides
- `generateTodayEphemeris(seed)` — éphéméride d'aujourd'hui

### `src/lib/content/templates.ts`
150+ templates de contenu organisés par phase (5 × 6 catégories).

Structure par phase :
```typescript
{
  dynamiques: string[],   // ~8 variantes
  attentions: string[],   // ~11 variantes
  vigilances: string[],   // ~5 variantes
  orientations: string[], // ~7 variantes
  relationnels: string[], // ~6 variantes
  phrases: string[],      // ~8 citations
}
```

### `src/components/EphemerisRenderer.tsx`
Composant React qui rend l'éphéméride au format A4 paysage (297×210mm).
Styles inline (React.CSSProperties) pour garantir le rendu à l'impression.

### `src/pages/index.tsx`
Interface principale. Gère :
- Navigation par jour (slider, boutons, "Aujourd'hui")
- Affichage de l'éphéméride sélectionnée
- Actions d'export (PDF / HTML)
- Indicateurs de phase et de progression

---

## Algorithme de génération

```
Pour chaque jour D :
  1. Calculer la phase (CYCLES)
  2. Calculer lune + zodiaque (cycles.ts)
  3. Initialiser RNG(seed=42 × 1000 + D × 7919)
  4. pick(templates.dynamiques, RNG)      → dynamique
  5. pickN(templates.attentions, 3–5, RNG) → attention[]
  6. pick(templates.vigilances, RNG)      → vigilance
  7. pick(templates.orientations, RNG)    → orientation
  8. pick(templates.relationnels, RNG)    → relationnel
  9. pick(templates.phrases, RNG)         → phraseJour
```

**Unicité garantie par :** graine unique par jour + diversité des templates (>5000 combinaisons par phase).

---

## Dépendances

| Package | Version | Usage |
|---------|---------|-------|
| `next` | ^14.2 | Framework web |
| `react` | ^18.3 | UI |
| `react-dom` | ^18.3 | Rendu DOM |
| `typescript` | ^5.4 | Typage statique |
| `date-fns` | ^3.6 | (Disponible pour extensions) |

**Aucune dépendance côté serveur** — l'application est 100% client-side après le build.

---

## Performances

- **Temps de génération** d'une éphéméride : < 1ms (algorithme O(1))
- **Génération complète** 116 jours : < 10ms
- **Bundle JS** : ~150 KB gzippé
- **Rendu initial** : < 500ms sur connexion standard

---

*DSP · Architecture technique · v0.1.0*
