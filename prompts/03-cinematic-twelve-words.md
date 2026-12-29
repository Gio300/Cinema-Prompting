---
id: 03-cinematic-twelve-words
title: Twelve cinematic look words
category: cinema
branches: [cinema-prompts]
tags: [cinematic, lighting, materials]
keywords: [cinematic, realistic, shadows, noise, normal, roughness, highpoly, ao, clearcoat, reflection, fog, blur, bloom, aces, lighting, materials]
accounts: [pragmaticcoder.ai]
sources: [Dhbq3LBhlUg]
free_stack: true
---
# 03 — Twelve cinematic look words (reel 3, the city street reel)

Source: reel 3, https://www.instagram.com/reel/Dhbq3LBhlUg/
Core line: "Say it like a game artist." One grey-box street, twelve words added one at a time, until it looks like a film.

All 12 are standard real-time rendering techniques available free in Three.js and its open-source post-processing add-ons (`three/examples/jsm/postprocessing`, or the open-source `postprocessing` library). None dropped.

## The 12 words, in the reel's order

| # | Word | What it adds (from the reel) | Free Three.js route |
|---|---|---|---|
| 1 | Soft shadows | One low, warm sun with soft edges | `PCFSoftShadowMap` or VSM shadows, low sun angle, warm color |
| 2 | Procedural noise | No more flat color | Noise in the shader (value/simplex/fbm) for variation in albedo and roughness |
| 3 | Normal maps | Every crack catches the light | Normal map textures or noise-derived normals |
| 4 | Roughness | Dry stays dull, wet shines | `MeshStandardMaterial`/`MeshPhysicalMaterial` roughness, lower roughness where wet |
| 5 | High-poly mesh | The box becomes a car | Detailed glTF models (CC0 sources such as Kenney or Poly Haven), bevels, LODs |
| 6 | Ambient occlusion | Every corner goes dark | SSAO/GTAO pass, or baked AO maps |
| 7 | Clear coat | The gloss on real paint | `MeshPhysicalMaterial.clearcoat` |
| 8 | Planar reflection | The road can see the car | `Reflector` on wet ground, or screen-space reflections |
| 9 | Volumetric fog | You can see the air | Fog + light shafts / raymarched fog in a shader, or layered fog planes |
| 10 | Motion blur | The road smears, the subject stays sharp | Velocity-buffer or radial/directional blur pass; keep the hero sharp |
| 11 | Emissive bloom | Flames and lights brighter than white | Emissive materials + `UnrealBloomPass` with a threshold |
| 12 | ACES tone mapping | Now it's a film | `renderer.toneMapping = THREE.ACESFilmicToneMapping`, tuned exposure, sRGB output |

## Usable prompt — DELETE — Agent Wars

```
Turn the grey-box areas of DELETE — Agent Wars into a cinematic scene. Three.js / WebGL only, free assets and open-source libraries only. Add these one at a time and keep each one:
1. Soft shadows from one low, warm key light.
2. Procedural noise so no surface is a flat color.
3. Normal maps so cracks and panels catch the light.
4. Roughness variation: dry surfaces dull, wet surfaces shiny.
5. High-poly (or well-detailed CC0 glTF) meshes instead of boxes, with LODs.
6. Ambient occlusion so corners and contact points go dark.
7. Clear coat on painted vehicles and armor.
8. Planar reflections on wet roads and floors.
9. Volumetric fog so the air is visible, with light shafts.
10. Motion blur on fast movement, keeping the player character sharp.
11. Emissive bloom on lasers, flames, screens and neon.
12. ACES filmic tone mapping with tuned exposure.
Add them in this order and take a screenshot after each step so the change from each word is visible. Give me a quality switch (low / medium / high) so Quest and mobile can turn off the expensive passes.
```

## One-line style prompt
```
Cinematic Three.js scene: soft warm shadows, procedural noise, normal maps, roughness variation, detailed meshes, ambient occlusion, clear coat, planar reflections, volumetric fog, motion blur, emissive bloom, ACES tone mapping.
```
