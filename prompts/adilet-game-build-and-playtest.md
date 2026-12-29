---
id: adilet-game-build-and-playtest
title: One-paste browser game build, AI playtest, and content from gameplay
category: gameplay
branches: [gameplay-prompts, framework-prompts, creative-ux]
tags: [game build, three.js, playtest, recording, trailers, content plan]
keywords: [playtest, threejs, recording, trailer, gameplay, buildloop]
accounts: [adilet.fndr]
sources: [Dg9NXseIY0g]
free_stack: true
---

# Build a browser game, let the AI play it, then cut content from the recording

Source: @adilet.fndr reel Dg9NXseIY0g, https://www.instagram.com/reel/Dg9NXseIY0g/

The reel pastes one long game prompt, gets a playable browser game, then uses a second prompt so the AI plays and records it and turns the best moments into promotional pieces. The reel connects Higgsfield MCP for images and video. **Higgsfield is paid and is dropped.** The same jobs are done with Three.js, a browser automation tool that can play and record (Playwright), and FFmpeg.

The on-screen prompt scrolls, so a few middle lines are partly hidden. The structure below is what was readable, rewritten for any model and the free stack. Bracketed parts are filled in by the user.

## Prompt 1 — build the game

```
Act as a gameplay engineer. Build me a complete, playable, hyper-realistic browser game from scratch, in one go, and host it so I can play it from a link.

GAME
Title: [GAME NAME]
Genre: [third-person tactical shooter / racing / platformer]
One-line pitch: [one sentence]
Setting: [city, era, time of day, weather], with a strong sense of place: wet asphalt, volumetric light, smoke, debris, reflective puddles.

STEP 1 · VISUAL DIRECTION
Make an art bible before building: the main character in the setting, a character sheet (front, back, side, gear close-up, colour palette), and environment frames (street level, rooftop, interior, final objective area).
Lock the art bible. Every model, texture, light and UI element must match it.
Make these references in code, Blender, or with free assets. Do not use a paid image generator.

STEP 2 · BUILD
- Engine: three.js / WebGL2 in a single deployable bundle, 60 fps target on a laptop.
- Player: third-person camera on a spring arm, shoulder swap, aim zoom, sprint, crouch, slide, vault, jump.
- Weapons: rifle with recoil, launcher with arcs, grenades, reload animations, muzzle flash.
- Squad: teammates that follow, take targets, and revive.
- Enemies: patrol, alert, and engage.
- Lighting: physically based materials, shadowed sun, bloom, film grain, colour grade from the art bible, light shafts through smoke.
- Audio: layered effects with distance falloff, using the Web Audio API or free sounds.
- Mission: objectives with a briefing screen, checkpoints, a boss encounter and an ending cinematic.
- UI: main menu, difficulty, HUD with ammo, compass, objective marker and squad status. Clean, no placeholder art.

STEP 3 · POLISH AND SHIP
- Loading screen with progress, asset streaming, graceful fallbacks for low-end GPUs.
- Keep frame time under 16 ms.
- Deploy it and give me the public link, then a short list of what to tweak next.

RULES
- Original characters, logos and names only. No third-party IP.
- Ask me nothing until the first playable build is live. Make bold, specific creative choices and tell me what you chose.
- Replace every [bracket] before you start.

MY ANSWERS
[paste the game idea, references and any must-have moments here]
```

## Prompt 2 — play, record, and make content

```
Play the game you just built, record it, and turn the best moments into promotional pieces. Use a browser tool that can play and record, and FFmpeg to cut. Do not use a paid video generator.

STEP 1 · PLAY AND RECORD
- Open the game link and play it for at least 10 minutes.
- Record the screen the whole time, with the HUD on and with the HUD off.
- Play the scenarios: speedrun, stealth, max destruction, sky drop.
- Play like a real player and like a showman: cinematic routes, explosions, chained hits, near misses, revives.

STEP 2 · PICK MOMENTS
- Pick the 30 strongest moments across all scenarios.
- For each one, write a hook for the first 2 seconds, an angle (challenge, flex, tutorial, behind the scenes, comparison, meme, lore, update), and the platform it fits best.

STEP 3 · MAKE THE PIECES
- 6 vertical gameplay clips, 9:16, 15 to 30 seconds, with captions and a hook in frame one.
- 4 cinematic trailers (15 s, 30 s, 60 s, 90 s) with title cards and a launch line.
- 4 behind-the-scenes edits.
- 4 challenge videos.
- 3 posters and key art for the store page, drawn in code or Blender.
- 3 thumbnails.
- 3 short GIF loops.
- 3 short ads with a clear call to action.
For every piece, keep the art bible and brand colours, and write the caption and hashtags.
```

The playtest is also a bug check: if the AI cannot finish a scenario, note where it got stuck and fix that before making content.
