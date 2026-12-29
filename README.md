# Xgo API Tester Lite v1000.0

Build an API request — method, URL, query string, headers, body and an
auth placeholder — then copy ready-to-run **curl**, **fetch (JavaScript)**
or **Python requests** code.

**Subscription: A$20/month

## Honest limits

- This tool **generates code only**. It does not call, send, ping or test
  any API, and it contains no network code. Nothing leaves your device.
- **Never paste real secrets, tokens, API keys or passwords into it.**
  Auth fields are placeholders (e.g. `YOUR_TOKEN_HERE`) that you replace
  later in your own terminal or code, ideally from an environment variable.
- No response viewer (nothing is sent), no accounts, no collections or
  history sync, no OAuth flows, no file uploads or multipart bodies.
- Generated code is a starting point — check it before running it against
  a real API. curl needs a terminal, fetch needs a browser console or
  Node 18+, and Python needs the `requests` package.

## Use it

Open `index.html` in any browser. It is a single local/offline file with
no external scripts, fonts or links, designed phone-first with a left
scrolling icon rail: Builder, Headers, Body, Auth, Code, Examples, Guide.

Every button works: method chips, header presets and row add/remove,
JSON format/validate/sample, auth styles, code tabs, copy, download
(`.sh` / `.js` / `.py`), five loadable examples, and clear/reset actions.

## Tests

```sh
node test.js
```

80+ checks. Uses jsdom if available (including via `NODE_PATH`) for DOM
tests; otherwise it runs pure string/logic tests and still passes.

## Licence

Copyright © 2026 Joel Garland / Xgo — All Rights Reserved. See `LICENSE`.
Contributions are ask-first and pull-request-only; see `CONTRIBUTING.md`.

## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, spacey 3D icon buttons, smaller clearer font.
- Labelled SVG picture diagram in Guide/Help: Build request → Add headers → Generate code → Copy and run.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

