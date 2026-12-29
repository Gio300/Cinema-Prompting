---
id: waithow-storyboard-first-direction
title: Storyboard-first one-prompt 3D direction and sentence-level revisions (@waithowstudio)
category: frameworks
branches: [cinema-prompts, framework-prompts]
tags: [storyboard, direction, coded cinematics, camera, trailers, iteration, workflow]
keywords: [storyboard, direction, orbit, contrast, headlines, keynote, trailer, cinematic, workflow, camera]
accounts: [waithowstudio]
sources: [DhV9BgrpTFI]
free_stack: true
---

# Storyboard-first one-prompt 3D direction (@waithowstudio)

Source: https://www.instagram.com/reel/DhV9BgrpTFI/ by **@waithowstudio** (2026-12-24).

The original reel names Claude ("Claude directed the whole thing from one prompt"). Rewritten here as **model-agnostic logic** for any coding assistant working with a free coded 3D stack (Three.js / WebGL / Remotion / Blender / FFmpeg).

The comment-gated system breakdown ("Comment CLAUDE") and Wait How Studio's paid $49 skill/studio service were excluded. Kept here is the free, repeatable two-phase workflow shown on screen.

## The workflow, in plain words

Most people generate random AI clips and wonder why they look cheap. The fix is two rules:

1. **Storyboard and visual direction first, before a single frame renders.** Force the assistant to output a shot-by-shot storyboard (shot order, camera moves, lighting mood, color palette, typography style, hero reveal beats) and get visual lock *before* writing animation code or rendering frames.
2. **Direct revisions in one sentence — never touch keyframes by hand.** Once the coded 3D film/scene is built from the storyboard, steer it like a director with short plain-English notes: *"tighter orbit"*, *"bigger headlines"*, *"sharper contrast"*, *"moody obsidian dark"*, *"magazine-style typography"*, *"keynote hero reveal"*.

## Prompt 1 — Lock the storyboard and visual direction

```
Before writing any animation code or rendering a single frame for [trailer / hero reveal / coded cutscene], act as director and build a complete shot-by-shot storyboard and visual direction spec in markdown:
- Visual mood & palette: define exact lighting mood (e.g. moody obsidian dark, warm rim accents), background staging, and material finish.
- Typography & titles: define headline scale, editorial/magazine-style placement, and entrance timing.
- Hero reveal staging: plan how the subject enters and rotates (e.g. keynote pedestal reveal, slow turntable, macro detail cut).
- Shot-by-shot table: for every shot list shot #, duration (seconds), camera move (dolly, orbit, push-in, static), focal subject, on-screen text, and transition.
- Technical target: free/open-source coded 3D only (Three.js / WebGL / Canvas / FFmpeg, no paid render farms or manual keyframe editors).
Stop after the storyboard so it can be approved or edited before rendering.
```

## Prompt 2 — Sentence-level director revisions (no manual keyframes)

```
Keep the approved storyboard and scene structure intact. Apply only these director notes as clean parameter/code changes (do not rebuild from scratch):
- [e.g. "Tighter orbit around the hero unit in shots 2–3"]
- [e.g. "Bigger headlines with higher contrast against the obsidian background"]
- [e.g. "Sharper contrast and cooler rim light on the reveal frame"]
Report the exact camera, lighting, or typography parameters changed and re-render the affected shots.
```

## How a bot uses this in Agent Wars

- **Game trailers, QonMe creator previews, and boss/arena intro cutscenes:** Generate a coded Three.js camera sequence from a locked shot-by-shot storyboard instead of stitching random clips.
- **Fast iteration without breaking the scene:** Store camera orbits, lighting presets, and headline sizes as config variables so one-sentence notes ("tighter orbit", "sharper contrast", "bigger headlines") update cleanly in seconds.
- **Pairs with:** [prompts/09-speedy-coded-explainers.md](09-speedy-coded-explainers.md) and [prompts/adilet-coded-reel-skill.md](adilet-coded-reel-skill.md) for the script + audio + self-check pipeline.
