# Plateforme freelances (PDS)

Plateforme qui met en relation des freelances et des entreprises : offres de freelances, projets d'entreprises, candidatures, chat en temps réel (WebSocket) et suivi des tâches.

Projet universitaire réalisé à trois (SESAME, 2023-2024).

- **Démo en ligne** (données fictives, sans serveur) : https://portoflioborhen.vercel.app/demos/pds-freelance/
- Comptes de démo : `freelance@demo.tn` ou `entreprise@demo.tn`, mot de passe `demo1234`.

## Équipe

- Youssef Mazlout
- Mohamed Ali Ben Mariem
- Borhen Ghrairi : recherche d'offres, page détail, ajout et modification des offres et projets

Ce dépôt réunit l'historique des dépôts d'origine [Youssef0409/PdsFront](https://github.com/Youssef0409/PdsFront) (front, nov.-déc. 2023) et [Youssef0409/PDS-Projet](https://github.com/Youssef0409/PDS-Projet) (front + back + Docker/Jenkins, janv. 2024), avec les commits et les dates d'origine.

## Structure

| Dossier | Contenu |
|---|---|
| `PdsFront/` | Angular 15, Angular Material, STOMP/WebSocket, JWT |
| `PdsBackend/` | Spring Boot, Spring Security + JWT, JPA/MySQL, WebSocket |
| `docker-compose.yaml`, `Jenkinsfile` | MySQL + backend + front en conteneurs, pipeline CI |

## Lancer en local

```bash
# Backend (MySQL sur localhost:3306)
cd PdsBackend && ./mvnw spring-boot:run

# Front (http://localhost:4200)
cd PdsFront && npm install --legacy-peer-deps && npx ng serve
```

## Build de démo statique

`ng build --configuration demo` produit une version sans backend : un intercepteur HTTP (`src/app/demo/`) répond aux appels de l'API avec des données fictives gardées dans le navigateur, et le chat passe par un faux service STOMP.
