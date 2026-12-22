# Azure Cosmos DB CRUD Task — Documentation

Deployment notes, configuration examples, troubleshooting records, and verification screenshots for the React (Vite) + Express 5 + Azure Cosmos DB CRUD task.

## Deployed Stack (Torn Down After Verification)
- **Resource Group:** `task-rg` (`westus2`) — deleted
- **Database:** Azure Cosmos DB Free Tier (`taskcosmos15904`, database `appdb`, container `items`)
- **Backend:** Express 5 on Azure App Service Linux F1 (`task-api-15904`, `https://task-api-15904.azurewebsites.net`)
- **Frontend:** React (Vite) on Azure Static Web Apps Free (`task-web-15904`, `https://proud-mushroom-0614c8b1e.5.azurestaticapps.net`)

## Guides
- `docs/01-architecture-and-resources.md`
- `docs/02-cosmos-db.md`
- `docs/03-backend-app-service.md`
- `docs/04-frontend-static-web-app.md`
- `docs/05-testing-and-crud.md`
- `docs/06-troubleshooting.md`
- `docs/07-cleanup-and-costs.md`

## Screenshots
See `images/README.md` and `images/01-ui-crud.png`, `images/02-devtools-network.png`, `images/03-cosmos-data-explorer.png`.
