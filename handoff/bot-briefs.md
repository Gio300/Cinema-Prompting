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
