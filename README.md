# ⚗️ Prompt Engineering Lab

> Application interactive comparant **6 techniques de Prompt Engineering** avec l'API Claude d'Anthropic — en temps réel, côte à côte.

![Claude API](https://img.shields.io/badge/Claude-API-6366f1?style=flat-square&logo=anthropic)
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

## 👤 À propos de l'auteur

**Handy Christ Tsoka Peme**
Étudiant ingénieur 4ème année — Sciences des Données & Développement Informatique
ESTEM Casablanca, Maroc

### 💼 Compétences professionnelles démontrées dans ce projet

Ce projet n'est pas uniquement un exercice technique. Il reflète des compétences transversales concrètes, mesurables, acquises sur le terrain.

---

#### 🗣️ Communication & Vulgarisation technique

> *"Transformer un concept complexe en quelque chose d'accessible — c'est ma valeur ajoutée."*

Ce lab est conçu pour être utilisé par **des profils non-techniques** : les 6 techniques sont expliquées en langage clair, avec des exemples concrets, sans jargon inutile. Cette capacité vient d'une expérience réelle :
- Stage chez **BITS** : communication entre équipes backend, frontend et métier en environnement Agile
- Stage chez **YELTECH** : restitution des analyses marketing Power BI à des managers non-data
- Projets académiques : présentation de modèles ML (SHAP, régression, clustering) à des publics variés

---

#### 🚀 Force de proposition & Initiative

> *"Je n'attends pas qu'on me dise quoi faire — j'identifie le problème et je propose une solution."*

**Preuves concrètes et chiffrées :**
- Chez **YELTECH** : pipeline de web scraping automatique proposé et mis en place → **+20% de taux de conversion** sur la campagne Odoo
- Analyse Power BI proactive révélant des inefficacités → **-15% des coûts marketing**
- Projet **SmartCollect AI** : architecture multi-tenant avec RLS + 15 Edge Functions, initiée de ma propre initiative
- Projet **FormationGest** : automatisation du cycle d'inscription → **-60% du temps de traitement**

---

#### ⚡ Autonomie & Livraison dans les délais

> *"Je livre. Pas d'excuses, pas de délais dépassés."*

- **3 stages complétés** avec des livrables concrets déployés en production
- **5 projets majeurs** développés et déployés (smartcollect.hesyd.com, petoladata.streamlit.app, formationsgest.vercel.app)
- Ce **Prompt Engineering Lab** : conçu, développé et déployé en autonomie totale, de l'idée au code

---

#### 🔍 Esprit analytique & Résolution de problèmes data-driven

> *"Je ne me contente pas de constater — j'identifie la cause racine et je propose une solution mesurable."*

**Exemples concrets :**
- **PétolaData** : identification des 5 variables clés via SHAP values — précision 82% — approche publiée sur Streamlit
- **FleetOpti AI** : modèle ONNX prédisant les pannes à 90%, réduction des coûts maintenance de 25%
- **SmartCollect AI** : scoring IA prédictif + rapprochement bancaire — chaque feature répond à un problème métier réel

---

#### 🤝 Collaboration en environnement Agile

> *"Je sais travailler en équipe, respecter les processus et m'adapter vite."*

- Stage **BITS** (3 mois) : développement de l'application E-Vignette Maroc en méthode Agile — sprints, code reviews, documentation rigoureuse
- Collaboration avec profils variés : chefs de projet, designers UI/UX, DBA, DevOps
- Utilisation quotidienne de Git, branches, pull requests, conventions de commit

---

#### 🧘 Adaptabilité & Apprentissage rapide

> *"J'apprends vite. Très vite."*

En moins de 2 ans, maîtrisé et appliqué en production :
- 4 langages (Python, JavaScript/TypeScript, Java, SQL)
- 3 frameworks frontend (React, Angular, Flutter)
- 3 frameworks backend (Spring Boot, Express.js, Node.js)
- 5 bases de données (PostgreSQL, MySQL, MongoDB, SQLite, Supabase)
- Data/IA : Power BI, Scikit-Learn, ONNX, Airflow, SHAP, Ollama, Claude API

---

#### 📐 Orientation résultats & Impact mesurable

> *"Chaque ligne de code que j'écris doit avoir un impact chiffré."*

| Projet | Résultat concret |
|--------|-----------------|
| SmartCollect AI | 15+ Edge Functions, architecture multi-tenant, scoring IA |
| FleetOpti AI | R²=0.95, -25% coûts maintenance, pannes prédites à 90% |
| PétolaData | 82% précision, 5 variables clés SHAP identifiées |
| Business Intelligence | ETL 50 000+ lignes, 7 KPIs DAX, pipeline automatisé |
| FormationGest | -60% temps traitement inscriptions, 50+ étudiants |
| YELTECH (stage) | +20% taux de conversion, -15% coûts marketing |

---

### 🌍 Langues

| Langue | Niveau | Utilisé pour |
|--------|--------|--------------|
| **Français** | Avancé (C1) | Travail quotidien, documentation, communication client |
| **Anglais** | Intermédiaire supérieur (B2) | Documentation technique, APIs, articles de recherche |

---

### 📬 Contact

- 📧 [handytsoka89@gmail.com](mailto:handytsoka89@gmail.com)
- 💼 [LinkedIn — Handy Christ Tsoka Peme](https://www.linkedin.com/in/handy-christ-peme-tsoka-797329272)
- 🐙 [GitHub — MonsterH-H](https://github.com/MonsterH-H)
- 📍 Casablanca, Maroc — Disponible stage / alternance / freelance

---

## 📄 Licence

MIT © 2026 Handy Christ Tsoka Peme
