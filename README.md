# Cinema Prompting

Prompting words, techniques and prompt frameworks pulled from the Instagram reels of [@pragmaticcoder.ai](https://www.instagram.com/pragmaticcoder.ai), rewritten as clean, usable prompts for **DELETE — Agent Wars** and the rest of the crew's builds.

The core idea from the reels: **"Make it realistic" isn't an instruction. It's a wish.** Name the technique. AI already knows the vocabulary of game developers, game artists and cinematographers; the skill is saying the right word.

## Free and open-source only

Everything in this repo is written for a free/open-source stack:

- Three.js, WebGL, WebXR
- Canvas, GLSL shaders
- HTML5, CSS, Web Audio, Web Speech
- Open-source tooling: Vite, Playwright, ESLint, Prettier, TypeScript checks, cannon-es / Rapier, npm

Anything that needed a paid service, paid API, paid plan, or that could not be converted cleanly to this stack was left out. Roblox-specific repos from reel 1 are kept only as the job they do, mapped to open-source equivalents.

**Filter result:** 46 reels reviewed, top to bottom. **19 kept**, **27 dropped** as paid or not applicable (news, finance, security headlines, paid-plan products, hosted services, topics unrelated to prompting). The reel-by-reel list is in [sources.md](sources.md).

## One-word lookup

Any AI bot or tool can resolve a single word (for example `realistic`, `fog`, `pooling`, `cinematic`, `jump`, `magnetic`, or `storyboard`) directly into the matching engineering instruction and prompt files without scanning the whole repo:

1. **Normalize the word:** lowercase, trim whitespace, and strip spaces, hyphens, and punctuation.
2. **Check `keywords.json`:** look up `keywords[word]`; if missing, resolve `aliases[word]` to its canonical keyword.
3. **Read `interpretation`:** treat that string as what the single word means as a concrete technical instruction.
4. **Open only the listed files:** follow `prompts[].file` (jumping to `prompts[].anchor`) instead of reading unrelated files.
5. **Fall back to `catalog.json`:** if no keyword or alias matches, search `catalog.json` across `tags`, `keywords`, `title`, and `id`.
6. **Optional zero-dependency CLI:** run `node scripts/lookup.mjs <word>` (or `node scripts/lookup.mjs <word> --json`). Human-readable table: [KEYWORDS.md](KEYWORDS.md).

## How to use

1. Pick the file that matches the job.
2. Copy the prompt block.
3. Replace the bracketed parts.
4. Ask the build assistant to apply the named techniques one at a time and show the result of each.

When something looks wrong, use the symptom → word pattern: *feet sliding → foot locking*, *props floating → contact shadows*, *flat ground → grass instancing*.

## Contents

| File | What it holds | Source reels |
|---|---|---|
| [prompts/01-free-game-stack.md](prompts/01-free-game-stack.md) | 14 building blocks, converted from Roblox repos to open-source equivalents, plus a build → play → read error → fix prompt | 1 |
| [prompts/02-gameplay-twelve-words.md](prompts/02-gameplay-twelve-words.md) | 12 gameplay words: grass instancing, anisotropic shading, contact shadows, motion matching, foot locking, inverse kinematics, motion warping, impulse physics, Magnus effect, predictive targeting, cloth simulation, broadcast camera | 2 |
| [prompts/03-cinematic-twelve-words.md](prompts/03-cinematic-twelve-words.md) | 12 cinematic words: soft shadows, procedural noise, normal maps, roughness, high-poly mesh, ambient occlusion, clear coat, planar reflection, volumetric fog, motion blur, emissive bloom, ACES tone mapping | 3 |
| [prompts/04-free-creative-techniques.md](prompts/04-free-creative-techniques.md) | Sprite stacking, scroll-reveal scenes, 3D explainers, anti-algorithm idea picking, code-made preview clips | 21 |
| [prompts/05-prompt-frameworks-and-workflows.md](prompts/05-prompt-frameworks-and-workflows.md) | Whole-job prompting, six agent concepts, drift checks, build-test-fix loop, build order, system layers, ordered prompt sequence, modern web guidance, answer style, Playwright self-testing, code mode | 4, 6, 7, 15, 25, 27, 28, 33, 39, 40, 43, 44, 45 |
| [prompts/06-coded-cinematics.md](prompts/06-coded-cinematics.md) | Slow-motion bursts, continuous zooms, coded physics moments, sketch to prototype | 13, 14 |
| [prompts/07-words-by-category.md](prompts/07-words-by-category.md) | All kept words grouped: cinematic/visuals, gameplay, UI/UX, controls/interaction, shaders, physics, audio, architecture, overall usage | all kept reels |
| [prompts/08-agent-wars-master-prompts.md](prompts/08-agent-wars-master-prompts.md) | Ready-to-paste master prompts: full visual + gameplay pass, mini-games, VR scene | all kept reels |
| [sources.md](sources.md) | Every reel in order, kept or dropped, and why | all 46 |
| [handoff/bot-briefs.md](handoff/bot-briefs.md) | Which prompts go to disco bot, Meta VR, AIVID and ScrappyGames | — |

## Quick vocabulary

**Look like a film:** soft shadows · procedural noise · normal maps · roughness · high-poly mesh · ambient occlusion · clear coat · planar reflection · volumetric fog · motion blur · emissive bloom · ACES tone mapping

**Move like a game:** grass instancing · anisotropic shading · contact shadows · motion matching · foot locking · inverse kinematics · motion warping · impulse physics · Magnus effect · predictive targeting · cloth simulation · broadcast camera

**Work like a studio:** build → play → read the error → fix · tested examples · live reload · save and rejoin · enemies start thinking · lint · format · type check · one command for every tool · cut the lag

**Prompt like a pro:** name the technique · symptom → word · hand it the whole job · audit the prompt · loop: change, test, keep only if better · answer first · least code · let it see and test the app

## Who uses what

- **disco bot (3D worlds):** cinematic 12, ground and cloth words, coded cinematics
- **Meta VR (VR scenes):** VR master prompt, cinematic 12 with a quality switch
- **AIVID (lighting, camera, cinema):** cinematic 12 in order, broadcast camera, slow motion, continuous zoom
- **ScrappyGames (mini-games):** sprite stacking, previews, explainers, idea picking, gameplay feel

## Credit

Prompting words and techniques are drawn from the public reels of @pragmaticcoder.ai. Prompts here are rewritten for DELETE — Agent Wars. Reel 3's street scene credits: Car Concept by Eric Chadwick / DGG (Khronos) and traffic cars by Daniel Zhabotinsky, CC BY 4.0.

## Branch Directory

| Branch | What it holds |
|---|---|
| [main](https://github.com/Gio300/Cinema-Prompting/tree/main) | Everything: @pragmaticcoder.ai prompts, @speedy_devv prompts, tools, sources |
| [cinema-prompts](https://github.com/Gio300/Cinema-Prompting/tree/cinema-prompts) | Cinematic look, coded cinematics, coded explainers, Blender walkthroughs |
| [gameplay-prompts](https://github.com/Gio300/Cinema-Prompting/tree/gameplay-prompts) | Gameplay feel words, free game stack, controls and interaction |
| [framework-prompts](https://github.com/Gio300/Cinema-Prompting/tree/framework-prompts) | Prompt frameworks, workflows, reference inputs, retention and feedback loops |
| [creative-ux](https://github.com/Gio300/Cinema-Prompting/tree/creative-ux) | Creative techniques, explainer visuals, UI/UX words, hooks |
| [tools-and-resources](https://github.com/Gio300/Cinema-Prompting/tree/tools-and-resources) | Free and open-source tools and resources |

Start with [INDEX.md](INDEX.md) or [catalog.json](catalog.json). Topic branches hold only the files for that job, plus INDEX.md and catalog.json.

## Added from @speedy_devv

| File | What it holds | Source reels |
|---|---|---|
| [prompts/09-speedy-coded-explainers.md](prompts/09-speedy-coded-explainers.md) | One sentence → script → scene list → every frame in code → voice → render; film stages; 3 steps; explainer visual vocabulary | 7, 8, 19, 21, 28, 35, 36, 37, 39, 40, 41, 43 |
| [prompts/10-speedy-reference-and-retention.md](prompts/10-speedy-reference-and-retention.md) | Three inputs before a video (keyframes, timestamps, transcript); retention rewrite | 12, 25 |
| [prompts/11-speedy-feedback-loops.md](prompts/11-speedy-feedback-loops.md) | Complaint mining, question mining, learn-from-results loop, quiz hooks | 4, 5, 6, 11, 14, 16, 18, 22, 24 |
| [prompts/12-speedy-blender-walkthrough.md](prompts/12-speedy-blender-walkthrough.md) | Floor plan → Blender model → camera path → walkthrough, no paid video model | 26 |
| [tools/speedy-free-tools.md](tools/speedy-free-tools.md) | Free tools: Blender, FFmpeg, local Whisper, Canvas/Three.js, MediaRecorder, Web Speech, Piper, Crawl4AI; excluded paid items | 12, 15, 26, 43 |

**@speedy_devv filter result:** 44 reels reviewed. **25 kept**, **19 dropped** (explainers and news with no prompting skill, a hacking roundup, paid services). See the @speedy_devv section in [sources.md](sources.md).

## Added from @adilet.fndr

| File | What it holds | Source |
|---|---|---|
| [INDEX.md](INDEX.md) | Start here. Pick a job, open only the matching files | all |
| [catalog.json](catalog.json) | Machine-readable catalog for bots: id, category, tags, branches, path | all |
| [prompts/adilet-performance-twelve-words.md](prompts/adilet-performance-twelve-words.md) | 12 performance words instead of "fix the lag" | @miftahul_islam_efaz reel DhfQSeLOUiq |
| [prompts/adilet-game-look-words.md](prompts/adilet-game-look-words.md) | City, jet, shooter and car look words | DhZ-atpKWaC, Dha4nHfovpc, DhdgpgMxtRl, Dhdyt03KvQv |
| [prompts/adilet-game-build-and-playtest.md](prompts/adilet-game-build-and-playtest.md) | One-paste Three.js game build, AI playtest, content from the recording | Dg9NXseIY0g |
| [prompts/adilet-coded-reel-skill.md](prompts/adilet-coded-reel-skill.md) | One line → script, voice, code animation, captions, self-check, render | coded-reel skill reels |
| [prompts/adilet-agent-setup-and-memory.md](prompts/adilet-agent-setup-and-memory.md) | Setup skills, memory between sessions, usage-limit habits, course order | DeEiGKKIKqB, DeJr2zFIDFG, DhYcPrbEf6t, DhU0NFYETNn |
| [prompts/adilet-launch-checks.md](prompts/adilet-launch-checks.md) | Cost traps, legal checklist, pre-launch prep | Ddi5_OkoiDa, DdyqycEINNe, DeuAHM9oODw |
| [tools/adilet-free-tools.md](tools/adilet-free-tools.md) | 30 free GitHub skills, Open Ultron, excluded paid items | DhSwBWNCHHX, Dg9m87nIzAg |

**@adilet.fndr batch:** 30 posts from @adilet.fndr plus reel DhfQSeLOUiq from **@miftahul_islam_efaz**. **25 kept**, **6 dropped** as paid or not a prompting resource. See [sources.md](sources.md).

Every prompt file now starts with YAML frontmatter (`id`, `title`, `category`, `branches`, `tags`, `accounts`, `sources`, `free_stack`) so a bot can filter without reading the whole repo.

## Added from @al.ghaili.ai

| File | What it holds | Source |
|---|---|---|
| [prompts/al-ghaili-make-it-realistic.md](prompts/al-ghaili-make-it-realistic.md) | Drop a pack of named upgrades, type "make it realistic", let the assistant pick, build, check its own work and fix what looks wrong | reel DhfuXv_APpy |

The 100-prompt file in that reel is comment-gated and was not received. The method is kept, plus the three upgrades visible on screen. Claude in the reel is treated as any coding assistant.

## Added from @xv.council and @peek.engineer

| File | What it holds | Source |
|---|---|---|
| [prompts/xv-council-space-twelve-words.md](prompts/xv-council-space-twelve-words.md) | Twelve space look words: greebles, PBR materials, displacement, volumetric nebula, image-based lighting, atmosphere, shadow maps, plasma exhaust, GPU instancing, HDR bloom, motion blur, color grade | @xv.council reel DhcADdhgt-P |
| [prompts/peek-engineer-npc-motion-blocks.md](prompts/peek-engineer-npc-motion-blocks.md) | Crowd and NPC animation: varied reactions, layered motion blocks, body-type stride scaling, active balance after impact | @peek.engineer reel DgSXyGAuYtE |

The twelve paste-ready prompts in the @xv.council reel are comment-gated and were not received. The twelve words and their descriptions are kept. Claude in that reel is treated as any coding assistant.

### Added from @waithowstudio (2026-12-29)

- [prompts/waithow-desert-realism-twelve-words.md](prompts/waithow-desert-realism-twelve-words.md) — Twelve desert realism words (`DhYeoWMJ5kE`), adding **subsurface scattering**, **water caustics**, and **Fresnel rim light** (`cinema-prompts`, `gameplay-prompts`)
- [prompts/waithow-storyboard-first-direction.md](prompts/waithow-storyboard-first-direction.md) — Storyboard-first one-prompt 3D direction and sentence-level revisions (`DhV9BgrpTFI`, rewritten model-agnostically; `cinema-prompts`, `framework-prompts`)
- [prompts/waithow-ui-micro-interactions.md](prompts/waithow-ui-micro-interactions.md) — Ten high-craft UI micro-interactions in plain CSS/SVG/JS (`DhIwKPMp4m1`; `creative-ux`, `gameplay-prompts`)
