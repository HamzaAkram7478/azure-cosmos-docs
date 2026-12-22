# Troubleshooting

1. **Missing `COSMOS_KEY` (`KEY_LEN=0`)**
   - `az cosmosdb keys list` returned empty in the subscription/sandbox.
   - Symptom: `401 Unauthorized` (`Required Header authorization is missing`) in App Service logs, surfaced as `500` on `/api/items`.
2. **Paste / prompt mangling with `read -rs`**
   - Pasting the key into the `-p` prompt string or with stray whitespace kept the app setting invalid until set directly via `az webapp config appsettings set`.
3. **Worker restart lag**
   - `GET /api/items` returned `200 OK` (`[]`) once the restarted App Service worker loaded the updated `COSMOS_KEY` and `ALLOWED_ORIGIN`.
