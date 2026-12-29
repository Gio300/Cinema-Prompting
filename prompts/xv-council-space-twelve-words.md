---
id: xv-council-space-twelve-words
title: Twelve space look words: from a flat coded space game to a film look
category: cinema
branches: [cinema-prompts, gameplay-prompts]
tags: [space, cinematic, greebles, pbr, displacement, nebula, image-based lighting, atmosphere, shadow maps, plasma exhaust, gpu instancing, bloom, motion blur, color grade]
keywords: [space, cinematic, realistic, greebles, pbr, displacement, nebula, ibl, atmosphere, shadows, plasma, instancing, bloom, blur, colorgrade]
accounts: [xv.council]
sources: [DhcADdhgt-P]
free_stack: true
---

# Twelve space look words (@xv.council)

Source: https://www.instagram.com/reel/DhcADdhgt-P/ by **@xv.council**. Johnny sent this reel to add to prompt cinema.

The reel is written around Claude ("Claude wrote this entire game in code"). Treat it as model-agnostic: any coding assistant that can edit the game files can do the same.

Core line: asking for the same game again, or saying "Make it look real", will not help. Give the assistant these twelve named words instead, one upgrade at a time.

The twelve paste-ready prompts are comment-gated ("Comment BUILD for all twelve prompts"). They were not received. What is kept is every word and its on-screen description.

## The 12 words, in the reel's order

| # | Word | What it adds (from the reel) | Free Three.js route |
|---|---|---|---|
| 1 | Greebles | Cover the ship in panels, vents, real engines | Kitbash small detail meshes (panels, vents, pipes, engine nozzles) onto the hull, or bake them into normal/height maps; instance repeated details |
| 2 | PBR materials | Plastic becomes worn metal | `MeshStandardMaterial`/`MeshPhysicalMaterial` with metalness, roughness, normal and AO maps; free CC0 textures (Poly Haven, ambientCG) |
| 3 | Displacement | Smooth balls become asteroids | `displacementMap` on subdivided geometry, or vertex noise in the shader; keep subdivisions low for Quest |
| 4 | Volumetric nebula | Fills the empty sky | Large sky sphere or dome with layered noise clouds in a shader, or a few soft additive cloud sprites/planes at different depths |
| 5 | Image-based lighting | That sky lights the ship | `scene.environment` from a PMREM of the nebula sky or a free HDRI, so metal reflects and is lit by its surroundings |
| 6 | Atmosphere | The planet gets air | Fresnel rim glow shader on the planet (thin bright edge), plus light haze |
| 7 | Shadow maps | The tunnel blocks the sun | `renderer.shadowMap.enabled`, one shadow-casting sun, structures and ships cast and receive shadows |
| 8 | Plasma exhaust | Paper cones become fire | Replace flat cones with additive shader flames (noise scrolling along the cone), engine glow, and a light or bloom |
| 9 | GPU instancing | 20,000 rocks at once | `InstancedMesh` for asteroid fields and debris, per-instance position, rotation and scale |
| 10 | HDR bloom | Bright parts glow | `UnrealBloomPass` (or the open-source `postprocessing` bloom) with a threshold, on engines, lights and the sun |
| 11 | Motion blur | Now it's fast | Velocity or radial/directional blur pass tied to speed; keep the player ship readable |
| 12 | Color grade | The game becomes a film | LUT pass (`LUTPass` with a free .cube LUT) or shader grade: contrast, teal/orange split, vignette, plus tone mapping |

## Prompt

```
Here is my space game, built in Three.js. Do not answer "make it look real". Apply these named upgrades one at a time, keep each one, and show a screenshot after each:
1. Greebles: cover the ships in panels, vents, pipes and real engine nozzles.
2. PBR materials: turn plastic-looking hulls into worn metal with metalness, roughness, normal and AO maps.
3. Displacement: break smooth asteroid balls into rough rock.
4. Volumetric nebula: fill the empty sky with colored nebula clouds.
5. Image-based lighting: light and reflect the ships from that sky.
6. Atmosphere: give each planet a thin glowing rim of air.
7. Shadow maps: let tunnels, rings and stations block the sun and cast shadows.
8. Plasma exhaust: turn flat engine cones into glowing fire.
9. GPU instancing: draw the asteroid field, about 20,000 rocks, as instances.
10. HDR bloom: make engines, lights and the sun glow.
11. Motion blur: blur fast movement so the flight feels fast.
12. Color grade: grade the picture so the game looks like a film.
Use only free, open-source tools and free CC0 textures. Keep the controls and game rules the same. Keep the frame rate stable on Quest and mobile: give me a quality switch (low / medium / high) that lowers displacement detail, nebula layers, shadow size, bloom and motion blur.
```

## How a bot uses this in Agent Wars

- Start from the current Agent Wars space or flight scene and add the words in order, checking the picture after each.
- Greebles, PBR and displacement fix ships and rocks that look like plain shapes.
- Nebula, image-based lighting, atmosphere and shadow maps fix an empty or flat-lit sky.
- Plasma exhaust, bloom, motion blur and color grade finish the film look.
- GPU instancing is also a performance word: it lets the asteroid field grow without thousands of draw calls. Pair the whole pass with [adilet-performance-twelve-words.md](adilet-performance-twelve-words.md) if the frame rate drops on Quest.

## Overlap with earlier files

PBR, instancing, bloom, motion blur and color grading already appear in [adilet-game-look-words.md](adilet-game-look-words.md) and [03-cinematic-twelve-words.md](03-cinematic-twelve-words.md). They are kept here because they are part of this reel's twelve-word set. New in this reel: greebles, displacement, volumetric nebula, image-based lighting, atmosphere rim, shadow maps as a named step, and plasma exhaust.

## Where this sits

- Other look words: [03-cinematic-twelve-words.md](03-cinematic-twelve-words.md), [adilet-game-look-words.md](adilet-game-look-words.md)
- Trigger method ("make it realistic"): [al-ghaili-make-it-realistic.md](al-ghaili-make-it-realistic.md)
- If the look pass gets slow: [adilet-performance-twelve-words.md](adilet-performance-twelve-words.md)
