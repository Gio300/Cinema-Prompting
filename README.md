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

## Added from @speedy_devv

| File | What it holds | Source reels |
|---|---|---|
| [prompts/09-speedy-coded-explainers.md](prompts/09-speedy-coded-explainers.md) | One sentence → script → scene list → every frame in code → voice → render; film stages; 3 steps; explainer visual vocabulary | 7, 8, 19, 21, 28, 35, 36, 37, 39, 40, 41, 43 |
| [prompts/10-speedy-reference-and-retention.md](prompts/10-speedy-reference-and-retention.md) | Three inputs before a video (keyframes, timestamps, transcript); retention rewrite | 12, 25 |
| [prompts/11-speedy-feedback-loops.md](prompts/11-speedy-feedback-loops.md) | Complaint mining, question mining, learn-from-results loop, quiz hooks | 4, 5, 6, 11, 14, 16, 18, 22, 24 |
| [prompts/12-speedy-blender-walkthrough.md](prompts/12-speedy-blender-walkthrough.md) | Floor plan → Blender model → camera path → walkthrough, no paid video model | 26 |
| [tools/speedy-free-tools.md](tools/speedy-free-tools.md) | Free tools: Blender, FFmpeg, local Whisper, Canvas/Three.js, MediaRecorder, Web Speech, Piper, Crawl4AI; excluded paid items | 12, 15, 26, 43 |

**@speedy_devv filter result:** 44 reels reviewed. **25 kept**, **19 dropped** (explainers and news with no prompting skill, a hacking roundup, paid services). See the @speedy_devv section in [sources.md](sources.md).
