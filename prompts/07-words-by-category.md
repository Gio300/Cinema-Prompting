---
id: 07-words-by-category
title: Prompting words by category
category: index
branches: [gameplay-prompts, creative-ux]
tags: [vocabulary, categories]
keywords: [vocabulary, categories, cinematic, gameplay, ui, controls, shaders, physics, audio, architecture, performance, realistic]
accounts: [pragmaticcoder.ai, speedy_devv]
sources: [kept reels]
free_stack: true
---
# 07 — Prompting words by category

Every kept prompting word from the reels, grouped the way the team builds. Each word is free to use and maps to Three.js / WebGL / WebXR / Canvas / GLSL / HTML5 or an open-source library.

## Cinematic / visuals
soft shadows · procedural noise · normal maps · roughness · high-poly mesh · ambient occlusion · clear coat · planar reflection · volumetric fog · motion blur · emissive bloom · ACES tone mapping · contact shadows · anisotropic shading · grass instancing · slow motion · continuous zoom · light shafts · warm key light · filmic look

```
Cinematic look for DELETE — Agent Wars: soft shadows from a low warm sun, procedural noise and normal maps on surfaces, roughness variation, ambient occlusion in corners, clear coat on armor, planar reflections on wet floors, volumetric fog with light shafts, motion blur on fast moves, emissive bloom on lasers and neon, ACES tone mapping.
```

## General gameplay
motion matching · foot locking · inverse kinematics · motion warping · impulse physics · Magnus effect · predictive targeting · cloth simulation · enemies start thinking · hit-stop · behavior states

```
Gameplay feel for DELETE — Agent Wars: motion matching locomotion, foot locking with inverse kinematics, motion warping on strikes, impulse physics with hit-stop, Magnus curve on spinning projectiles, predictive targeting for enemies, cloth on banners, and enemy state machines so enemies start thinking.
```

## UI / UX
menus · reactive UI · HUD overlay · scroll reveal · draw-itself reveal · mini-game previews · native dialog · popover · answer first · numbered steps

```
UI for DELETE — Agent Wars: HTML/CSS HUD over the canvas, clear menus, a full-screen mini-game browser with previews that reveal as the player scrolls, native <dialog> and popovers, readable on mobile, one obvious next action on every screen.
```

## Controls / interaction
foot placement · contact frame · look-ahead camera · broadcast camera · drag to rotate · thumb controls · reduced motion

```
Controls for DELETE — Agent Wars: responsive movement, feet planted with inverse kinematics, strikes warped to land on the target, a damped follow camera with look-ahead, touch thumb-stick and drag-to-look on mobile, controller support in WebXR, and a reduced-motion option.
```

## Shaders (GLSL)
procedural noise · normal mapping · roughness · anisotropic shading · clear coat · fresnel-style gloss · emissive · fog raymarch · wind sway for instanced grass

```
Write GLSL for Three.js ShaderMaterial / onBeforeCompile: fbm noise breakup, normal-mapped detail, roughness variation, anisotropic highlights on grass and metal, emissive glow, and wind sway on instanced grass. Keep it cheap enough for mobile.
```

## Physics
impulse physics · Magnus effect · cloth simulation · fixed time step · particles · debris · gravity · collision

```
Physics for DELETE — Agent Wars with an open-source engine (cannon-es or Rapier) or a small custom solver: impulses at contact points, Magnus force on spinning projectiles, Verlet cloth for flags, fixed time step, particle debris on impacts.
```

## Audio
hit weight · impact sound · captions · voiceover (browser speech) · lag-free playback
(The reels barely cover audio. These are the usable hooks: tie sound to impulse strength, and use free browser audio.)

```
Audio for DELETE — Agent Wars using the free Web Audio API: impact sounds scaled by impulse strength, a short low hit on hit-stop, ambient loops per area, spatial audio for nearby enemies. Use only free or self-made sounds.
```

## Architecture
networking · player data · save and rejoin · live reload · lint · format · type check · ready-made open-source packages · one-command tooling · cuts the lag · build → play → read error → fix · code mode (one script, one summary)

```
Architecture for DELETE — Agent Wars: ES modules, Vite live reload, versioned saves, a small WebSocket multiplayer layer with interpolation, ESLint + Prettier + type checks, one npm script that runs all checks, and Playwright smoke tests that load the game and report console errors.
```

## Overall usage (how to prompt)
"Make it realistic" is a wish; name the technique · symptom → technique · hand it the whole job · prompt auditing · decision criteria · minimal harness · software factory pipeline · parallel split · loop engineering · drift check · answer first · least code · see the app and test it · one script instead of many steps

```
Before building, audit this prompt for vague words and replace each one with a named technique. Then do the whole job, test it in the browser, fix failures, and answer with the result first.
```

## Performance (added from @miftahul_islam_efaz reel DhfQSeLOUiq)
frustum culling · occlusion culling · draw call batching · level of detail · billboard impostors · light baking · object pooling · mesh quantization · trim sheets · tree shaking · audio synthesis · procedural generation

```
The game is slow. Apply frustum culling, occlusion culling, draw call batching, level of detail, billboard impostors, light baking, object pooling, mesh quantization, trim sheets, tree shaking, audio synthesis and procedural generation, one at a time, and report frame time after each. Keep the look. Free tools only.
```

## Game look, later reels (added from @adilet.fndr)
procedural instancing · PBR textures · planar reflections · emissive bloom · volumetric light · color grading · procedural geometry · atmospheric scattering · volumetric clouds · GPU particles · motion blur · high-poly modeling · layered materials · golden hour lighting · height fog · photorealistic textures · kitbashing · edge wear · fresnel reflections · HDR lighting

```
Upgrade the scene with procedural instancing, PBR textures, planar reflections, emissive bloom, volumetric light and color grading. For flight scenes add procedural mountains, atmospheric scattering, volumetric clouds, GPU particles and motion blur. For vehicles add kitbashing, edge wear, fresnel reflections and HDR lighting. Three.js, GLSL and Blender only.
```

## Desert realism & UI micro-interactions (added from @waithowstudio)

**New realism words (`DhYeoWMJ5kE`):** subsurface scattering · water caustics · Fresnel rim light (plus rust-vs-chrome roughness split and soft directional grounding shadows)

**UI micro-interactions (`DhIwKPMp4m1`):** toggle squash · hold to confirm · magnetic button · tab pill glide · skeleton handoff · button to progress · origin-aware menu · search expand · velocity tilt · liquid heart

**Director workflow (`DhV9BgrpTFI`):** shot-by-shot storyboard lock before rendering · sentence-level revisions (tighter orbit, bigger headlines, sharper contrast, moody obsidian dark)
