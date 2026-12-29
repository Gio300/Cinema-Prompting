# Handoff briefs

These are drafts for the parent to deliver. Nothing here has been sent.

## @disco bot — 3D worlds
Use prompts/03 (12 cinematic words), prompts/02 (grass instancing, contact shadows, anisotropic shading, cloth), prompts/06 (coded cinematics) and prompts/08 master visual pass. Apply them to every Agent Wars world and area: lighting, materials, fog, reflections, tone mapping, instanced ground cover.

## @Meta VR — VR scenes
Use prompts/08 "VR scene", prompts/03 with the quality switch, and prompts/02 camera/IK words where avatars move. Keep Quest frame rate first: instancing, LODs, cheap shadows, limited post-processing. Free/open-source only.

## @AIVID — lighting / camera / cinema
Use prompts/03 in order (soft shadows → ACES), prompts/02 broadcast camera, prompts/06 slow motion, continuous zoom and coded physics shots. Use them for trailers, previews and in-game cinematics, made in code.

## @ScrappyGames — mini-games
Use prompts/04 (sprite stacking, scroll-reveal previews, visualize explainers, anti-algorithm ideas, code-made preview clips), prompts/02 gameplay feel words, and prompts/08 "Mini-games". Mini-game browser: full screen, previews that open, free stack only.

## Added from @speedy_devv (not sent)

- **disco bot:** prompts/12 Blender camera-path fly-throughs; prompts/09 exploded view, cutaway, camera path.
- **Meta VR:** prompts/12 walkthrough path for guided tours; prompts/11 complaint/question mining on comfort and controls.
- **AIVID:** prompts/09 coded explainer pipeline and film stages; prompts/10 keyframes + timestamps + transcript, retention rewrite.
- **ScrappyGames:** prompts/11 complaint mining and question mining for controls; prompts/09 quiz hooks and step sequences.
- All four: after applying, test for lag and bugs with the VLM + Docker + LLM check; next runs, simplify controllers and interaction.

## Added from @adilet.fndr and @miftahul_islam_efaz (not sent)

- **disco bot:** prompts/adilet-game-look-words.md for city, sky and vehicle looks; prompts/adilet-performance-twelve-words.md so big worlds stay fast.
- **Meta VR:** prompts/adilet-performance-twelve-words.md first (culling, LOD, impostors, light baking, pooling, quantization). Keep Quest frame rate stable. Then prompts/adilet-game-look-words.md with the cheaper options. Free/open-source only.
- **AIVID:** prompts/adilet-coded-reel-skill.md and prompts/adilet-game-build-and-playtest.md content plan, made with code, Playwright recording and FFmpeg.
- **ScrappyGames:** prompts/adilet-game-build-and-playtest.md and the performance words.

## Added from @al.ghaili.ai (not sent)

- **disco bot:** prompts/al-ghaili-make-it-realistic.md. Give the assistant the look-word files as the pack, say "make it realistic", and require it to pick upgrades, build them, and fix what its own check finds.
- **Meta VR:** same method, but keep Quest frame rate first. After the look pass, apply prompts/adilet-performance-twelve-words.md if the scene slows down. Free/open-source only.
- **AIVID:** use the self-check step (look at the result, name what looks wrong, fix it) on cinematic shots.
- **ScrappyGames:** same three-word trigger on browser mini-games, picking only upgrades that fit that game.


## Added from @xv.council and @peek.engineer (not sent)

- **disco bot:** prompts/xv-council-space-twelve-words.md for space scenes. Name the twelve words instead of saying "make it look real", add them in order, screenshot after each.
- **Meta VR:** prompts/xv-council-space-twelve-words.md with the cheaper options and a quality switch, then prompts/adilet-performance-twelve-words.md if the scene slows down. prompts/peek-engineer-npc-motion-blocks.md for crowds, with shared skeletons and limited physics on Quest.
- **ScrappyGames:** prompts/peek-engineer-npc-motion-blocks.md for enemy and civilian crowds: layered motion blocks, varied reactions, active balance instead of instant ragdoll.
- **AIVID:** prompts/xv-council-space-twelve-words.md for the look of space shots in trailers.

## Update 2026-12-29 — @waithowstudio + One-Word Lookup

- **New prompts:** `prompts/waithow-desert-realism-twelve-words.md` (adds subsurface scattering, water caustics, Fresnel rim light), `prompts/waithow-storyboard-first-direction.md` (lock a shot-by-shot storyboard before rendering + one-sentence director notes), and `prompts/waithow-ui-micro-interactions.md` (10 zero-dependency CSS/SVG/JS UI micro-interactions including Hold to Confirm, Tab Pill Glide, Origin-Aware Menu, Button to Progress, Skeleton Handoff).
- **One-word lookup:** Use `keywords.json`, `KEYWORDS.md`, or `node scripts/lookup.mjs <word>` (e.g. `realistic`, `fog`, `pooling`, `cinematic`, `jump`, `magnetic`, `storyboard`) to get the exact engineering interpretation and only the matching prompt files without scanning the repo.
