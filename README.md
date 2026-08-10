# TeleMada Shop - Gestion de vente de telephones

Projet realise dans le cadre de l'examen ESSGAM - L2 GL (Adm et SQL Server - Projet, Aout 2026).

Application de gestion pour une boutique de vente de telephones, avec 3 fenetres principales :
- **Ventes** : creer une vente (client + panier de modeles) et suivre le statut des commandes.
- **Clients** : fichier clients (ajout, suppression, historique d'achats).
- **Modeles** : catalogue des telephones (marque, couleur, stockage, RAM, prix, stock).

## Stack utilisee
- Base de donnees : MySQL (compatible SQL Server avec quelques adaptations)
- Backend : Node.js + Express
- Frontend : React (Vite) + TailwindCSS

## Organisation du dossier
```
gestion-commandes-produits/
├── backend/
│   ├── config/db.js          -> connexion a la BDD
│   ├── controllers/          -> logique metier (produits, commandes)
│   ├── routes/                -> routes de l'API
│   ├── server.js              -> demarrage du serveur Express
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/axiosClient.js -> config axios
│   │   ├── pages/              -> pages Produits et Commandes
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   └── package.json
├── sql/schema.sql            -> tables + procedures + trigger + vue
├── liens.txt
└── README.md
```

## Comment lancer le projet

1) D'abord la base de donnees : ouvrir MySQL et executer `sql/schema.sql`.

2) Le backend :
```bash
cd backend
npm install
cp .env.example .env   # a adapter selon ta config MySQL
npm run dev
```
API disponible sur http://localhost:5000

3) Le frontend :
```bash
cd frontend
npm install
npm run dev
```
App disponible sur http://localhost:5173

## Ce qui est deja fait
- CRUD modeles de telephones (marque, couleur, stockage, RAM, prix, stock)
- CRUD clients + historique d'achats (nombre de commandes, total depense)
- Fenetre "Nouvelle vente" : choix du client + panier de plusieurs modeles avec quantites
- Creation de vente avec transaction SQL (deduction du stock, calcul du montant)
- Liste des ventes + changement de statut
- Procedure stockee, trigger de verif de stock, vue SQL dans schema.sql
- Mode sombre / clair

## A completer avant de rendre le projet
- Authentification (admin / vendeur)
- CRUD complet pour les categories
- Des stats plus poussees (produits les plus vendus, evolution du CA...) via des requetes SQL
- Pagination sur les listes
- Mettre le projet sur GitHub et completer liens.txt

Le sujet insiste bien sur le fait de pratiquer un maximum de SQL (jointures, sous-requetes,
procedures, triggers, vues) donc il vaut mieux enrichir schema.sql plutot que de tout faire
cote application.
