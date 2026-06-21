# TP

This template should help get you started developing with Vue 3 in Vite.

## Explication du choix de thème

Ayant fait parti d'une junior entreprise j'ai pas mal travaillé avec des gestionnaires de tâches et de projet et je connais les enjeux des entreprises, ce thème m'a paru plus intéressant car cela me permet de comprendre le veritable fonctionnement de ce genre d'outil et de pouvoir créer la version que je trouve idéal pour un utilisateur lambda en faisant quelque chose de simple et instictif.

## Fonctionnalités

### Obligatoires :

- Tableau avec au moins 3 colonnes (À faire / En cours / Terminée)
- Cartes générées dynamiquement avec v-for, chacune avec titre, description, priorité et statut
- Formulaire d'ajout de carte avec v-model + validation du titre non vide
- Formulaire de modification d'une carte existante (clic sur la carte)
- Communication par props (parent → enfant) et emit (enfant → parent)
- Rendu conditionnel v-if/v-else
- Persistance dans localStorage (sauvegarde + restauration au rechargement)
- Architecture en composants séparés (Board, Column, Card, Form minimum)
- Utilisation de computed, watch, et slots

### Bonus :

- champs responsable pour les tâches
- Recherche dynamique en temps réel
- Filtres avancés par priorité et/ou responsable
- Drag & Drop entre colonnes
- Animations sur les déplacements de tâches
- Statistiques nombre de tâches par colonne

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
