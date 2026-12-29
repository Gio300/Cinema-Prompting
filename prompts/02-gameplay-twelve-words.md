---
id: 02-gameplay-twelve-words
title: Twelve gameplay words
category: gameplay
branches: [gameplay-prompts]
tags: [gameplay, motion, physics, controls]
keywords: [gameplay, jump, grass, anisotropic, shadows, motion, footlock, ik, warping, impulse, magnus, targeting, cloth, camera, physics, controls]
accounts: [pragmaticcoder.ai]
sources: [DheB-GGBhAv]
free_stack: true
---
# 02 — Twelve gameplay words (reel 2, the FIFA reel)

Source: reel 2, https://www.instagram.com/reel/DheB-GGBhAv/
Core line from the reel: "Make it realistic isn't an instruction. It's a wish." Speak like a game developer and name the technique.

All 12 are rendering, animation or physics techniques that Three.js / WebGL / GLSL can do for free. None dropped.

## The 12 words, with what each fixes

| # | Word | What it fixes (from the reel) | How to do it free in Three.js |
|---|---|---|---|
| 1 | Grass instancing | Flat green ground | `InstancedMesh` of blade geometry, wind in the vertex shader |
| 2 | Anisotropic shading | Missing stripes / brushed highlights | Anisotropic highlights on grass and metal; stretched specular in a custom shader, or hair/grass tangent shading |
| 3 | Contact shadows | Objects look like they float | Short-range contact shadow pass, or a soft blob/decal shadow under feet and props |
| 4 | Motion matching | Stiff, robotic running | Pick the animation clip/frame whose pose and velocity best match the desired motion (animation database + cost search) |
| 5 | Foot locking | Feet sliding (ice-skating) | Pin the planted foot in world space during stance, solve the leg to it |
| 6 | Inverse kinematics | Feet ignore slopes and steps | Two-bone IK per leg, raycast down to the ground, tilt the foot to the surface normal |
| 7 | Motion warping | Attack/kick misses its target | Warp the root motion of a clip so the contact frame lands exactly on the target |
| 8 | Impulse physics | Hits have no weight | Apply impulses at the contact point, add hit-stop of a few frames, camera shake scaled by impulse |
| 9 | Magnus effect | Thrown/shot objects fly in straight lines | Add a force perpendicular to velocity and spin: F = S (ω × v) |
| 10 | Predictive aiming / predictive targeting | Defenders react late | Predict where the target will be (position + velocity × time) and move there |
| 11 | Cloth simulation | Stiff flags, nets, capes | Verlet cloth or spring constraints on a grid mesh; three.js has a cloth example |
| 12 | Broadcast camera | Camera feels like a debug view | Sideline follow camera, smooth damping, look-ahead, cuts to wide shots on big moments, slight telephoto FOV |

## Prompting pattern from the reel
Name the symptom, then name the technique: "Feet sliding? Foot locking." Use that as a fix-list when a scene looks wrong.

## Usable prompt — DELETE — Agent Wars

```
Upgrade the characters and combat in DELETE — Agent Wars (Three.js, free/open-source only). Do not just "make it realistic". Apply these by name:
- Motion matching for locomotion: choose clips by pose and velocity so agents run, turn and stop like people.
- Foot locking plus two-bone inverse kinematics so planted feet stay put and adapt to slopes and steps.
- Motion warping so melee strikes and grabs land on the target at the contact frame.
- Impulse physics on hits: impulse at the contact point, 3–5 frames of hit-stop, camera shake proportional to the impulse.
- Magnus effect on thrown or launched projectiles so spinning shots curve.
- Predictive targeting for enemy agents and turrets: aim where the player will be, not where they are.
- Contact shadows under every character and prop so nothing floats.
- Cloth simulation for flags, banners and capes.
- Grass instancing with anisotropic shading on outdoor ground.
- A broadcast-style follow camera: damped sideline tracking, look-ahead, and a cut to a wide shot on knockouts.
Keep 60 fps on desktop and a lighter version on mobile/Quest. List each technique and where you applied it.
```

## Symptom → word cheat sheet
```
Feet slide            → foot locking
Feet ignore terrain   → inverse kinematics
Run looks robotic     → motion matching
Strike misses         → motion warping
Hits feel weightless  → impulse physics + hit-stop
Shots fly straight    → Magnus effect
Enemies react late    → predictive targeting
Props float           → contact shadows
Ground is flat green  → grass instancing + anisotropic shading
Cloth is stiff        → cloth simulation
Camera feels like dev → broadcast camera
```
