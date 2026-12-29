---
id: al-ghaili-make-it-realistic
title: Make-it-realistic method: a prompt pack, three words, then a self-check
category: cinema
branches: [cinema-prompts, gameplay-prompts, framework-prompts]
tags: [realistic, prompt pack, self check, lighting, materials, browser game, three.js]
keywords: [realistic, promptpack, selfcheck, lighting, materials, threejs, workflow]
accounts: [al.ghaili.ai]
sources: [DhfuXv_APpy]
free_stack: true
---

# Make it realistic: pack, three words, self-check (@al.ghaili.ai)

Source: https://www.instagram.com/reel/DhfuXv_APpy/ by **@al.ghaili.ai**. Johnny sent this reel because the methodology may be useful.

The reel is written around Claude. Treat it as model-agnostic: any coding assistant that can read the game files and look at the result can run the same loop.

## The method, in plain words

Do not make the person learn graphics words. Keep a file of named upgrade prompts. Put that file next to the game. The person types only **make it realistic**. The assistant looks at the game, picks the upgrades that game needs, builds them, then checks its own work and fixes what looks wrong.

This does not replace naming techniques. The three words are only the trigger. The named upgrades live in the pack, so the assistant still applies specific techniques instead of guessing what "realistic" means.

On screen, the fancy words the viewer is told they do not have to learn include tessellation, anisotropy, ambient occlusion, chromatic aberration, subsurface scattering, volumetric scattering, global illumination, fresnel, and parallax occlusion mapping.

## Steps shown

1. Have a browser game. The end card says a browser game made with Claude. If there is no game yet, it says to send the starter sentence. That starter sentence is not shown in the reel.
2. Drop the pack `make-it-realistic.txt` (labeled "100 prompts") into the chat with the game, and keep building the game.
3. Type three words: **make it realistic**.
4. The assistant looks at the game and picks the upgrades it needs.
5. It builds them.
6. It checks its own work and fixes what looks wrong. One check is labeled "no paint", then "fixed".
7. Same drop works for other kinds of games. On screen: racing game, horror game, zombies.
8. You do not learn a single graphics word. You get the most realistic version of your game.

The file and the guide are comment-gated ("Comment GAME"). They were not received, so the other prompts in the pack of 100 are not here. Only the items visible on screen are listed.

## Upgrades visible from the pack

| # | On-screen label | What it is asking for |
|---|---|---|
| 1 | One low sun | One low sun as the main light, so the scene gets long shadows and a clear time of day |
| 37 | Cloth with folds and weave | Cloth that has folds and a woven surface, not a flat sheet |
| 40 | Bare brushed steel | Bare brushed steel as the material, with the grain of brushed metal |

Caption notes, not measurements: the pass took about half an hour in the creator's tests (10 to 36 minutes), needs a computer, and was tested on four browser games. Other engines were not tested. Surfaces and models in the film are credited to Poly Haven (CC0), which is free to use.

## Prompt

Use the look words already in this repo as the pack. Do not claim they are the creator's 100 prompts.

```
Here is my browser game. Read the code and look at the current picture.

Use the named look upgrades in this repo as the pack:
- prompts/03-cinematic-twelve-words.md
- prompts/adilet-game-look-words.md
- the three visible pack items from @al.ghaili.ai: one low sun; cloth with folds and weave; bare brushed steel.

I will only say: make it realistic.

When I say that:
1. Look at this game and pick only the upgrades it needs. Skip upgrades that do not fit this genre or that would hide the gameplay.
2. Build those upgrades one at a time.
3. Check your own work against the picture: lighting, materials, missing paint or texture, flat surfaces, floating props.
4. Fix what looks wrong, then check again.
5. Report which upgrades you picked, which you skipped, and what the self-check fixed.

Keep the controls and the game rules the same. Use only free, open-source tools: Three.js, GLSL, Blender, and free textures such as Poly Haven CC0. Keep the frame rate stable, and use the performance words if the new look makes it slow.
```

## Where this sits

- Named look words: [adilet-game-look-words.md](adilet-game-look-words.md) and [03-cinematic-twelve-words.md](03-cinematic-twelve-words.md)
- If the realistic pass gets slow: [adilet-performance-twelve-words.md](adilet-performance-twelve-words.md)
