# 🚀 Guide de déploiement — DSP sur Vercel

> Déployer DSP en production en moins de 5 minutes, sans Terminal.

---

## Prérequis

- Un compte **GitHub** (gratuit)
- Un compte **Vercel** (gratuit) — créer sur [vercel.com](https://vercel.com)

---

## Étape 1 — Uploader le projet sur GitHub

### Option A : Via l'interface GitHub (drag & drop)

1. Aller sur [github.com](https://github.com) et se connecter
2. Cliquer **"+"** en haut à droite → **"New repository"**
3. Nommer le dépôt : `dsp-ephemeride-quotidienne`
4. Sélectionner **"Public"** ou **"Private"**
5. **Ne pas** cocher "Add a README file" (déjà inclus)
6. Cliquer **"Create repository"**
7. Sur la page du dépôt vide, cliquer **"uploading an existing file"**
8. **Décompresser** le ZIP `dsp-project.zip`
9. **Glisser-déposer** le contenu du dossier `dsp-project/` dans la zone d'upload
10. Faire défiler et cliquer **"Commit changes"**

> ⚠️ **Attention** : uploader le contenu du dossier `dsp-project/`, pas le dossier lui-même.

### Option B : Via GitHub Desktop (recommandé pour les gros projets)

1. Télécharger [GitHub Desktop](https://desktop.github.com/)
2. **File → Add local repository**
3. Pointer vers le dossier décompressé `dsp-project/`
4. **Publish repository** → choisir le nom et la visibilité
5. Cliquer **Publish**

---

## Étape 2 — Connecter Vercel à GitHub

1. Aller sur [vercel.com](https://vercel.com)
2. Cliquer **"Sign Up"** → choisir **"Continue with GitHub"**
3. Autoriser Vercel à accéder à votre compte GitHub
4. Sur le Dashboard Vercel, cliquer **"Add New..."** → **"Project"**

---

## Étape 3 — Importer le dépôt

1. Dans la liste des dépôts GitHub, trouver `dsp-ephemeride-quotidienne`
2. Cliquer **"Import"** en face du dépôt

---

## Étape 4 — Configurer le projet

Vercel détecte automatiquement Next.js. Les paramètres par défaut sont corrects :

| Paramètre | Valeur détectée |
|-----------|----------------|
| Framework Preset | **Next.js** |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `.next` |
| Install Command | `npm install` |

> Aucune modification nécessaire.

### Variables d'environnement (optionnel)

Si vous souhaitez personnaliser, cliquer **"Environment Variables"** et ajouter :

| Clé | Valeur |
|-----|--------|
| `NEXT_PUBLIC_START_DATE` | `2026-05-15` |
| `NEXT_PUBLIC_END_DATE` | `2026-09-07` |
| `GENERATION_SEED` | `42` |

---

## Étape 5 — Déployer

1. Cliquer le bouton **"Deploy"**
2. Attendre 1 à 3 minutes (build Next.js)
3. 🎉 L'URL de production s'affiche : `https://dsp-ephemeride-quotidienne.vercel.app`

---

## Mises à jour ultérieures

Chaque fois que vous modifiez des fichiers et committez sur GitHub, Vercel **redéploie automatiquement** en quelques minutes.

Pour modifier du contenu :
1. Modifier les fichiers sur GitHub (bouton "Edit" en haut du fichier)
2. Committer
3. Vercel redéploie automatiquement

---

## Domaine personnalisé (optionnel)

1. Dans le projet Vercel → onglet **"Domains"**
2. Entrer votre domaine (ex: `ephemeride.mon-cabinet.fr`)
3. Suivre les instructions pour configurer les DNS chez votre hébergeur

---

## Résolution de problèmes

| Erreur | Cause probable | Solution |
|--------|---------------|----------|
| Build failed: Module not found | Dépendance manquante | Vérifier `package.json` |
| TypeScript errors | Erreurs de type | Lancer `npm run type-check` localement |
| 404 on routes | Configuration routing | Vérifier `next.config.js` |
| Blank page | Erreur JavaScript client | Ouvrir la console navigateur |

---

*DSP · Guide de déploiement · v0.1.0*
