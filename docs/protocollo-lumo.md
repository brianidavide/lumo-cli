# Protocollo Lumo (chat web, quota abbonamento) — note da codice sorgente

Fonti (studiate da copie locali, non incluse nel repository; i sorgenti di Proton sono pubblici su GitHub con licenza GPL-3.0):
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
- `reasoning_effort`: `medium` | `high` | `max` | `none` (lumo-cli sends `max` unless told otherwise)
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

## Verificato dal vivo (12/12/2026, v0.2)

- `ai/v1/usage/summary?From=YYYY-MM-DD&To=YYYY-MM-DD`: consumo per canale e modello. Il canale `frontend` (lumo-cli, app web) risulta `Billed: false`; `api` (Lumo Code, chiavi API) `Billed: true`.
- `ai/v1/models`: la finestra è in `max_context_length` (262144 per lumo-max e lumo-lite, 131072 per apertus-15).
- `lumo.target: "title"`: titolo breve della conversazione, costa 1 messaggio Lite anche se la sessione usa Max.
- `apertus-15` e `lumo-preview` rispondono e scalano dalla quota Lite.
- `response_format: json_schema` funziona. **Con strumenti nella stessa richiesta Lumo chiama strumenti in loop**: per questo le risposte con schema vanno senza strumenti.
- `lumo.image_aspect_ratio: "16:9"` produce 1280×720.
- Generazione riprendibile: `lumo.job_id` + `resumable: true` + header `x-lumo-resume-token` (64 hex). `GET ai/v1/jobs/{id}/resume` con lo stesso header **ripete lo stream dall'inizio**, con la stessa chiave di cifratura e senza costi extra. Il client salta gli eventi già ricevuti.
- Answer now: con `lumo.answer_now: true` e `feature_flags.LumoAnswerNow`, quando Max è in coda arriva `{"object":"lumo.answer_now","job_id","wait"}`; `POST ai/v1/jobs/{id}/answer-now` fa rispondere Lite. Non ancora osservato dal vivo.


## Immagini (verificato dal vivo il 2026-12-12)

- Le immagini vengono lette solo nei turni `user`: in un turno `tool` sono ignorate (Lumo risponde che non riesce ad analizzarle).
- Solo `lumo-lite` (e `auto`, inviato come lumo-lite) le vede. `lumo-max` risponde "Non riesco a vedere i contenuti dell'immagine" oppure ne inventa il contenuto, anche con l'immagine in un semplice messaggio utente.
