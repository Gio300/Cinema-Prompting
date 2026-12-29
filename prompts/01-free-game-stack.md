---
id: 01-free-game-stack
title: The free open-source game stack
category: gameplay
branches: [gameplay-prompts, tools-and-resources]
tags: [game stack, open source, build loop]
keywords: [stack, opensource, threejs, webgl, physics, buildloop, tools]
accounts: [pragmaticcoder.ai]
sources: [DhejM7UOCcK]
free_stack: true
---
# 01 — The free open-source game stack (reel 1)

Source: reel 1, https://www.instagram.com/reel/DhejM7UOCcK/
Original topic: 14 free GitHub repos plugged back into a Roblox game one by one, so you can see what each one gives the AI.

The reel is about Roblox/Luau. Roblox Studio is a free but proprietary platform, so the 14 repos are **not** used as-is. Each one is converted below into the job it does, and then into a free/open-source equivalent on our stack (Three.js / WebGL / WebXR / Canvas / HTML5). The prompting idea that survives: **give the AI the named building block and the loop that checks its own work**, instead of "make a game".

## The 14, converted

| # | Reel item | What it gives the AI | Free/open-source equivalent for DELETE — Agent Wars |
|---|---|---|---|
| 1 | Roblox Studio MCP | Hands inside the engine: build, press play, read the error, fix it | Playwright (open source) driving the local game in headless Chromium: load, play, read console errors, screenshot, fix |
| 2 | Game boilerplate | Networking and player data already wired so friends can join | Three.js + a small WebSocket layer (open source `ws` or Socket.IO) with a shared player-state object |
| 3 | Roblox dev skill | Examples that were actually run, so generated code works | A project skill file of tested snippets (movement, camera, pickup) the AI must copy from |
| 4 | Rojo | Edit one file, the running game updates live | Vite dev server with hot reload (open source) |
| 5 | ProfileStore | Save on quit, restore on return, block dupes | Versioned save in IndexedDB/localStorage, server-authoritative inventory, idempotent pickup ids |
| 6 | Enemy brain | Enemies start thinking | Behavior trees / utility AI / steering (three.js examples, Yuka or a small hand-written state machine) |
| 7 | Game-dev agent skills | The AI learns game design | A design brief + this repo's prompt files loaded before building |
| 8 | Selene | Static analysis catches bugs | ESLint (open source) |
| 9 | StyLua | Consistent formatting | Prettier (open source) |
| 10 | Luau LSP | Flags the mistake before you run it | TypeScript check (`tsc --noEmit`) or JSDoc + `// @ts-check` |
| 11 | Fusion | Reactive menus | Plain HTML/CSS HUD over the canvas, or a tiny reactive store; no paid UI kit |
| 12 | Wally | Ready-made packages | npm packages that are free and open source (three, cannon-es or rapier.js, howler.js) |
| 13 | Rokit | Every tool installed by one command | One `package.json` script / Makefile that installs and runs lint, typecheck, test |
| 14 | Blink | Cuts network lag | Binary messages, client prediction, interpolation, interest management |

## Prompting words taken from this reel
build → hit play → read the error → fix it · networking · player data · tested examples · live update · save and rejoin · dupers locked out · enemies start thinking · game design · catches the bugs · cleans up the mess · flags it before you hit it · menus · ready-made parts · every tool, one command · cuts the lag

## Usable prompt — DELETE — Agent Wars

```
Build this feature for DELETE — Agent Wars in Three.js (WebGL), plain JavaScript modules, no paid services or paid APIs.
Work in a loop: build, run the game in headless Chromium with Playwright, read the console errors, fix them, and repeat until the console is clean.
Use only free open-source packages from npm. Keep saves versioned in IndexedDB so a player who quits and rejoins still has their gear, and make pickups idempotent so nothing can be duplicated.
Give enemies a small state machine (idle, patrol, investigate, chase, attack, flee) so they start thinking.
Put the HUD in HTML/CSS over the canvas.
Before you finish, run ESLint, a type check, and Prettier, and fix what they report.
Report what you changed and the console output of the final run.
```

## Short version
```
Use the free stack only (Three.js, Vite, Playwright, ESLint, Prettier). Build, play, read the error, fix it. Enemies think, saves persist, HUD is HTML. Show me the clean console.
```
