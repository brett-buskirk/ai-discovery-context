# Changelog

All notable changes to ai-discovery-context are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.3] - 2026-11-28

The site is now AI Context Discovery, at a new address, with an About dialog and a pointer to where API keys
come from.

### Added
- An About button in the header opens a dialog explaining what the site is and does, the two ways to use it
  (watch a recording, or chat live with your own key), the simulated agent, and how the key is handled.
- The API key panel links to the Claude Console to create a key and to set a spend limit, and notes
  that API usage is billed separately from a Claude subscription.

### Changed
- The site is now called AI Context Discovery: page heading, browser title, link previews, and preview image.
  The repository is now `ai-discovery-context`, and the site lives at
  https://brett-buskirk.github.io/ai-discovery-context/.
- The two dropdowns are labelled by whether they need a key ("API key needed" / "no key needed"), start
  closed, and close once you pick a scenario or recording.
- The AgentGate workflow's `actions/checkout` is pinned to the v7.0.1 commit, like the other workflows.
- Prices re-checked against Anthropic's pricing page on 2026-11-28 (unchanged); the "as of" date shown on
  the page is updated.
- Documentation pass: README, ROADMAP, CONTRIBUTING, and `CLAUDE.md` describe the site as it is now,
  including recordings, caching, export, the Stop button, the About dialog, Dependabot, and the release steps.

### Fixed
- The live page was blank after the repository was renamed to `ai-discovery-context`: the build still
  loaded its scripts and styles from `/discovery-context/`. The base path, canonical and link-preview URLs,
  source links, preview image, and docs now use the new name, and a test ties the base path to the repo
  name.
- The About dialog opened scrolled down to its source link. It now starts at the top, with focus on its
  heading, every time it opens.

## [0.1.2] - 2026-11-25

Recorded conversations anyone can watch without a key, prompt caching mode, a Stop button, themes,
formatted replies, conversation export, and link previews.

### Added
- Link previews (Open Graph and Twitter card tags) with a preview image, a favicon, and a canonical URL.
- Prompt caching mode: a per-conversation toggle that turns on automatic caching. The panel shows
  cache reads and writes per call, hatches the cached part of the chart, and estimates the cost without
  caching. The comparison table labels cached conversations.
- A Stop button while a message is running. It cancels the request in progress (including a wait
  between retries), starts no further calls, rolls the message back, and explains that a cancelled
  request may still be billed.
- Replay mode: four recorded conversations (Haiku, Opus, and two on Sonnet) that anyone can watch
  without an API key. They play through the same chat, timeline, growth panel, and comparison table, and
  never call the API.
- Export conversation (JSON): every request, response, usage number, tool run, and turn, with no key or
  headers. Key-shaped strings are redacted, including a key pasted into the chat.
- The agent's replies are formatted: Markdown tables, lists, bold, italic, code, headings, and quotes
  render properly instead of showing raw syntax. Links show as text with their URL.
- Links to the source code on GitHub in the page header and a new footer.
- Theme picker: Auto (follows the OS), Light, Dark, Sepia, and High contrast. The choice is remembered
  in localStorage (the theme name only) and applied before first paint.
- A note at the top of the page explaining that the agent is a simulated, single-purpose support agent
  for a made-up store, not a general chatbot.
- Dependabot: weekly update PRs for npm devDependencies and the pinned GitHub Actions.

### Changed
- The conversation sits in its own scrolling chat card with message bubbles, labelled as a simulated
  Northwind Outfitters support agent.

## [0.1.1] - 2026-11-25

First public release. Live at https://brett-buskirk.github.io/ai-discovery-context/.

### Added
- Initial scaffold.
- Project plan: `CLAUDE.md` with scope, stack, accuracy and key-handling rules; README; roadmap.
- Vite + TypeScript scaffold with Vitest. `@anthropic-ai/sdk` is used for types only, and a test fails
  if `src/` imports runtime code from any npm package.
- Agent core: Northwind tools and fake backend ported to the browser, a `fetch`-based Messages API
  client with SDK-equivalent retries, and an instrumented agent loop that records every API call.
- Key entry and Content-Security-Policy: in-memory key handling, a strict CSP (with Trusted Types)
  in the built page, text-only rendering, and a first working chat page with a per-call log.
- Timeline and inspector: every API call grouped under its user message, with the exact request
  (resent history labelled and dimmed) and response, tool runs, retries, and rolled-back turns.
- Context growth and cost panel: headline numbers (input billed, conversation size, resend multiplier,
  output, cost), a per-call stacked chart of resent vs new input, and a per-call table. Prices from a
  dated `pricing.json`.
- Handoff card: an `escalate_to_human` call appears in the conversation as a card showing every field
  the human reviewer receives and the ticket number.
- Comparison history: each conversation's numbers are kept in memory, in a table that survives model
  switches, "New conversation", and forgetting the key, so models can be compared.
- Sample data grows to 10 customers and 25 orders (Build 01's originals unchanged), with a cancelled
  status and a new `list_orders` tool.
- Sample-data sheet: a collapsible on-page reference of every customer and order, plus ten scenarios
  that put a ready-made message in the box.
- CI workflow: typecheck, tests, build, and a check that no SDK code ships in the bundle.
- GitHub Pages deployment on merge to `main`, behind the same checks as CI.

### Changed
- Documentation pass: README describes the live site and what it shows; ROADMAP, CONTRIBUTING, and
  `CLAUDE.md` brought in line with what's built.

[Unreleased]: https://github.com/brett-buskirk/ai-discovery-context/compare/v0.1.3...HEAD
[0.1.3]: https://github.com/brett-buskirk/ai-discovery-context/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/brett-buskirk/ai-discovery-context/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/brett-buskirk/ai-discovery-context/releases/tag/v0.1.1
