# Protocollo Lumo (chat web, quota abbonamento) — note da codice sorgente

Fonti (clonate in `ref/`, sola lettura):
- `ref/WebClients/packages/lumo-api-client` — client ufficiale (GPL-3.0)
- `ref/WebClients/applications/lumo/src/app` — app web
- `ref/lumo-desktop/src-tauri/src` — app desktop (Tauri)
- `ref/lumo-tamer` — proxy community (riferimento per login session-fork in Node)

## Endpoint (base `https://lumo.proton.me/api/`, auth = sessione Proton)
- `POST ai/v1/chat/completions` — formato OpenAI, `stream: true`, SSE
- `GET  ai/v1/limits` — quota residua (`lite`, `max`, `images`)
- `GET  ai/v1/models` — modelli e context window
- `GET  ai/v1/jobs/{id}/resume`, `DELETE ai/v1/jobs/{id}` — ripresa stream (`x-lumo-resume-token`)

## Corpo richiesta (`core/chat-completions.ts`)
- `model`: `lumo-lite` | `lumo-max` | `apertus-15` | `lumo-preview`
- `messages`: ruoli OpenAI + ruolo non standard `lumo_tool_call` (contenuto = JSON della tool call, cifrabile)
- `reasoning_effort`: `high` | `none`
- `tools` + `tool_choice: auto`: mix di
  - tool server-side solo-nome: `web_search`, `web_extract`, `generate_image`, `edit_image`, `describe_image`, `weather`, `stock`, `cryptocurrency`, `proton_info`
  - function tool client-side in formato OpenAI → eseguiti sul client (così fa l'app desktop con i Connectors)
- `lumo`: `{ client_type: frontend|lumo_desktop|lumo_mail, request_key, request_id, target, image_aspect_ratio, feature_flags }`

## Stream di risposta (`types-api.ts`)
Eventi: `queued`, `ingesting`, `model`, `token_data` (target: message|reasoning|tool_call|tool_result|title|suggested_questions), `image_data`, `server_tool_call`, `server_tool_result`, `usage` (con `remaining_limits`), `done`, `timeout`, `error`, `rejected`, `harmful`, `tool-error` (es. `context_length_exceeded`).

## Cifratura U2L (`core/encryption*.ts`, `keys.ts`)
- per richiesta: chiave AES-GCM nuova + `request_id` (uuid v4)
- `request_key` = chiave AES cifrata OpenPGP con la chiave pubblica Lumo incorporata (`keys.ts`, fingerprint F032A116…4A2A, scade 2029-04-27)
- contenuti turni/immagini cifrati AES-GCM con AD `lumo.request.{request_id}.turn`; risposte con AD `lumo.response.{request_id}.chunk`

## Login (desktop, `browser_login.rs`)
Session fork Proton: `GET /api/auth/v4/sessions/forks` (riserva selector) → utente fa login nel browser su account.proton.me → callback → redeem del fork. Nessuna password gestita dal client; 2FA/passkey funzionano.
