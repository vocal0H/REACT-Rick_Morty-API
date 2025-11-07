🧬 Rick & Morty – Mini Application React

Une petite application React qui consomme l’API publique de Rick and Morty pour afficher une liste de 20 personnages avec leurs principales caractéristiques (nom, statut, espèce, genre, origine, localisation et image).

🎯 Objectif de l’exercice

L’objectif est d’apprendre à :

Créer une application React simple avec create-react-app

Structurer un projet en suivant une logique MVC (Model – View – Controller) simplifiée

Utiliser fetch pour consommer une API REST

Gérer l’état et le cycle de vie d’un composant avec useState et useEffect

Appliquer un peu de mise en page CSS pour afficher des cartes de personnages



🏗️ Structure du projet
src/
│
├── models/
│   └── CharacterModel.js          # Définition du modèle de données d’un personnage
│
├── controllers/
│   └── CharacterController.js     # Gère la logique d’appel API (fetch)
│
├── views/
│   ├── CharacterCardView.js       # Composant d’affichage d’un personnage
│   ├── CharacterCardView.css      # Style pour la carte d’un personnage
│   ├── CharacterListView.js       # Liste des personnages
│   └── CharacterListView.css      # Style pour la liste
│
├── App.js                         # Composant principal de l’application
├── App.css                        # Style global
└── index.js                       # Point d’entrée React



⚙️ Installation et lancement

Cloner le projet

git clone https://github.com/ton-utilisateur/rick-and-morty-app.git
cd rick-and-morty-app


Installer les dépendances

npm install


Lancer l’application

npm start


L’application s’ouvrira automatiquement sur http://localhost:3000

🌐 API utilisée

Nom : Rick and Morty API

Documentation : https://rickandmortyapi.com/documentation

Endpoint utilisé : https://rickandmortyapi.com/api/character

L’API ne nécessite aucune clé ni token, et retourne une liste de personnages sous forme de JSON.

💡 Fonctionnalités principales

Récupère les 20 premiers personnages de l’API

Affiche leurs informations principales

Présente chaque personnage dans une carte stylisée

Gère les erreurs réseau avec un message en console

Affichage d’un message de chargement pendant la récupération des données

🎨 Aperçu du rendu

Chaque carte affiche :

L’image du personnage

Son nom

Son statut (vivant, mort, inconnu)

Son espèce

Son genre

Son lieu d’origine et sa dernière localisation

🚀 Améliorations possibles

Ajouter la pagination pour naviguer entre les pages de résultats

Implémenter une barre de recherche par nom de personnage

Utiliser un framework CSS (Bootstrap, Tailwind)

Gérer les erreurs avec une interface utilisateur (message visuel)

Ajouter un dark mode 🌙

🧠 Auteure de l’exercice

Projet créé à titre pédagogique pour apprendre les bases de React, de la structure MVC et de la consommation d’API REST.