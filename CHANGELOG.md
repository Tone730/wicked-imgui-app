# Changelog

The one-command publish pipeline (in `..\wicked-imgui\tools\publish.ps1`) reads the
newest `## [<version>]` section below. Every `- [Tag] text` bullet becomes one
`changes` entry in the dashboard's `js/release.js`. Keep bullets on a single line.
When a section for the version being published does not exist, the pipeline keeps
the existing `changes` array unchanged.

## [2.15.0] - 2027-01-01

- [VFX] Animations/VFX lab (`app/src/shared/vfxLab.js`): 20 VFX presets (aurora, starfield, sakura, fireflies, snowfall, bubbles, confetti, hearts, matrix, glitch, CRT scanlines, lightning, fireworks, meteors, vortex, plasma, DNA, hex grid, ripples, reduced-motion) and 12 animation choreographies (cascade, waterfall, sweeps, pop, bounce, zoom, gentle fade, pulse, snappy, cinematic, none) with staggered entrances, open/page transitions and intensity scaling. Existing background/window/widget fields only, so exports stay buildable. Motion audit (heavy/fast/strong effects, runaway delays) and safe fix (caps only, never deletes).
- [Themes] Twelve theme packs applying theme + matching VFX + choreography together (Wicked Aurora, Dracula Storm, Tokyo Rain, Sakura Dream, Ocean Depths, Gold Royale, Cyber Glitch, Arctic Calm, Ember Sparks, Retro CRT, Catppuccin Soft, Mono Focus). Reduced-motion/Mono Focus turns effects and animations off.
- [Widgets] Eight widget packs from existing widget types: stats row, settings block, profile card, media controls, status strip, form block, search + results, rating block — staggered entrance, toast actions on buttons.
- [Local AI] New offline `vfx` tool (24 total, AI_TOOLS_VERSION 12): list/vfx/anim/themePack/widgetPack/audit/fix/export/import, `/vfx`, `/anim`, `/themepack`, `/widgetpack`, and natural language ("apply matrix rain vfx", "reduced motion please", "audit my animations").

## [2.14.0] - 2027-01-01

- [Buttons] Button lab (`app/src/shared/buttonLab.js`): 24 button styles and 10 ready-made button packs (primary/secondary, confirm/delete, social links, nav row, tab row, toolbar, pagination, wizard stepper, status actions, icon row), button audit (dead/tiny/duplicate-label/low-contrast) and safe fix (grow targets, tooltips, hand cursor). Style JSON export/import. Existing button props only, so exports stay buildable.
- [Templates] Twelve more loader styles (44 total), six more login styles (16 total) and four more single-player trainer presets (racing/survival/platformer/city builder, 12 total). 219 templates total (34 window + 185 loader).
- [Local AI] New offline `buttons` tool (23 total, AI_TOOLS_VERSION 11): list/apply/pack/audit/fix/export/import, `/buttons`, `/buttonpack`, and natural language ("add social buttons", "audit my buttons", "apply neon outline button style").

## [2.13.0] - 2027-01-01

- [Templates] Twelve more loader styles (Violet Split, Emerald Sidebar, Solar Hero, Compact Pill, Crimson Split, Ocean Sidebar, Magenta Hero, Mint Compact, Graphite Orbit, Amber Terminal, Rose Steps, Arctic Wave) with four new layouts (split/sidebar/hero/compact) plus version/footer text and custom Cancel/Retry labels. 32 loader styles, 197 templates total (34 window + 163 loader).
- [Templates] Ten login-loader styles and multi-page flows (login → product selection → launch/progress → home, welcome and key variants) with redirect/navigation buttons and validated https link buttons. UI templates only — credentials are never stored or sent.
- [Templates] Eight single-player trainer presets (story, sandbox, photo, accessibility, practice, retro, cozy, own-game mod menu) with Trainer/Hotkeys/Profiles pages. UI/config state only, clearly labeled single-player.
- [Templates] Redeem-key, key-status/expiry/device-limit, HWID reset-request and license-admin pages for your own software licensing. Keys/HWIDs shown masked, seller keys stay in host .env, resets audited.
- [Local AI] Six new offline tools (22 total, AI_TOOLS_VERSION 10): loginFlow, redirect (audit/add/nav), trainerPreset, licensing, plugins and assistant (talk/plan/create/edit/explain/buildCheck/fix, multi-turn context, review/undo-safe, no silent fallback). Try /login flow, /trainer trainer-story, /redeem, /redirect audit, /tidy.
- [Plugins] Declarative plugin manifests (templates/themes/presets/chips) install disabled until explicitly enabled; no code execution. Keyless API URL builders: DiceBear, Lorem Picsum, Placehold.co, UI Avatars (no signup/key, offline tools never fetch).
- [Editor] bulkEdit snap/tidy/overlaps builder tools; export check now flags unsafe links and dangling redirects.
- [Quality] Regression 1075 checks, AI local tools 116, AI contract 104, full QA 9 gates 0 failed. Downloadable portable ZIP is still 2.11.6 until the Windows package is built/hashed and assets attached.

## [2.12.0] - 2027-01-01

- [Templates] Twenty new visual loader styles: Aurora Orbit, Terminal Boot, Waveform Pulse, Skeleton Pulse, Checklist Steps, Cinematic Bars, Pixel Quest, Liquid Fill, Starfield Drift, Blueprint Grid, Sunset Wave, Mono Ring, Neon Tunnel, Forest Mist, Candy Pop, Carbon Steel, Hologram Deck, Royal Gold, Ice Crystal and Lava Flow. Loading-screen UI only, fully editable and exportable, with custom title/tagline/status/colours and show/hide actions.
- [Templates] 162 templates in total (34 window + 128 loader), unique widget IDs and in-bounds layouts verified for every new style.
- [Local AI] New offline `loaderStyle` tool: list/apply/surprise, palette-only, add-as-new-page, style JSON export/import. Try "make an aurora orbit loader", "apply aurora orbit palette", or `/loader terminal-boot`. Review Apply/Discard flow plus a Loader style suggestion chip.
- [Local AI] New offline `capabilities` tool: languages (C++/C#/Rust), C++ backends (DX9/DX11/DX12/OpenGL/Vulkan), widget/background counts, F6 test + F5 build, UI-only export check, community bundle share/import, and build-from-drawing. Try `/caps`, `/share`, `/export-check`.
- [Quality] QA harness paths are portable now (no hard-coded Windows checkout path): regression, AI tools, visual, compile-export, browser-visual, notices, validate and qa run from any checkout location.
- [Quality] Regression suite: 1038 checks green. AI local tools: 107 checks green. Full QA: 9 gates, 0 failed.

## [2.2.1] - 2026-11-19

- [Fix] Fixed an atomic config-save race on first launch that could fail with `ENOENT` when two writes reused `config.json.tmp`.
- [Export] Fixed the exported Rust stub so `macro_rules!` is declared at module scope and compiles with current `rustc`.
- [Quality] All exported runtime stubs (C++ DX11/DX9/DX12/OpenGL3/Vulkan, C#, Rust) now compile and run cleanly with local toolchains; 455 regression checks and 52 server tests pass.

## [2.2.0] - 2026-11-18

- [Editor] Zoom presets, a PNG canvas snapshot button, toggleable rulers, and grouped widget selection with real hierarchy parenting and ungrouping.
- [Editor] Bulk lock, hide, nudge, group, and offset edits from the inspector and command palette.
- [Local AI] Offline intents now duplicate widgets, align/distribute, apply style presets, attach actions, and generate complete pages (login, settings, dashboards).
- [Export] Single-file interactive HTML mockups, portable theme JSON import/export, and project bundles with embedded assets.
- [Safety] Source export now previews line-level diffs, warns before overwrites, writes SOURCE-DIFF.txt, and backs up every replaced file.
- [Commands] Global and editor command palettes expose all new editor power tools and portability actions.
- [Quality] Functional regression suite expanded to 455 checks; static validation covers the new modules and IPC channels.

## [2.1.0] - 2026-11-18

- [Widgets] Added 8 more design widgets — icon button, divider, stat card, tag input, password, search box, sparkline and status bar — bringing the palette to 42 widgets with live previews and C++/C#/Rust export.
- [Themes] Added Midnight Gold, Retro Terminal, Dracula, Nord, Gruvbox, Catppuccin, Tokyo Night and Rose Pine — 23 selectable themes in total.
- [Effects] Added Plasma, Fireworks, Sakura and Lightning animated backgrounds — 22 effects in total.
- [Templates] Added Team Chat, Login Window and Minimal Loader project templates with matching descriptions in the New Project screen.
- [Local AI] Wicked Local now recognises every new widget, theme and effect by natural language, with expanded offline help.
- [Presets] Added dedicated style presets for all new widgets plus success, warning, danger and info toast styles.
- [Doctor] Project Doctor now flags unknown widget types, unknown themes/effects and duplicate page IDs.
- [Commands] Command palette now exposes all new themes and effects.
- [Dashboard] Verify a downloaded ZIP against its published SHA-256 right in the browser, and browse recent builds from the build-history feed.
- [Quality] Functional regression suite expanded to 439 checks covering new widgets, AI intents, templates, presets and doctor diagnostics.

## [2.0.0] - 2026-11-18

- [Full access] Starts as Wicked Local Pro with every renderer and main-process feature gate unlocked. Sign-in, redeem, and usage are fully local with zero network calls, and update checks honestly report offline mode. No login or key needed.
- [Local AI] Built-in Wicked Local provider works offline: add, edit, delete, and describe widgets, pages, themes, effects, and actions.
- [Export] Fixed legacy ImGui header lookup, asset registration, Rust alias, and C++ asset helpers.
- [Offline runtimes] C++, C#, and Rust runtime source stubs work without the encrypted runtimes.pak key. Settings now discloses that native builds need your own ImGui backend.
- [Widgets] Added badge, stat, rating, stepper, breadcrumb, chip, timeline, avatar, progressring, and toggle.
- [Themes] Added Wicked Violet, Cyber Soda, Paper, Neon Noir, Arctic Glass, Sunset Ember, and Deep Ocean.
- [Effects] Added Rings, Confetti, Hearts, and Comet backgrounds with live previews.
- [Templates] Added Setup Wizard, Loader Splash, Settings, and Branded Loader project templates.
- [Workflow] Project Doctor, settings import/export, shortcut editor, asset cleanup, custom blocks, and command-palette keyboard navigation.
- [Workspace] Clear recents, open app data, reset local settings, copy diagnostics, align/distribute, and duplicate page.
- [Limits] 12 recent projects, 150 custom widgets, 200 undo steps, 500 ms history, and 10/120 second autosave options.
- [Compatibility] All required generated identifiers and @page/@widget markers are preserved.
