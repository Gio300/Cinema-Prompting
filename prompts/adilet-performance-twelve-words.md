---
id: adilet-performance-twelve-words
title: Twelve performance words for a lagging 3D game
category: gameplay
branches: [gameplay-prompts, cinema-prompts]
tags: [performance, fps, lag, culling, lod, three.js, quest]
keywords: [performance, lag, fps, culling, batching, lod, impostors, baking, pooling, quantization, trimsheets, treeshaking, audio, procedural, quest]
accounts: [miftahul_islam_efaz]
sources: [DhfQSeLOUiq]
free_stack: true
---

# Twelve performance words ("fix the lag")

Source: https://www.instagram.com/reel/DhfQSeLOUiq/ by **@miftahul_islam_efaz** (not @adilet.fndr). Johnny added this reel to the @adilet.fndr batch because it has more prompts.

Core line: **"Fix the lag" tells the AI nothing.** Name the technique. The city, cars and driver in the reel were made with AI and Blender. The FPS and MB numbers on screen are examples, not measurements.

All 12 words are free techniques in Three.js / WebGL / WebXR, or in the bundler. No paid tool is required.

| # | Word | What it changes | On-screen idea |
|---|---|---|---|
| 1 | Frustum culling | Skip what the camera can't see | Three.js does this per object by default; keep `frustumCulled` on, and split huge merged meshes so off-screen parts can be skipped |
| 2 | Occlusion culling | Skip what hides behind buildings | Don't draw interiors and props hidden by walls |
| 3 | Draw call batching | The whole street in one trip | Merge static meshes, use `InstancedMesh` or `BatchedMesh` |
| 4 | Level of detail | Far away means fewer triangles | `THREE.LOD` with 2–3 mesh levels |
| 5 | Billboard impostors | Far towers become flat pictures | Replace distant buildings and trees with camera-facing sprites |
| 6 | Light baking | Paint the glow on once | Bake lighting into textures or lightmaps in Blender instead of many real-time lights |
| 7 | Object pooling | Use the same drops again | Reuse particles, bullets, rain and debris instead of creating and destroying them |
| 8 | Mesh quantization | Smaller numbers, same shape | Compress geometry (KHR_mesh_quantization, Draco or meshopt) so downloads and memory drop |
| 9 | Trim sheets | One picture dresses every shop | One texture atlas for many surfaces, fewer materials and texture swaps |
| 10 | Tree shaking | Throw out dead code | Bundler removes unused imports (Vite / esbuild do this in production builds) |
| 11 | Audio synthesis | Engine sound made from maths | Generate engine, wind and impact sounds with the Web Audio API instead of large audio files |
| 12 | Procedural generation | The whole city from one number | Build the city from a seed instead of shipping a huge scene file |

## Prompt

```
The game runs slowly. Do not answer "optimize it". Apply these named techniques one at a time, and after each one report frame time, draw calls, triangles and download size:
1. Frustum culling: skip everything outside the camera view.
2. Occlusion culling: skip objects hidden behind buildings and walls.
3. Draw call batching: merge static geometry and instance repeated objects.
4. Level of detail: swap distant objects to lower-poly meshes.
5. Billboard impostors: draw far buildings and trees as flat pictures.
6. Light baking: bake static lighting into textures instead of many real-time lights.
7. Object pooling: reuse particles, projectiles and debris.
8. Mesh quantization: compress geometry for smaller downloads.
9. Trim sheets: share one texture atlas across many surfaces.
10. Tree shaking: remove unused code from the production bundle.
11. Audio synthesis: make repeated sounds with the Web Audio API instead of large files.
12. Procedural generation: generate the city from a seed.
Keep the look the same. Target 60 fps on a laptop and a stable frame rate on Quest. Use only free, open-source tools.
```

## Symptom → word

- Slow when looking down a long street → frustum culling, level of detail, billboard impostors
- Slow indoors or in dense blocks → occlusion culling
- Thousands of draw calls → draw call batching, trim sheets
- Many lights and the scene crawls → light baking
- Stutter when effects spawn → object pooling
- Long load, huge download → mesh quantization, tree shaking, procedural generation, audio synthesis
