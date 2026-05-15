# 📜 DSP — Éphéméride Quotidienne

> **Orientations journalières pour étudiants en droit, jeunes juristes et avocats**
> Version 0.1.0 · 15 mai → 7 septembre 2026 · 116 jours

---

## 🌟 Qu'est-ce que DSP ?

DSP génère automatiquement une **éphéméride quotidienne unique** pour chaque jour d'une période de 116 jours. Chaque éphéméride offre une orientation psychologique et professionnelle structurée autour de 5 blocs :

| Bloc | Description |
|------|-------------|
| 🌊 **Dynamique dominante** | Climat psychologique du jour |
| 👁 **Ce qui mérite attention** | 3 à 5 points d'action concrets |
| ⚠️ **Vigilance** | Risques et pièges à anticiper |
| 🎯 **Orientation concrète** | L'action prioritaire du jour |
| 🤝 **Relationnel** | Posture dans les échanges |
| 💬 **Phrase du jour** | Citation forte et motivante |

Le tout est présenté dans un **format A4 paysage premium** — sobre, élégant, imprimable.

---

## 🗓 La période couverte

La période du **15 mai 2026 au 7 septembre 2026** est structurée en **5 phases narratives** :

| Phase | Jours | Dates | Thème |
|-------|-------|-------|-------|
| 1 · Fondation | 1–20 | 15 mai – 3 juin | Ancrage et clarification |
| 2 · Expansion | 21–50 | 4 juin – 3 juil. | Ouverture et exploration |
| 3 · Épreuve | 51–75 | 4 juil. – 28 juil. | Résilience et rigueur |
| 4 · Intégration | 76–100 | 29 juil. – 22 août | Synthèse et consolidation |
| 5 · Accomplissement | 101–116 | 23 août – 7 sept. | Expression et rayonnement |

---

## 🚀 Installation & démarrage

### Prérequis

- **Node.js** ≥ 18.0.0
- **npm** ≥ 9.0.0

### Étapes

```bash
# 1. Cloner ou décompresser le projet
git clone https://github.com/votre-username/dsp-ephemeride-quotidienne.git
cd dsp-ephemeride-quotidienne

# 2. Installer les dépendances
npm install

# 3. Copier le fichier d'environnement
cp .env.example .env.local

# 4. Lancer en développement
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000)

---

## 🛠 Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement (hot reload) |
| `npm run build` | Compile l'application pour la production |
| `npm run start` | Lance l'application compilée |
| `npm run lint` | Vérifie la qualité du code (ESLint) |
| `npm run type-check` | Vérifie les types TypeScript |
| `npm test` | Lance la suite de tests |

---

## 📂 Structure du projet

```
dsp-project/
├── src/
│   ├── lib/
│   │   ├── core/
│   │   │   ├── types.ts              # Interfaces TypeScript
│   │   │   ├── cycles.ts             # 5 phases narratives + astronomie
│   │   │   └── ephemeris-engine.ts   # Moteur de génération
│   │   ├── content/
│   │   │   └── templates.ts          # 150+ templates par phase
│   │   ├── export/
│   │   │   └── export-utils.ts       # PDF, PNG, HTML
│   │   └── tests/
│   │       └── test-suite.ts         # Tests complets
│   ├── components/
│   │   └── EphemerisRenderer.tsx     # Rendu A4 React
│   ├── pages/
│   │   ├── _app.tsx                  # Racine Next.js
│   │   └── index.tsx                 # Interface principale
│   └── styles/
│       └── globals.css               # Styles globaux
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── .github/
│   └── workflows/
│       └── ci.yml                    # CI/CD GitHub Actions
├── package.json
├── tsconfig.json
├── next.config.js
├── vercel.json
└── .env.example
```

---

## ✨ Fonctionnalités

- ✅ **116 éphémérides uniques** générées algorithmiquement
- ✅ **Contenu déterministe** : même paramètres = même contenu (reproductible)
- ✅ **Navigation fluide** : slider, boutons précédent/suivant, "Aujourd'hui"
- ✅ **5 phases narratives** avec thématiques distinctes
- ✅ **Métadonnées astronomiques** : phase lunaire, signe zodiacal
- ✅ **Export PDF** via impression navigateur (A4 paysage)
- ✅ **Export HTML** self-contained (styles inline)
- ✅ **Design premium** : palette crème/bleu nuit/doré, Cambria/Georgia
- ✅ **TypeScript strict** : zéro `any`, interfaces complètes
- ✅ **Déploiement Vercel** en un clic

---

## 🖨 Comment exporter une éphéméride

### PDF
1. Naviguer au jour souhaité
2. Cliquer **🖨 Imprimer / PDF** dans la barre latérale
3. Dans la boîte d'impression, sélectionner **"Enregistrer en PDF"**
4. Format : **A4 paysage**, marges nulles, couleurs activées

### HTML (self-contained)
1. Cliquer **⬇ Télécharger HTML**
2. Le fichier HTML peut être ouvert dans n'importe quel navigateur
3. Contient tous les styles inline — aucune dépendance externe

---

## 🎨 Personnalisation

Voir [CUSTOMIZATION.md](./CUSTOMIZATION.md) pour :
- Modifier la palette de couleurs
- Changer les templates de contenu
- Ajuster les phases narratives
- Ajouter de nouvelles citations

---

## ☁️ Déploiement sur Vercel

Voir [DEPLOYMENT.md](./DEPLOYMENT.md) pour les instructions détaillées.

**En résumé :**
1. Pusher le code sur GitHub
2. Connecter le dépôt sur [vercel.com](https://vercel.com)
3. Cliquer **Deploy** — c'est tout.

---

## 🐛 Dépannage

| Problème | Solution |
|----------|----------|
| `Module not found: @/*` | Vérifier que `tsconfig.json` contient le `paths` alias `@/*` |
| Port 3000 occupé | `npm run dev -- -p 3001` |
| Build échoue | Lancer `npm run type-check` pour identifier les erreurs TypeScript |
| Export PDF blanc | Activer les couleurs d'arrière-plan dans les options d'impression |
| Éphéméride hors période | L'application affiche automatiquement le jour 1 si aujourd'hui est hors période |

---

## 📋 Informations techniques

- **Framework** : Next.js 14+ (App Router compatible)
- **Langage** : TypeScript 5 strict
- **Rendu** : Client-side (pas de SSR pour les éphémérides)
- **Base de données** : Aucune — tout est généré algorithmiquement
- **Dépendances runtime** : React, Next.js, date-fns uniquement
- **Taille du bundle** : ~150 KB gzippé

---

## 📄 Licence

MIT — Libre d'utilisation, modification et distribution.

---

*DSP · Éphéméride Quotidienne · v0.1.0*
