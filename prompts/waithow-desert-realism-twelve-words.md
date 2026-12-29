---
id: waithow-desert-realism-twelve-words
title: Twelve desert realism words: from flat 3D to a film-grade chase (@waithowstudio)
category: cinema
branches: [cinema-prompts, gameplay-prompts]
tags: [realistic, desert, vehicles, lighting, materials, water, caustics, fresnel, subsurface, volumetric fog, bloom, aces]
keywords: [realistic, noise, procedural, normal, roughness, ao, shadows, subsurface, reflection, water, caustics, fresnel, fog, bloom, aces, lighting, materials]
accounts: [waithowstudio]
sources: [DhYeoWMJ5kE]
free_stack: true
---

# Twelve desert realism words (@waithowstudio)

Source: https://www.instagram.com/reel/DhYeoWMJ5kE/ by **@waithowstudio** (2026-12-25).

Core line: **Typing "make it realistic" gives AI almost nothing to work with.** Same chase, one camera, same vehicle from start to finish — only the twelve technical words changed.

The comment-gated prompt pack ("Comment NITRO") was not obtained. Kept here are all twelve on-screen technical terms, what each fixes, and how to apply them for free in Three.js / WebGL / GLSL / WebXR.

## The 12 words, in the reel's order

| # | Word | What it fixes (from the reel) | Free Three.js / GLSL route |
|---|---|---|---|
| 1 | Procedural noise | Turns flat orange into sand and natural terrain variation | Value/simplex/fbm noise in vertex or fragment shader (or procedural canvas texture) driving albedo and roughness |
| 2 | Normal mapping | Carves rock cracks and surface relief without extra polygons | `normalMap` on `MeshStandardMaterial` / `MeshPhysicalMaterial`, or height-to-normal in GLSL |
| 3 | Roughness map | Pulls fake shine off rust and gives it back to chrome | Per-pixel `roughnessMap` (high roughness ~0.85–0.95 for rust/sand, low ~0.05–0.2 for chrome/glass) |
| 4 | Ambient occlusion | Darkens every gap, wheel well, and crevice | Baked AO maps (`aoMap` with `uv2`) for Quest VR, or SSAO/GTAO post pass on desktop |
| 5 | Soft directional shadows | Grounds floating vehicles onto the terrain | `DirectionalLight` with `PCFSoftShadowMap`, tight shadow frustum around active vehicles, soft bias |
| 6 | Subsurface scattering | Sends sunlight straight through thin/translucent surfaces (like a cloth flag) | Back-lit translucency term in custom shader (`pow(clamp(dot(-L, V), 0, 1), p) * thickness`) or `MeshPhysicalMaterial` thickness/transmission |
| 7 | Planar reflection | Mirrors the vehicle and canyon cleanly in water | `Reflector` from `three/examples/jsm/objects/Reflector.js` (desktop) or simplified envMap reflection (Quest) |
| 8 | Water caustics | Projects animated underwater light patterns onto the riverbed | Scrolling dual-Voronoi or interference pattern projected onto submerged terrain in fragment shader |
| 9 | Fresnel rim light | Catches glancing-angle highlights along metal edges and silhouettes | View-angle rim term `pow(1.0 - max(dot(N, V), 0.0), 3.0)` added to specular/edge lighting |
| 10 | Volumetric fog | Adds atmospheric depth and desert haze through canyons | Exponential height fog (`FogExp2` + shader height falloff) or lightweight raymarched fog volume on desktop |
| 11 | Emissive bloom | Turns plastic-looking exhaust flames and glows into burning light | High-emissive HDR material (`emissiveIntensity > 1.5`) + `UnrealBloomPass` / `SelectiveBloom` |
| 12 | ACES filmic tone mapping | Compresses blown-out highlights and dark interiors into film dynamic range | `renderer.toneMapping = THREE.ACESFilmicToneMapping` with tuned `toneMappingExposure` |

## Prompt

```
Upgrade this 3D scene ([desert chase / arena / vehicle showcase]) in Three.js using only free, open-source tools. Do not treat "make it realistic" as a single vague pass. Apply these 12 named upgrades one at a time and verify each step:
1. Procedural noise: break up flat terrain colors into natural sand/ground variation.
2. Normal mapping: carve cracks and micro-relief into rocks and hard surfaces without adding geometry.
3. Roughness map: split matte materials (rust, dirt, rubber) from reflective ones (chrome, glass) so rust never shines like plastic.
4. Ambient occlusion: darken crevices, undercarriage gaps, and contact corners.
5. Soft directional shadows: ground every vehicle and prop onto the terrain with soft-edged directional shadows.
6. Subsurface scattering: let sunlight transmit through thin translucent elements (flags, fabric, foliage).
7. Planar reflection: mirror vehicles and scenery on flat water surfaces (fall back to envMap reflection on Quest VR).
8. Water caustics: project animated underwater light patterns onto submerged beds.
9. Fresnel rim light: add glancing-angle rim highlights along vehicle silhouettes and metal edges.
10. Volumetric fog: add distance and height haze for atmospheric depth.
11. Emissive bloom: give flames, thrusters, and hot lights HDR emissive bloom so they burn instead of looking like plastic.
12. ACES filmic tone mapping: enable ACESFilmicToneMapping and tune exposure so bright exteriors and dark cockpits both read cleanly.
Keep frame rate stable on desktop (60 fps) and Quest VR (72–90 fps); expose expensive passes (planar reflection, bloom) behind a quality tier.
```

## How a bot uses this in Agent Wars

- **Desert / canyon / outdoor arenas:** Apply words 1–5 and 10–12 first for immediate grounding and depth.
- **Flags, banners, energy shields, water hazards:** Pull words 6–9 (subsurface scattering, planar reflection, water caustics, Fresnel rim light) — these are the three newest additions not covered in the earlier city-street twelve-word list.
- **Quest VR guard:** Bake AO into textures, approximate subsurface scattering and Fresnel in cheap fragment math (no extra render pass), and use height-fog shader math instead of heavy desktop raymarched volumetrics.

## Overlap with earlier files

Nine words overlap with [prompts/03-cinematic-twelve-words.md](03-cinematic-twelve-words.md) (procedural noise, normal mapping, roughness, ambient occlusion, soft directional shadows, planar reflection, volumetric fog, emissive bloom, ACES tone mapping). **New in this reel:** **subsurface scattering**, **water caustics**, and **Fresnel rim light**, plus the concrete rust-vs-chrome roughness split and grounding floating vehicles.
