# 🎬 JustStreamIt

JustStreamIt est une application web front-end développée en **JavaScript vanilla** permettant d’afficher dynamiquement des films à partir de l’API **OCMovies-API**.  
Le projet met l’accent sur la consommation d’une API REST, le responsive design et une architecture de code claire et maintenable.

---

## 📌 Objectifs du projet

- Consommer une API REST avec `fetch`
- Manipuler dynamiquement le DOM en JavaScript
- Implémenter une interface **responsive** (mobile / tablette / desktop)
- Respecter un cahier des charges fonctionnel et technique précis
- Garantir une bonne lisibilité et organisation du code

---

## 🖥️ Fonctionnalités

- **Meilleur film**  
  - Affichage du film ayant le meilleur score IMDb toutes catégories confondues  
  - Image, titre, résumé et bouton *Détails*

- **Films les mieux notés**  
  - Affichage dynamique des films les mieux notés  
  - Exclusion du meilleur film pour éviter les doublons

- **Catégories de films**  
  - Deux catégories fixes (ex : Action, War)  
  - Une catégorie dynamique sélectionnable via un menu déroulant

- **Fenêtre modale**  
  - Ouverture au clic sur un film  
  - Affichage détaillé : image, titre, genres, date de sortie, score IMDb, réalisateur, acteurs, durée, pays, box-office et résumé  
  - Gestion des données manquantes et image de remplacement

- **Responsive design**  
  - Mobile : 2 films visibles  
  - Tablette : 4 films visibles  
  - Desktop : 6 films visibles  
  - Bouton *Voir plus / Voir moins*

---

## 🛠️ Technologies utilisées

- **HTML5**
- **CSS3**
- **JavaScript (vanilla)**
- **Bootstrap 5**
- **API OCMovies-API**

Aucun framework JavaScript ni plugin externe n’est utilisé.

---

## 📁 Organisation du projet

```
.
├── index.html
├── style.css
├── images/
│   └── image-non-disponible.png
├── scripts/
│   ├── main.js                # Point d’entrée (DOMContentLoaded)
│   ├── config.js              # Initialisation et orchestration
│   ├── script.js              # Gestion du meilleur film
│   ├── best-category.js       # Affichage des listes de films
│   ├── modal.js               # Fenêtre modale
│   └── all-gender.js          # Menu déroulant des catégories
```

---

## 🔄 Asynchronisme et API

- Les données sont chargées dynamiquement via `fetch`
- Utilisation de `async / await` pour un code lisible et maîtrisé
- Le chargement initial est déclenché au `DOMContentLoaded`
- Les requêtes vers l’API sont centralisées et réutilisables

---

## ♿ Accessibilité et robustesse

- Gestion des images manquantes avec une image par défaut
- Modale accessible avec gestion du focus (Bootstrap)
- Aucune erreur JavaScript dans la console
- Données vides ou manquantes ignorées proprement

---

## 🚀 Installation et lancement

### Prérequis
- Python 3.x
- API **OCMovies-API** installée et lancée en local

### Lancer l’API
```bash
python manage.py runserver
```

### Lancer le projet
- Ouvrir `index.html` dans un navigateur moderne  

---

## 📄 Cahier des charges

Le projet respecte l’ensemble des contraintes OpenClassrooms :
- JavaScript vanilla uniquement
- Utilisation exclusive de `fetch`
- Responsive Web Design
- Séparation du code en fonctions et fichiers
- Données chargées dynamiquement depuis l’API

---

## 👤 Auteur

Projet réalisé dans le cadre de la formation **OpenClassrooms – Développeur d’application Python**.
