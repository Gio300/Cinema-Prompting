---
id: peek-engineer-npc-motion-blocks
title: Crowd and NPC animation: modular motion blocks, body-type scaling, active balance
category: gameplay
branches: [gameplay-prompts]
tags: [npc, crowd, animation, motion blocks, animation layers, retargeting, stride scaling, ragdoll, active balance, reactions]
keywords: [npc, crowd, animation, jump, motion, retargeting, ragdoll, balance, reactions]
accounts: [peek.engineer]
sources: [DgSXyGAuYtE]
free_stack: true
---

# NPC motion blocks and live reactions (@peek.engineer)

Source: https://www.instagram.com/reel/DgSXyGAuYtE/ by **@peek.engineer**. Johnny added this reel to prompt cinema.

The reel explains how GTA 6 is said to animate crowds: a car slides toward a crowd and no two NPCs react the same way. It is an explainer, not a prompt list, and it names no tools. The techniques are kept and turned into prompts a coding bot can follow in Three.js.

On screen, the game is shown as 212 GB in total: audio and light 91 GB, map and world 64 GB, 4K textures 53 GB, while 600,000 NPC animations take under 4 GB (1.8%). These are the creator's figures, not checked here.

## The techniques, in the reel's order

| # | Technique | What the reel shows | Free Three.js route |
|---|---|---|---|
| 1 | Varied live reactions | A car slides toward a crowd; no two NPCs react the same way | Give each NPC its own reaction choice (dodge left, dodge right, freeze, jump back, cover head), picked by distance, direction, speed and a per-NPC random seed |
| 2 | Bone curves, not video | Animations aren't video files; they're tiny math curves rotating invisible bones | Store motion as keyframed bone rotations (glTF animation clips), not recorded frames |
| 3 | Modular motion blocks | Older games recorded rigid full-body clips, so crowds walk like copy-paste clones. GTA 6 splits skeletons into motion blocks | Split the skeleton into layers: legs, torso, left arm, right arm. Play one clip per layer with `AnimationMixer` and bone masks (filter tracks by bone name), or additive clips |
| 4 | Multiply combinations | Layers on screen: Legs 40, Torso 30, L-arm 25, R-arm 20. Multiplied: 40 → 1,200 → 30,000 → 600,000 combos | Combine layer clips at run time: 40 × 30 × 25 × 20 = 600,000 combinations from 115 clips |
| 5 | One set, every body | One live system auto-scales every stride and weight to fit tall, heavy or short NPCs | Retarget clips to one shared skeleton, scale stride length and step timing by leg length and body scale, slow and weight the motion for heavy bodies |
| 6 | Active balance | In a crash, standard games kill the animation and drop NPCs like limp ragdolls. In GTA 6 simulated muscles take over: bracing on the hood, stepping back to catch balance live | Blend from animation to physics on impact (ragdoll with a free library such as Rapier), then drive recovery: brace arms toward the car, step back with IK feet, blend back to the animation if balance holds |
| 7 | Small memory | Under four gigabytes of modular math, turning code into a living city | Few clips, many combinations; share one skeleton and clip set across the crowd; instance crowd meshes where possible |

## Prompt

```
Make the crowd in DELETE — Agent Wars feel alive. Three.js only, free and open-source libraries only.
1. Store character motion as bone rotation clips, not recorded frames.
2. Split each skeleton into motion blocks: legs, torso, left arm, right arm. Play a separate clip on each block, so a walk cycle can pair with different torso and arm actions.
3. Build variety by combining blocks instead of recording full-body clips. Report how many clips you stored and how many combinations they make.
4. When danger comes (a vehicle, a blast, a shot), make each NPC react differently: pick the reaction from distance, direction, speed and a per-NPC seed, so no two react the same way.
5. Use one animation set for every body: retarget to a shared skeleton and scale stride length, step timing and weight for tall, short and heavy characters.
6. On impact, do not drop characters as limp ragdolls straight away. Blend to physics, then let them brace, step back and try to catch balance; only fall if they cannot recover.
7. Keep the frame rate stable on Quest and mobile: share skeletons and clips, limit how many NPCs run full physics at once, and use simpler animation for far NPCs.
Show the crowd before and after, and list what changed.
```

## How a bot uses this in Agent Wars

- Enemy and civilian crowds: layer legs, torso and arms so a small clip set gives many different walks, aims and gestures.
- Reactions to player fire, blasts or vehicles: vary the reaction per character instead of one shared flinch.
- Different body sizes: reuse one animation set and scale stride and weight.
- Hits and crashes: active balance instead of instant ragdoll makes hits look physical.
- Performance: fewer stored clips and shared skeletons keep download size and memory low, which helps Quest. See [adilet-performance-twelve-words.md](adilet-performance-twelve-words.md).

## Overlap with earlier files

[02-gameplay-twelve-words.md](02-gameplay-twelve-words.md) already covers motion matching, foot locking and inverse kinematics. This reel adds layered motion blocks, combination counts, body-type stride scaling, varied crowd reactions and active balance after impact. Foot locking and IK are useful inside steps 5 and 6.
