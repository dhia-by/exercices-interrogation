# Exercices d'Interrogation Totale et Partielle

Un site web interactif et ludique pour pratiquer l'interrogation en français, créé par **Yahya BEN YOUNES**.

## 🎯 Objectif

Ce site propose 5 exercices progressifs pour maîtriser :
- L'**interrogation totale** (réponse par "oui" ou "non")
- L'**interrogation partielle** (portant sur un élément précis de la phrase)

## 📚 Exercices Inclus

1. **Identification (Totale ou Partielle)** - Identifiez le type de chaque question
2. **Transformation (Question Totale)** - Transformez des phrases en questions totales
3. **Transformation (Question Partielle)** - Transformez des phrases en questions partielles
4. **Choix du Mot Interrogatif** - Complétez les questions avec le mot approprié
5. **Réécriture (Forme Soutenue)** - Réécrivez les questions en forme soutenue

## 🎨 Caractéristiques

- **Design Ludique et Engageant** : Palette de couleurs vibrantes (orange, vert menthe, violet)
- **Animations Joyeuses** : Transitions fluides et animations motivantes
- **Système de Progression** : Barre de progression pour suivre votre avancement
- **Badges d'Accomplissement** : Gagnez des badges en complétant les exercices
- **Responsive Design** : Fonctionne parfaitement sur mobile, tablette et desktop
- **Interface Interactive** : Cliquez sur les exercices pour les développer et consulter les corrigés

## 🚀 Installation et Utilisation

### Prérequis
- Node.js 18+ et npm/pnpm

### Étapes d'Installation

1. **Clonez le repository**
   ```bash
   git clone https://github.com/dhia-by/exercices-interrogation.git
   cd exercices-interrogation
   ```

2. **Installez les dépendances**
   ```bash
   pnpm install
   ```

3. **Lancez le serveur de développement**
   ```bash
   pnpm dev
   ```

4. **Ouvrez votre navigateur**
   - Accédez à `http://localhost:3000`

### Build pour la Production

```bash
pnpm build
```

### Déploiement

Le site peut être déployé sur n'importe quelle plateforme statique :
- **Vercel** : `vercel`
- **Netlify** : Connectez votre repository
- **GitHub Pages** : Configurez le déploiement automatique
- **Tout serveur web** : Servez le dossier `dist/`

## 📁 Structure du Projet

```
exercices-interrogation/
├── client/
│   ├── public/
│   │   ├── hero-banner.png
│   │   ├── exercise-icon-1.png
│   │   ├── exercise-icon-2.png
│   │   ├── exercise-icon-3.png
│   │   └── badge-success.png
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx
│   │   ├── styles/
│   │   │   └── home.css
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   └── index.html
├── package.json
└── README.md
```

## 🎨 Design Philosophy

Le site suit une approche **ludique et engageante** avec :
- **Palette de Couleurs** : Orange (#FF8C42), Vert Menthe (#2ECC71), Violet (#9B59B6)
- **Typographie** : Fredoka pour les titres, Poppins pour le corps
- **Animations** : Transitions fluides, bounces, floats et pulses
- **Interaction** : Feedback immédiat, accordéons expansibles, système de badges

## 📱 Responsive Design

- **Desktop** : Grille 3 colonnes pour les exercices
- **Tablette** : Grille 2 colonnes
- **Mobile** : Colonne unique avec navigation optimisée

## 🛠️ Technologies Utilisées

- **React 19** : Framework frontend
- **TypeScript** : Typage statique
- **Tailwind CSS 4** : Styles utilitaires
- **Vite** : Build tool rapide
- **shadcn/ui** : Composants UI réutilisables
- **Lucide React** : Icônes

## 📝 Contenu des Exercices

Chaque exercice inclut :
- Une description claire de l'objectif
- Des exemples détaillés
- Des tableaux ou listes pour la compréhension
- Un bouton pour marquer l'exercice comme complété

## 🎓 Apprentissage Progressif

Les exercices sont conçus pour progresser graduellement :
1. Identifier les types de questions
2. Transformer des phrases
3. Choisir les mots interrogatifs appropriés
4. Utiliser la forme soutenue

## 🌟 Fonctionnalités Bonus

- **Barre de Progression** : Visualisez votre avancement
- **Badges Collectibles** : Débloquez des badges (Débutant, Intermédiaire, Expert)
- **Animations Motivantes** : Célébrez vos accomplissements
- **Design Accessible** : Contraste élevé, typographie lisible

## 📧 Contact

Créé par **Yahya BEN YOUNES**

Pour toute question ou suggestion, n'hésitez pas à ouvrir une issue sur GitHub.

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

## 🙏 Remerciements

Merci d'utiliser ce site pour améliorer votre maîtrise de l'interrogation en français !

---

**Bon apprentissage ! 🚀**
