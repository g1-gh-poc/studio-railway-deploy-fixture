# studio-railway-deploy-fixture

A tiny public fixture for the Railway workbench's live proofs (D03–D07) in Stream44 Studio.
The proofs pin a full commit of this repository; do not rewrite its history.

- `packages/api`: a dependency-free Node HTTP server, built by Railpack (`npm start`).
- `packages/web`: the same server, built from `packages/web/Dockerfile`.

Both answer `GET /` with a JSON greeting and `GET /health` with `ok`, on `$PORT` (default 3000).
