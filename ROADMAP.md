# Roadmap

_What's planned for AI Context Discovery. Each item is one focused pull request. Check items off as they ship._

## v0.1: first public version
- [x] **Project plan**: `CLAUDE.md`, README, roadmap.
- [x] **Scaffold**: Vite + TypeScript (strict), Vitest, `@anthropic-ai/sdk` as a types-only dependency.
- [x] **CI**: GitHub Actions job running typecheck, tests, and build on every PR.
- [x] **Agent core**: browser port of the Northwind tools and fake backend, plus the agent loop over
      `fetch` (`stop_reason`-driven, with retries and error handling). Tested with a mocked `fetch`.
- [x] **Key entry, CSP, and model picker**: in-memory key handling, key masking, a strict
      Content-Security-Policy, untrusted output rendered as text, and a picker for Sonnet 5.5, Opus 5.5, and
      Haiku 5.5 (changing the model starts a new conversation).
- [x] **Timeline and inspector**: every API call grouped under the user message that triggered it, with the
      raw request and response. History that was already sent is dimmed so the new part stands out.
- [x] **Growth chart and cost panel**: each call's input split into what an earlier call already sent and
      what's new; headline totals; per-call and running cost from a dated `pricing.json`.
- [x] **Handoff card**: escalations shown in the conversation with exactly what the human reviewer receives.
- [x] **Comparison history**: finished conversations kept (in memory only) in a table, so models can be
      compared after switching.
- [x] **Bigger sample data and `list_orders`**: 10 customers, 25 orders, and a tool to list a customer's orders.
- [x] **Sample-data sheet**: an on-page reference of who and what exists, with scenarios to try.
- [x] **Pages deployment**: GitHub Actions build and publish on merge to `main`.

## Since v0.1 (shipped in v0.1.2 and v0.1.3)
- [x] Replay mode: recorded conversations for visitors without a key, played through the same views.
- [x] Session export (JSON, never including the key or headers).
- [x] Prompt caching mode with real `cache_read` / `cache_creation` numbers, and a labelled estimate of the
      cost without caching.
- [x] Stop button for a running message.
- [x] Theme picker: Auto, Light, Dark, Sepia, and High contrast.
- [x] Chat card, a "this is a simulation" note, and an About dialog.
- [x] Formatted agent replies (Markdown rendered without HTML strings).
- [x] Link previews, a favicon, and links to the source and to the Claude Console.
- [x] Dependabot for npm and the pinned GitHub Actions.

## Ideas
- [ ] Per-segment token counts from `count_tokens`: how much of each request is the system prompt and tool
      definitions, compared with the ~4-characters-per-token rule of thumb.
- [ ] More what-if comparisons, clearly labelled as estimates: trimmed tool results, other models' prices.
- [ ] A recording with prompt caching on.
- [ ] A note on message threads (beta): smaller uploads, same bill.
