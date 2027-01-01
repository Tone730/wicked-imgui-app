# AI module contract — read before editing

The AI layer is **minified** and has no source map. Two earlier sessions edited it by
bracket-notation string surgery and introduced a missing-paren bug that needed a debug
script to find. This file is the intent contract: what each artifact owns, which strings
are load-bearing, and how to change it safely. `test-ai-contract.js` enforces the
load-bearing strings, so an edit that drops one fails the QA gate.

## File map — change the right layer

| File | Role | Safe to edit? |
|---|---|---|
| `app/src/shared/uikit.js` | **Data + kit knowledge** (source of truth). `KIT_CREDITS`, `listKits()`, `findKitControl()`, `kitPatchFromRequest()`, `lexiconPatchFromRequest()`, `kitAnswerFromRequest()`. | Yes — data-only. Prefer changes here over the minified provider. |
| `app/src/shared/ai.js` | **Prompt engineering + patch application**. `editSystemPrompt()`, `screenshotSystemPrompt()`, `askSystemPrompt()`, `parseAiJson()`, `applyAiResult()`, `compactProject()`. | Minified but readable-ish; change one string at a time. |
| `app/src/main/ai.cjs` | **Provider layer** (66 KB, 11 lines). Provider catalog, `pLocal` (built-in offline), `localAiAnswer()`, `localAiEdit()` regex fallbacks, network providers. | Highest risk — minified. Use the recipe below. |
| `app/src/shared/aiTools.js` | **Local offline tool registry**. `AI_TOOLS`, `AI_TOOL_WORKFLOWS`, `toolCatalogText()`, `detectToolRequest()`, `parseToolCall()`, `runAiTool()`, plus the pure `diffProjects()` / `formatToolDiff()` change summary. Pure — no network, no eval, no IPC. | Yes — data + pure functions. Reuse existing shared modules. |
| `app/src/renderer/js/editor/ai.js` | **Chat UI + tool wiring**. Suggestion chips, tool-result cards + diff preview, `pToolFlow()` dry-run gate, prompt catalog injection, Apply/Discard/Undo reuse. | Minified — change one literal at a time (recipe below). |
| `app/src/renderer/js/store.js` | **Settings defaults**, including `aiDryRun`. | Minified single line — change one literal at a time. |
| `app/src/renderer/js/editor/aitab.js` | **AI settings tab**, including the Dry run toggle (`ai.optDryRun`). | Minified single line — change one literal at a time. |
| `app/src/renderer/styles/editor.css` | `.ai-tool-diff` / `.ai-dry-run` result-card styling. | Yes — plain CSS. |

`uikit.js` is a shared source of truth: the provider imports it lazily and never executes
project code from it. Never duplicate kit/palette data into `ai.cjs` or `aiTools.js`.

## Behavioural contract (all offline, no key required)

1. **Default provider is the built-in `local` one.** `pLocal` has `key: false`,
   `model: "wicked-local"`, and a note promising no key/internet. No sign-in or remote
   backend is ever required. Keep `account.cjs` offline invariants intact.
2. **Local answer mode** (`localAiAnswer`) handles the `Reply with the single word OK`
   probe, then delegates to `kitAnswerFromRequest`, then falls back to regex answers.
3. **Local edit mode** (`localAiEdit`) tries, in order:
   `kitPatchFromRequest` → `lexiconPatchFromRequest` → regex editor. Never reorder so a
   generic request shadows an exact kit/lexicon match.
4. **Batch intents** operate across *every* page, not just the focused one:
   - rename text project-wide (keep widget IDs),
   - restyle all pages by changing the shared `style`/`window`/`titlebar`/`background`
     keys once,
   - convert widget types project-wide (keep each widget's `id` and `text`).
   They appear in **both** `ai.cjs` (local provider prompt) and `shared/ai.js`
   (`editSystemPrompt`, so remote LLMs honour them too). Keep both in sync.
5. **Conservative lexicon.** Exact quoted or unquoted sampled control names get a
   `lexiconPatchFromRequest` patch; generic widget requests deliberately fall through to
   the base AI. `findKitControl()` is exact-match-first. Array labels are expanded into
   individual controls by the kit data, not by ad-hoc provider regex.
6. **Preserve user code.** `raw` widgets and custom-widget `code` are returned unchanged.
7. **Local tools run before the model.** `detectToolRequest()` is a deterministic,
   natural-language router called at the top of the renderer send handler. When it
   matches, the request is handled fully offline — no provider call, no key, no network.
   `parseToolCall()` handles tool JSON emitted by a remote model that followed
   `toolCatalogText()` (both on typed input and in the model's answer).
8. **Sixteen tools + one workflow.** `doctor` (read-only audit via `checkProject`
   plus contrast and stale-start-page checks), `validate` (schema check), `bulkEdit`
   (align/distribute/offset/set/lock/hide/rename/group/ungroup/fixGeometry),
   `applyKit` (kit/premade/template), `addWidget` (validated widget specs, safe
   generated IDs, auto-placement), `page` (add/rename/remove/reorder/select,
   optionally seeded with widgets), `theme` (preset/colour/effect/font/rounding),
   `action` (toast/goto/webhook/etc.), `code` (read/write/clear/create, Markdown
   fences stripped, `@widget`/`@page` markers preserved), `menu` (reusable
   GUI/DUI/IMGUI/NUI/UI presets including the glass/web `nui` layout), `widget`
   (duplicate/remove/move/resize one widget), `usage` (widget value reads in seven
   languages), `snippet` (read/react/set examples in seven languages) and
   `loaderStyle` (list/apply/surprise/palette/addPage/export/import visual
   loading-screen styles from `loaderStyles.js`; UI templates only) and
   `capabilities` (report/exportCheck/share/importBundle/drawing from
   `capabilities.js` + `projectBundle.js`; UI-only export audit, community
   bundles, build-from-drawing), `loginFlow` (10 login styles + multi-page
   flows from `loginFlows.js`; UI only, credentials never stored/sent),
   `redirect` (goto/https button audit/add/nav), `trainerPreset` (8
   single-player UI presets from `trainerPresets.js`), `licensing`
   (redeem/status/HWID/admin pages + masked helpers from `licensing.js`;
   secrets host .env only), `plugins` (declarative manifests, disabled by
   default, never code; keyless API URL builders from `plugins.js`) and
   `assistant` (talk/plan/create/edit/explain/buildCheck/fix, multi-turn
   context, review/undo-safe, honest offline labeling; provider chat uses
   the user's own key/host-held secrets). The
   `batch` tool runs up to 12 local tools in order against one threaded project;
   `$last`, `$lastWidget`, `it` and `$lastPage` resolve to ids found by earlier steps.
   Slash shortcuts (`/doctor`, `/fix`, `/validate`, `/bulk`, `/kit`, `/widget`,
   `/menu`, `/edit`, `/usage`, `/snippet`, `/page`, `/theme`, `/action`, `/code`, `/loader`, `/caps`, `/share`, `/export-check`, `/login`, `/flow`, `/redirect`, `/trainer`, `/redeem`, `/plugins`, `/apis`, `/assistant`, `/tidy`, `/snap`) map to the
   same tools; separate several with `;` or `|` for a plan. Natural compound
   requests using "then" or "a … and a …" also build a `batch` plan.
   The composite `doctor.fix` is a **plan → act → verify** loop: doctor → targeted
   repairs (geometry, duplicate IDs, unbalanced markers, missing/stale start page,
   broken actions and references, low contrast) → doctor again. It never mutates the
   input project and returns a reviewable diff. Every tool returns a structured
   result with a human `summary`.
8a. **Language coverage is AI-facing only.** Export targets remain C++/C#/Rust with
   all load-bearing identifiers intact. `usage` and `snippet` additionally emit
   illustrative JavaScript/TypeScript/Python/Go examples through a generic `wicked`
   adapter; they are never built or executed by the app and say so in their output.
8b. **Interface presets stay on the buildable path.** `menus.js` owns `MENU_TYPES`;
   the `nui` preset models a glass/web overlay with banner, tabs, themed switches,
   ranges, divider and status footer using existing widget types. Wording such as
   "GUI", "DUI", "IMGUI", "NUI", "web menu", "Sosa-style" and "NexusVibes" routes to
   this preset. Its `webglass` style presets live in `stylePresets.js` and only set
   props that C++/C#/Rust codegen already understands. `banner`, `divider`, `footer`
   and `panel` are menu item types; generated menu source keeps the existing markers.
9. **Writes are reviewable.** Tools that change the project return a full `project` for
   the existing preview → Apply/Discard/Undo flow. `bulkEdit.set` only accepts the
   whitelist `x, y, w, h, opacity, locked, hidden, text` — never arbitrary keys.
   `addWidget.props` and `action.fields` are filtered to keys valid for the target
   widget/action type. `code` never executes source text; it only stores it.
10. **Catalog is Ask-mode only.** `toolCatalogText()` is appended to the Ask system
    prompt in `withOptions()`; the Edit patch format and its load-bearing strings are
    untouched. Ask-mode chips advertise audit, add-widget, new-page and theme intents;
    each chip text must still route through `detectToolRequest()`.
 11. **Diff preview + dry run.** Every write result carries a pure `diff` (pages/widgets/
    settings/actions added, removed, changed; `formatToolDiff()` renders it as compact
    `+ / ~ / -` lines on the tool card). Read-only tools (`doctor`, `validate`, `code read`,
    `usage`, `snippet`) carry no `diff` and no `project`. With `aiDryRun` on, `pToolFlow()` shows the diff and
    a "Dry run — nothing was applied" badge but **never** sets `pending`, so no Apply
    button appears and the project is untouched. Default off; toggle lives in AI settings.

## Load-bearing strings (enforced by `test-ai-contract.js`)

`app/src/main/ai.cjs`:
- `pLocal`, `"wicked-local"`, `function localAiEdit`, `function localAiAnswer`
- `kitPatchFromRequest`, `kitAnswerFromRequest`, `lexiconPatchFromRequest`
- `Batch requests work too: rename text across all pages`
- `restyle every page with a named theme`, `convert widget types project-wide`
- `No API key or internet connection is required.`

`app/src/shared/ai.js` (note the literal `\x20` escapes — the file encodes spaces this way):
- `Batch\x20requests:`, `rename\x20text\x20across\x20all\x20pages`
- `restyle\x20all\x20pages`, `convert\x20widget\x20types`
- `editSystemPrompt`, `applyAiResult`, `parseAiJson`

`app/src/shared/uikit.js`:
- `findKitControl`, `lexiconPatchFromRequest`, `kitPatchFromRequest`,
  `kitAnswerFromRequest`, `KIT_CREDITS`, `listKits`

`app/src/shared/aiTools.js`:
- `AI_TOOLS`, `AI_TOOL_WORKFLOWS`, `toolCatalogText`, `detectToolRequest`,
  `parseToolCall`, `runAiTool`, `doctor.fix`, `bulkEdit`, `applyKit`,
  `addWidget`, `page`, `theme`, `action`, `code`, `widget`, `usage`, `snippet`, `batch`,
  `withMarkers`, `cleanCodeSnippet`, `diffProjects`, `formatToolDiff`,
  `parseSlashCommand`, `detectToolPlan`, `loaderStyle`, `capabilities`, `AI_TOOLS_VERSION = 12`, `loginFlow`, `redirect`, `trainerPreset`, `licensing`, `plugins`, `assistant`, `buttons`, `vfx`

`app/src/renderer/js/editor/ai.js` (minified — structural needles only):
- `toolCatalogText`, `detectToolRequest`, `parseToolCall`, `runAiTool`,
  `aiChipRow`, `pToolFlow`, `ai-tool-card`, `ai-tool-findings`,
  `formatToolDiff`, `aiDryRun`, `ai-tool-diff`, `ai-dry-run`

`app/src/renderer/js/store.js`, `aitab.js`, `styles/editor.css` (dry-run wiring):
- `'aiDryRun':![]`, `ai.optDryRun`, `v('aiDryRun')`, `.ai-tool-diff`, `.ai-dry-run`

## Safe edit recipe

1. Change **one** literal at a time. The files use mixed quote characters
   (`"..."`, `'...'`, backticks) and bracket notation (`obj["key"]`) to survive old
   minifiers — copy the surrounding quote style exactly.
2. After each edit run `node --check app/src/main/ai.cjs`, then
   `node test-ai-contract.js`, then `node regression.mjs`. A paren/bracket slip shows up
   immediately rather than at release time.
3. Add a behavioural case to `regression.mjs` for every new intent (see the
   `aiPrompts`, `advancedAiCases` and `batchAiCases` tables). The structural guard only
   protects existing behaviour; new behaviour needs its own test.
4. If a prompt string changes, update **both** the `ai.cjs` local-provider note and the
   `shared/ai.js` system prompt, plus this contract's string list and the guard.
5. Never reformat the whole file "for readability" without a byte-for-byte behavioural
   diff — that is how the missing-paren bug happened.

## Verification command

```
node test-ai-contract.js     # structural needles + syntax of the provider
node test-ai-tools.mjs        # offline tool registry + diff + plan/act/verify loop behaviour
npm test                      # full gate, including all AI behaviour tests
```

On Windows use `npm.cmd test` (bare `npm` is a PowerShell alias that breaks here).
Piping its stderr through `Select-String` can make the shell report exit 1 even when QA
passes; `npm.cmd test | Out-Null; $LASTEXITCODE` is the reliable success check.
