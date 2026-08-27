# CDIX CODE

**A real coding-agent space where the model turns a sentence into HTML / CSS / JS and renders a live preview.**

Powered by NVIDIA's **Nemotron-3 Nano Omni** (`nemotron-3-nano-omni-30b-a3b-reasoning`) through the [NVIDIA Build](https://build.nvidia.com) API. The UI uses a **dark-green + black** theme with white text accents.

![theme](https://img.shields.io/badge/theme-dark%20green%20%2B%20black-white%20text-04120c?style=flat-square)

---

## What it does

- **Conversation pane** — describe the page you want (e.g. *"a dark pricing hero for a startup"*).
- **Code pane** — shows the generated `HTML`, `CSS`, `JS` output in editable tabs (Switch between HTML / CSS / JS, Run, Copy).
- **Preview pane** — renders the result live in a sandboxed iframe, with **Desktop / Tablet / Mobile** layout sizes and an **Open in new tab** action.
- **Live streaming** — the model's reasoning and code stream in as they're produced.
- **Demo mode** — a one-click sample so you can see the whole flow without a prompt.

## Quick start

```bash
# 1) install dependencies
npm install

# 2) configure your NVIDIA Build API key
cp .env.example .env
#   then edit .env and set NVIDIA_API_KEY (and optionally NVIDIA_MODEL)

# 3) run
npm start
#   open http://localhost:3000
```

`.env` is gitignored — **never commit your API key**.

### Environment variables

| Variable          | Default                                                | Description                                      |
| ----------------- | ------------------------------------------------------ | ------------------------------------------------ |
| `NVIDIA_API_KEY`  | *(none)*                                               | Your NVIDIA Build key (`nvapi-…`).               |
| `NVIDIA_MODEL`    | `nemotron-3-nano-omni-30b-a3b-reasoning`               | Model ID to call.                                |
| `NVIDIA_API_BASE` | `https://integrate.api.nvidia.com/v1`                  | OpenAI-compatible base URL.                      |
| `PORT`            | `3000`                                                 | Port for the app.                                |

> **Model ID note:** the canonical NVIDIA Build ID is `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`.
> Both the bare name and the `nvidia/`-prefixed form are accepted by the endpoint on most accounts. If you see a
> `model not found` error, use the prefixed form in `.env`.

---

## How the API key is used (two paths)

1. **Server proxy (recommended, production)** — the browser calls `/api/chat` on the Node server, which forwards to
   NVIDIA. **The key never leaves the server.** This is the default.
2. **Browser fallback** — if the server proxy is unreachable (e.g. a sandboxed preview whose firewall blocks NVIDIA
   hosts), the front-end calls NVIDIA **directly from the browser** using the key injected by `/config.js`.
   This depends on NVIDIA allowing browser CORS. You can turn it on/off and edit the key in **Settings (⚙)**.

The connection pill in the top bar shows which mode is active (`server · key ready` vs `browser mode`).

> **Security note:** the direct-browser path exposes the key to the page. Use the server proxy in any shared/deployed
> environment.

---

## Architecture

```
browser ──▶ /api/chat (Express server) ──▶ integrate.api.nvidia.com
   │                │
   │                └── key stays server-side (recommended)
   └──▶ direct fetch ──▶ integrate.api.nvidia.com  (fallback, key on client)
```

- `server.js` — Express + dotenv; serves the app, injects `/config.js`, proxies/streams NVIDIA chat completions.
- `public/index.html` — the 3-pane UI.
- `public/style.css` — dark-green/black theme.
- `public/app.js` — chat, streaming, code extraction, editors, sandboxed preview.

## Files

```
.
├── server.js            # backend + NVIDIA proxy
├── package.json
├── .env.example         # template for config (copy to .env)
├── .env                 # your secrets (gitignored)
└── public/
    ├── index.html
    ├── style.css
    ├── app.js
    └── config.js        # generated at runtime by the server
```

## Keyboard tips

- `Enter` — build. `Shift+Enter` — new line.
- **Run/Refresh** in the code pane re-renders the preview from the current editors, so you can hand-edit the generated
  code and see changes instantly.
