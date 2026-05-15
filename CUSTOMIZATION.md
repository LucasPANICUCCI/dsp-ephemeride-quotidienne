# 🎨 Guide de personnalisation — DSP

---

## 1. Modifier la palette de couleurs

Les couleurs sont définies en deux endroits :

### Dans `src/styles/globals.css`
```css
:root {
  --color-cream:      #FAF7F0;  /* Fond principal */
  --color-blue-night: #1A2B4A;  /* Titres, sidebar */
  --color-blue-mid:   #2D4A7A;  /* Accents, dynamique */
  --color-sage:       #6B8E6B;  /* Attention (tirets), orientation */
  --color-gold:       #C8A96E;  /* Doré clair */
  --color-gold-dark:  #B8860B;  /* Labels, doré foncé */
}
```

### Dans `src/components/EphemerisRenderer.tsx`
```typescript
const C = {
  cream:    '#FAF7F0',
  blueNight:'#1A2B4A',
  blueMid:  '#2D4A7A',
  sage:     '#6B8E6B',
  gold:     '#C8A96E',
  goldDark: '#B8860B',
  // ...
};
```

> Modifier les deux fichiers en même temps pour la cohérence.

**Suggestions de palettes alternatives :**

| Thème | Fond | Primaire | Accent |
|-------|------|----------|--------|
| Marine | `#F5F7FA` | `#0A2342` | `#2CA58D` |
| Bordeaux | `#FDF6F0` | `#4A1528` | `#C9784A` |
| Ardoise | `#F8F9FA` | `#1F2937` | `#6366F1` |

---

## 2. Modifier les templates de contenu

Fichier : `src/lib/content/templates.ts`

Chaque phase a 6 catégories de templates. Pour ajouter du contenu :

```typescript
// Exemple : ajouter une dynamique dans la Phase 1
const PHASE_1: PhaseTemplates = {
  dynamiques: [
    // ...templates existants...
    'Votre nouvelle dynamique ici. Texte de 1 à 3 phrases.',
  ],
  // ...
};
```

**Règles pour les templates :**
- `dynamiques` : 1 à 3 phrases, style neutre et posé
- `attentions` : 1 phrase impérative, action concrète
- `vigilances` : 1 phrase, commence par "Éviter", "Ne pas", "Résister"
- `orientations` : 1 phrase impérative, action très concrète
- `relationnels` : 1 phrase, posture dans les échanges
- `phrases` : citation avec attribution `"Texte." — Auteur`

**Nombre minimum recommandé par catégorie :** 5 templates (pour assurer la diversité).

---

## 3. Modifier les phases narratives

Fichier : `src/lib/core/cycles.ts`

```typescript
export const CYCLES: NarrativeCycle[] = [
  {
    id: 1,
    name: 'Fondation',          // Nom affiché
    startDay: 1,                 // Jour de début (1-based)
    endDay: 20,                  // Jour de fin (inclusif)
    theme: 'Ancrage et clarification des intentions',
    color: '#2D4A7A',           // Couleur CSS
    description: 'Description de la phase...',
  },
  // ...
];
```

> ⚠️ Les `startDay`/`endDay` doivent être consécutifs et couvrir exactement 1 à `TOTAL_DAYS`.

---

## 4. Changer la période

Fichier : `src/lib/core/cycles.ts`

```typescript
// Modifier ces constantes
export const START_DATE = new Date('2026-05-15T00:00:00');
export const END_DATE   = new Date('2026-09-07T23:59:59');
export const TOTAL_DAYS = 116;
```

Et adapter `CYCLES` pour que le dernier `endDay` = `TOTAL_DAYS`.

---

## 5. Modifier la typographie

Fichier : `src/components/EphemerisRenderer.tsx`

```typescript
const FONT = "'Cambria', 'Georgia', 'Times New Roman', serif";
// Alternatives :
// "'Palatino Linotype', 'Book Antiqua', Palatino, serif"
// "'Garamond', 'EB Garamond', serif"
// "'Libre Baskerville', serif"
```

Pour utiliser une Google Font, ajouter dans `src/pages/_app.tsx` :
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=EB+Garamond&display=swap" rel="stylesheet" />
```

---

## 6. Changer la graine de génération

La graine (`seed = 42`) détermine le contenu de chaque jour.
Changer la graine produit un ensemble entièrement différent de 116 éphémérides.

Fichier : `src/pages/index.tsx`
```typescript
const SEED = 42; // ← Modifier ici (n'importe quel entier)
```

---

## 7. Ajouter un nouveau bloc de contenu

1. Ajouter le champ dans `types.ts` → interface `EphemerisContent`
2. Ajouter les templates dans `templates.ts` → interface `PhaseTemplates`
3. Générer le champ dans `ephemeris-engine.ts` → fonction `generateEphemeris`
4. Afficher le champ dans `EphemerisRenderer.tsx`

---

*DSP · Guide de personnalisation · v0.1.0*
