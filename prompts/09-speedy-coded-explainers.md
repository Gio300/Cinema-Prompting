---
id: 09-speedy-coded-explainers
title: Coded explainers from one folder
category: cinema
branches: [cinema-prompts, framework-prompts, creative-ux]
tags: [explainer, script, code animation]
keywords: [explainer, reels, script, voice, storyboard, animation, trailer]
accounts: [speedy_devv]
sources: [speedy reels]
free_stack: true
---
# 09 — Coded explainers from one folder (@speedy_devv)

Sources: @speedy_devv reels 7, 8, 19, 21, 28, 35, 36, 37, 39, 40, 41, 43.
Every frame in these reels is drawn in code. No camera, no paid AI video generator. The reels sell a private "folder"; the folder itself is behind a comment gate, so what is kept here is the **workflow and the prompt structure** visible on screen, rebuilt on a free stack.

## The workflow

1. **One sentence in.** A question, not a topic. "Why does soda taste better from a glass bottle?" "What's inside a marble?"
2. **Insider question.** Pick the question only someone in that job can answer (reel 36: a pilot, a plumber, a nurse). One question → one explainer.
3. **Script first.** Short spoken lines, one idea per line, a hook question, a turn ("but"), a payoff.
4. **Scene list.** Split the script into scenes. Each scene gets one visual: an object, a cutaway, a comparison, a counter.
5. **Every frame in code.** Draw each scene as code (Canvas, SVG, Three.js, or HTML/CSS animation), timed to the voice line.
6. **Voice and captions.** Free text-to-speech (browser Web Speech API, or Piper / Coqui locally) plus burned-in captions, one short phrase at a time.
7. **Render.** Record with `canvas.captureStream()` + `MediaRecorder`, or render frames and join them with FFmpeg.
8. **Rebuild from the folder.** Reel 35: a finished video was deleted, but the script, scenes and code were still in the folder, so it was made again. Keep script, scene list, assets and render command together so any video can be regenerated.

## Film pipeline panel (reel 8)

The on-screen panel "How a film is made" lists the stages to prompt separately:

| Stage | What to ask for |
|---|---|
| Script | The spoken lines, timed |
| Pictures | What each scene shows |
| Movement | How the camera and objects move |
| Video model | Not used — replaced by code-drawn frames |
| Sound | Voice, music bed, sound effects |
| Recordings | The final rendered file |

## Three steps (reel 19)

1. Open the reference and match its look (style, palette, pacing).
2. Write the script for the new question.
3. Put the script on screen: code-drawn scenes, voice, captions.

## Prompt

```
Make a 30–60 second explainer for DELETE — Agent Wars that answers this question: [insider question].
Work in this order and show me each part:
1. Script: hook question, 6–12 short lines, one idea per line, a turn, a payoff.
2. Scene list: one row per line — what is on screen, how it moves, caption text.
3. Draw every frame in code (Canvas / SVG / Three.js). Dark background, one clear subject per scene, big readable captions.
4. Voice with a free local TTS or the browser Web Speech API. Captions synced to each line.
5. Render to WebM/MP4 with MediaRecorder or FFmpeg.
Save script, scene list, code and render command in one folder so the video can be rebuilt exactly.
No paid video generator, no paid voice service.
```

## Visual vocabulary seen in the explainers

Use these as named shots when prompting a scene:

- **exploded view** — layers lift apart and separate (keyboard, e-ink panel, phone)
- **cutaway / cross-section** — slice an object open to show the inside
- **macro zoom** — push in until the small parts fill the frame
- **scale comparison** — line objects up against a size bar or a known object
- **counter overlay** — a number that counts up (views, weights, sizes)
- **labeled callouts** — thin lines from a part to its name
- **before / after split** — two states side by side
- **step sequence** — numbered steps that build one at a time
- **particle field** — many small points that group, scatter or flow (clusters, data)
- **camera path walkthrough** — move through a space along a drawn line
