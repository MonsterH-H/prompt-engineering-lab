# ⚗️ Prompt Engineering Lab

> Application interactive comparant **6 techniques de Prompt Engineering** avec l'API Claude d'Anthropic — en temps réel, côte à côte.

![Prompt Engineering Lab](https://img.shields.io/badge/Claude-API-6366f1?style=flat-square&logo=anthropic)
![React](https://img.shields.io/badge/React-19-10b981?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-6-f59e0b?style=flat-square&logo=vite)
![MIT License](https://img.shields.io/badge/License-MIT-ec4899?style=flat-square)

---

## 🎯 Objectif

Ce projet démontre l'impact concret des différentes techniques de **Prompt Engineering** sur la qualité des réponses d'un LLM. Pour chaque tâche, l'application génère **simultanément** :

- Une réponse avec un **prompt basique** (baseline)
- Une réponse avec la **technique choisie** (engineered)

Et compare les résultats + le nombre de tokens utilisés.

---

## 🧠 Techniques implémentées

| Technique | Description | Cas d'usage |
|-----------|-------------|-------------|
| ⚡ **Zero-Shot** | Prompt direct, sans exemple | Baseline de référence |
| 📚 **Few-Shot** | 2-3 exemples pour guider le modèle | Tâches formatées, extraction |
| 🧠 **Chain-of-Thought** | Raisonnement pas à pas explicite | Problèmes complexes, analyse |
| 🎭 **Role Prompting** | Assigner un rôle expert au modèle | Réponses spécialisées |
| 📋 **Structured Output** | Forcer un format JSON strict | APIs, parsing, automation |
| 🔄 **ReAct** | Thought → Action → Observation | Agents, raisonnement multi-étapes |

---

## 🚀 Installation & Lancement

```bash
# Cloner le repo
git clone https://github.com/MonsterH-H/prompt-engineering-lab.git
cd prompt-engineering-lab

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

L'app tourne sur `http://localhost:5173`

> **Note** : L'application utilise directement l'API Claude d'Anthropic. Elle fonctionne dans un environnement claude.ai qui gère l'authentification. Pour un déploiement standalone, ajouter une variable d'environnement `VITE_ANTHROPIC_API_KEY`.

---

## 📦 Build & Déploiement (Vercel)

```bash
# Build de production
npm run build

# Déploiement Vercel (depuis la CLI)
npx vercel --prod
```

---

## 🛠️ Stack technique

- **Frontend** : React 19 + Vite 6
- **Styling** : CSS custom (DM Mono + Syne fonts) — dark theme terminal
- **API** : Anthropic Claude API (`claude-sonnet-4-20250514`)
- **Deploy** : Vercel

---

## 📊 Fonctionnalités

- ✅ Comparaison côte à côte : prompt basique vs engineered
- ✅ Effet de frappe (typing animation) sur les réponses
- ✅ Métriques de tokens en temps réel
- ✅ 5 exemples de tâches pré-configurés
- ✅ Design responsive (mobile friendly)
- ✅ Thème dark terminal

---

## 👤 Auteur

**Handy Christ Tsoka Peme**  
Data Engineer & AI Developer — Étudiant 4ème année ESTEM Casablanca

- 📧 handytsoka89@gmail.com  
- 💼 [LinkedIn](https://www.linkedin.com/in/handy-christ-peme-tsoka-797329272)  
- 🐙 [GitHub](https://github.com/MonsterH-H)

---

## 📄 Licence

MIT © 2026 Handy Christ Tsoka Peme
