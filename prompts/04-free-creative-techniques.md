---
id: 04-free-creative-techniques
title: Free creative techniques
category: creative-ux
branches: [creative-ux]
tags: [sprites, previews, explainers]
keywords: [creative, sprites, scroll, explainer, trailer, antialgorithm, previews]
accounts: [pragmaticcoder.ai]
sources: [DhBeKCZP8ZS]
free_stack: true
---
# 04 — Five free creative skills, as techniques (reel 21)

Source: reel 21, https://www.instagram.com/reel/DhBeKCZP8ZS/
The reel lists five free GitHub skills for Claude. We keep the **techniques**, which all run on Canvas / Three.js / HTML with no paid generator.

| # | Skill in the reel | Technique we keep | Free implementation |
|---|---|---|---|
| 5 | Sprite stacking | A few flat pixel drawings stacked with a small vertical offset look like a 3D object you can spin | Draw N slices, stack them along Y (Three.js planes) or offset them in Canvas while rotating |
| 4 | Scroll-driven studio sites | Scenes that come alive and draw themselves as you scroll | Scroll position drives camera, opacity and SVG `stroke-dashoffset`; CSS scroll-driven animations or a small scroll listener |
| 3 | Visualize | "Explain how X works" becomes a 3D lesson you can rotate | Exploded-view Three.js model with labels and step buttons; narration via the browser's free Web Speech API if wanted |
| 2 | Anti-algorithm | Throw away the most predictable idea and find a more original one | A prompting step: generate 5 ideas, cross out the most obvious 2, develop the most original remaining one |
| 1 | Code-made shorts | Story idea in, animated cartoon out, with voiceover and captions, coded locally, no AI video generator | Canvas/Three.js animation timeline + Web Speech API or free TTS + burned-in captions, recorded with `canvas.captureStream()` + `MediaRecorder` |

## Prompts for DELETE — Agent Wars

### Sprite stacking (mini-game previews, pickups, vehicles)
```
Make a sprite-stacked version of the [vehicle / pickup / mini-game icon] for DELETE — Agent Wars.
Start from 4–8 flat pixel-art slices drawn bottom to top. Stack the slices with a 1–2 px vertical offset per slice in Canvas or as stacked planes in Three.js.
Rotate the stack with the pointer or thumb so it reads as 3D. Add a simple drive/drift wobble: lean the upper slices opposite to the turn.
Keep it crisp (no smoothing), free assets only, and export a looping preview.
```

### Scroll / reveal previews (mini-game browser)
```
Build the mini-game browser for DELETE — Agent Wars so it comes alive as the player scrolls or swipes.
Each card reveals as it enters view: the preview draws itself (stroke reveal), the title slides in, and the 3D preview rotates slightly with scroll progress.
Use HTML/CSS and Canvas/Three.js only. Keep it smooth on mobile, and respect reduced-motion settings.
```

### Visualize (how-to-play explainers)
```
Turn the rules of [mini-game] into a small 3D explainer the player can rotate.
Show the arena, then step through the controls one step at a time with labels and a Next button. Highlight the control being explained.
Three.js only. Optional narration with the browser Web Speech API.
```

### Anti-algorithm (original ideas)
```
Give me 5 ideas for [mini-game / arena / boss / UI].
Cross out the 2 most predictable ones and say why they are predictable.
Develop the most original remaining idea into a short design: goal, controls, win condition, look.
```

### Code-made shorts (trailers, previews)
```
Make a 15–30 second animated preview of [mini-game] entirely in code: Canvas or Three.js timeline, camera moves, captions, and optional voiceover from the browser Web Speech API.
No AI video generator and no paid service. Record it with canvas.captureStream() and MediaRecorder to a WebM file.
```
