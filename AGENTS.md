# Working on ChocoAI-harness

## How to talk to me

- Ask when you do not have the context. Never assume.
- Tell me plainly when something is broken, unfinished, or was already broken before you touched it. Do not soften it.

---

## Documentation rule (For all repos)

- **Docs first**: before any task, read `README.md` and the doc in `docs/` for the area you are about to change, even when the change looks small. Start at [`docs/README.md`](docs/README.md).
- **Keep the docs true**: change behaviour a doc describes -> update that doc in the same commit. Learn something the hard way -> write it down. A stale doc is worse than none.
- **Feature-split docs**: one doc per feature in `docs/`, NOT a single monolithic file or giant log. A new doc gets a row in `docs/README.md`.
- Run only the tests your change touches while iterating (`node --experimental-strip-types --test src/core/x.test.ts`); run `npm test`, `npm run typecheck` and `npm run build` once before finishing.

---

## Design rule: scalable, expandable, data driven

- Behaviour comes from data (a table row, something reported, a setting) read by small generic code. Adding the next one = adding a row, not editing logic in several places.
- Never name a specific node, person, domain or id in UI or logic code. An unknown value degrades, it never crashes.
- The tables here: settings, error kinds, mode -> tools, tool UI. No names in `if` chains.
- The full rule and checklist: `ChocoHost-status/docs/design-principles.md`.

---

## Architecture and constraints

- Stack: Next.js 16 + TypeScript, one container (UI, API, scheduler). Rewritten from Python on 2026-11-21 ([docs/ts-rewrite.md](docs/ts-rewrite.md)); no Python is left.
- Layers: `src/core/` is the engine and must not import Next, React or anything from `src/server` / `src/ui` (relative `.ts` imports, so the Node test runner loads it). `src/server/` is HTTP glue as `(Request) => Response`; `src/app/**/route.ts` only wire URLs to it. `src/ui/` is the React app (`src/ui/lib/turn.ts` stays framework-free).
- **Look and feel**: only `@chocorot/design`. Read `ChocoHost-Design/docs/design-rules.md` before UI work. Never copy or override a shared token or component here; change it in that repo. (Used here: tokens, `ui/*`, `shell/*`.)
- Login is the Choco SSO (OIDC client).
- Few dependencies. Adding one needs a reason (the core uses `better-sqlite3`, `fflate`, `jose`).
- Memory: about 100 MB RSS measured; `mem_limit` in compose is 512m.
- State: SQLite, one file per user (docs/storage-isolation.md). Settings are one table in `src/core/settings.ts`; a new setting is one row.
- Failures: every failure goes through `src/core/errors.ts` (one table). Never put a raw exception string in front of a user.
- Public exposure: the page may be public; anything that runs tools or shell must be behind a login or token. The shell for users is off unless `HARNESS_SHELL=unconfined`.
- `test/golden/*.json` are frozen outputs of the old Python code. Change one only on purpose, and say why.
- Pushing to `main` builds `:latest` and watchtower deploys it: never push for me.

---

## Working across repos

- Related repos: `choc-node-agent` (gateway + node agent, contract in its `docs/ai-gateway.md`), `ChocoHost-status` (dashboard `/ai` page, design rules in its `docs/design-principles.md`), `ChocoHost-SSO` (the login; client `ai`), `ChocoHost-Design` (`@chocorot/design`), `chocomail-dms` (mail server; the SSO syncs passwords into it).
