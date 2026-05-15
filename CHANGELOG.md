# 📋 Changelog — DSP

Toutes les modifications notables sont documentées dans ce fichier.
Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/).

---

## [0.1.0] — 2026-05-15

### Première publication

#### Ajouté
- 🎯 Moteur de génération déterministe (`ephemeris-engine.ts`)
- 📅 5 phases narratives sur 116 jours (15 mai → 7 sept. 2026)
- 📝 150+ templates de contenu par phase (dynamiques, attentions, vigilances, orientations, relationnels, citations)
- 🌙 Calcul automatique de la phase lunaire et du signe zodiacal
- 🖼 Composant React de rendu A4 paysage (`EphemerisRenderer.tsx`)
- 🖥 Interface utilisateur avec sidebar de navigation
- ⬇ Export HTML self-contained (styles inline)
- 🖨 Export PDF via impression navigateur (A4 paysage)
- ✅ Suite de tests unitaires complète
- 📚 Documentation complète (README, DEPLOYMENT, ARCHITECTURE, CUSTOMIZATION)
- 🚀 Configuration Vercel incluse (`vercel.json`)
- 🔧 GitHub Actions CI/CD (lint + type-check)

#### Caractéristiques techniques
- Next.js 14+ avec TypeScript strict
- Rendu 100% client-side (pas d'API, pas de base de données)
- Algorithme pseudo-aléatoire déterministe Mulberry32
- Palette : crème/bleu nuit/vert sauge/doré
- Typographie : Cambria/Georgia (serif)

---

## À venir

### [0.2.0] — Planifié
- Export PNG haute résolution (2000×1414px) via html2canvas
- Mode "semaine" : afficher 5 jours côte à côte
- Fonctionnalité de notes personnelles par jour
- Mode sombre

### [0.3.0] — Planifié
- Personnalisation du contenu via interface graphique
- Export batch : générer tous les 116 jours en un PDF
- Partage d'une éphéméride par lien URL

---

*DSP · Changelog · v0.1.0*
