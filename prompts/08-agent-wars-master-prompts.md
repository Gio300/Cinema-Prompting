---
id: 08-master-prompts
title: Master prompts for DELETE — Agent Wars
category: masters
branches: [cinema-prompts, gameplay-prompts]
tags: [master prompt, agent wars, vr]
keywords: [master, agentwars, vr, quest, minigames, cinematic, gameplay]
accounts: [pragmaticcoder.ai]
sources: [kept reels]
free_stack: true
---
# 08 — Master prompts for DELETE — Agent Wars

Copy one of these into the build assistant. All assume the free/open-source stack.

## Full visual + gameplay pass
```
You are upgrading DELETE — Agent Wars, a Three.js/WebGL game that also runs on mobile and in WebXR on Quest. Use only free, open-source libraries and assets.

Visuals, add by name: soft shadows (low warm sun), procedural noise, normal maps, roughness variation, detailed meshes with LODs, ambient occlusion, clear coat on armor and vehicles, planar reflections on wet surfaces, volumetric fog, motion blur on fast motion with the player kept sharp, emissive bloom on lasers and neon, ACES tone mapping.

Gameplay, add by name: motion matching, foot locking, inverse kinematics for feet on slopes, motion warping on strikes, impulse physics with hit-stop and camera shake, Magnus effect on spinning projectiles, predictive targeting for enemies, cloth simulation for banners, contact shadows under characters, grass instancing with anisotropic shading outdoors, broadcast-style follow camera.

Process: build, run in headless Chromium with Playwright, read console errors, fix, repeat. Run lint, format and type checks. Add a quality switch (low/medium/high). Answer with what changed first, then the check results.
```

## Mini-games
```
Design and build a mini-game for DELETE — Agent Wars in Canvas or Three.js, free stack only.
First give 5 ideas, cross out the 2 most predictable, and build the most original one.
Include: goal, controls (touch and keyboard), win/lose condition, score, a sprite-stacked or 3D preview that can be spun, and a short coded preview clip.
Test it in the browser and fix errors before reporting.
```

## VR scene
```
Build a WebXR scene for DELETE — Agent Wars on Quest using Three.js, free stack only.
Use baked or cheap lighting, contact shadows, ambient occlusion where affordable, fog for depth, emissive accents without heavy bloom, and ACES tone mapping.
Keep 72–90 fps: LODs, instancing, limited shadow casters, and a low-quality fallback.
Controllers: grab, point and teleport or smooth move with comfort options.
```
