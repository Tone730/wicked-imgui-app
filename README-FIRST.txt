==========================================================
 WICKED-BUILDER v2.15.0  —  READ ME FIRST
==========================================================

WHAT THIS IS
------------
Wicked-Builder is a visual ImGui/menu builder for Windows.
Design loader and tool windows in the editor, then export
ready-to-compile C++, C# or Rust projects.

HOW TO RUN
----------
1. Extract this entire folder anywhere (e.g. C:\Wicked-Builder).
2. Open the  dist  folder.
3. Double-click  Wicked-Builder.exe.
   - No install, no account, no internet required.
   - If SmartScreen asks, choose "More info" -> "Run anyway".

WHATS NEW IN 2.15.0
-------------------
- Animations/VFX lab: 20 VFX presets, 12 animation
  choreographies, 12 theme packs (theme+VFX+animation),
  8 widget packs, motion audit/fix, reduced-motion.
  Try /vfx, /anim anim-cascade, /themepack, /widgetpack.
- 24 offline AI tools. Downloadable ZIP is still 2.11.6
  until the Windows package is built and published.

WHATS NEW IN 2.14.0
-------------------
- Button lab: 24 button styles + 10 button packs (primary,
  confirm, social, nav, tabs, toolbar, pagination, stepper,
  status, icon row), button audit + safe fix. Try /buttons,
  /buttons pack-social, /buttons audit in the AI bot.
- 44 loader styles, 16 login styles, 12 single-player trainer
  presets. 219 templates total. 23 offline AI tools.
- Downloadable ZIP is still 2.11.6 until the Windows package
  is built and published.

WHATS NEW IN 2.13.0
-------------------
- 32 loader styles, 10 login styles + multi-page login flows
  (login -> products -> launch -> home) with redirect buttons,
  8 single-player trainer presets, and redeem-key / key-status /
  HWID-reset / license-admin pages. 197 templates total.
- The offline AI bot can talk, plan, create, edit, explain and
  build-check: try "make a login flow with products",
  /trainer trainer-story, /redeem, /redirect audit, /tidy.
- Declarative plugins (install disabled, never run code) and
  keyless avatar/photo/placeholder URL builders.
- Login/redeem pages are UI templates only: nothing stores or
  sends credentials or keys. Downloadable ZIP is still 2.11.6
  until the Windows package is built and published.

WHATS NEW IN 2.12.0
-------------------
- 20 new visual loader styles: Aurora Orbit, Terminal Boot,
  Waveform Pulse, Skeleton Pulse, Checklist Steps, Cinematic
  Bars, Pixel Quest, Liquid Fill, Starfield Drift, Blueprint
  Grid, Sunset Wave, Mono Ring, Neon Tunnel, Forest Mist,
  Candy Pop, Carbon Steel, Hologram Deck, Royal Gold,
  Ice Crystal and Lava Flow. 162 templates total.
- The offline AI bot can build them for you: try
  "make an aurora orbit loader", "apply aurora orbit palette",
  "list loader styles", or /loader terminal-boot.
- Ask the AI /caps for languages (C++/C#/Rust), backends
  (DX9/DX11/DX12/OpenGL/Vulkan), widgets and backgrounds;
  /export-check for a UI-only export check; /share for a
  community bundle. F6 tests in-app, F5 builds & runs.

WHATS NEW IN 2.11.6
-------------------
- 6 brand-new widget types, fully editable and exportable:
  Minimap, Gauge, Tree view, Log panel, Crosshair and User row.
  They live in the widget palette under "Wicked Extras" and have
  full property inspectors with content hints.
    - Minimap   : square tactical map, grid, POI markers,
                  player arrow and view cone
    - Gauge     : circular dial with arc, needle and value
    - Tree view : collapsible hierarchy (Parent > Child; ...)
    - Log panel : timestamped console with INFO/OK/WARN/ERROR
                  severity colouring
    - Crosshair : overlay crosshair (dot, gap, length, thickness,
                  outline, T-mode, ring)
    - User row  : avatar + name + subtitle + status dot
- 3 new showcase templates:
    - Ops Deck    (control room: service tree, health gauges,
                  sector map, operator rows, live console)
    - Sight HUD   (overlay: crosshair, zone map, FPS gauge,
                  loadout readout, event log)
    - Sentinel    (secure-boot loader: key entry, device code,
                  handshake log, bound session row)
- ESP Loader enhanced with minimap, FPS gauge, crosshair,
  operator row, event log and an ESP v4 chip.
- 136 templates total (28 window + 108 loader) — zero duplicate
  structures, unique widget IDs everywhere.

FIXES
------
- Colours on the v2.11.5 widgets (radar, waveform, key-value,
  LED, segment bar) were resolving to white. A literal hex was
  being passed where a theme role was expected; all of them now
  use their intended colours.
- The test harness silently passed any assertion that returned a
  description string instead of failing. It now fails correctly,
  and the suite grew from 941 to 1005 real checks.
- New QA gate: every registered widget type must be wired through
  the whole pipeline (registry -> runtime style -> renderer ->
  palette -> label -> code generation). An unwired type can no
  longer ship as a widget that renders as nothing.

OFFLINE / PRIVACY
-----------------
- The app and the AI assistant work fully offline.
- No sign-in, license key or remote backend is required;
  Pro features are pre-unlocked in this build.
- Community template packs are shared by hand using
  Import/Export (offline files). Nothing is uploaded.

FOLDERS
-------
dist\                     The application. Run Wicked-Builder.exe.
licenses\                 Third-party license texts.
THIRD-PARTY-NOTICES.txt   Third-party notice list.

Project source: https://github.com/Tone730/wicked-imgui-app
Releases:       https://github.com/Tone730/wicked-imgui-releases
==========================================================
