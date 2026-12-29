---
id: 12-speedy-blender-walkthrough
title: Floor plan to Blender walkthrough
category: cinema
branches: [cinema-prompts, tools-and-resources]
tags: [blender, camera path, walkthrough]
keywords: [blender, walkthrough, floorplan, camera, 3d]
accounts: [speedy_devv]
sources: [DhRQ0zFBjm5]
free_stack: true
---
# 12 — Floor plan to 3D walkthrough in Blender (@speedy_devv)

Source: @speedy_devv reel 26, "Is Claude now taking architects' jobs?"
On screen: a coding assistant connected to **Blender** (free, open source). It paints the walls, draws the floor plan, draws a line through every room, and that line becomes the camera path for a walkthrough of the whole house. The reel then hands frames to Seedance 2.5, a paid video model — **that step is dropped**. Blender renders the walkthrough itself for free.

## Steps

1. Start from a floor plan image or sketch.
2. Build the walls and rooms in Blender (script with `bpy`).
3. Paint / texture the walls and floors.
4. Draw a camera path: a curve that passes through every room in visiting order.
5. Put the camera on the curve (Follow Path), set a steady speed, add a look-at target.
6. Light it, then render the walkthrough with Blender's own renderer (Eevee for speed, Cycles for quality).
7. Join frames with FFmpeg.

## Prompt

```
Using Blender only (free, open source), turn this floor plan into a 3D walkthrough of [house / arena / level].
1. Build walls, floors and openings from the plan with a bpy script.
2. Add simple materials and lighting.
3. Draw a camera path curve that goes through every room in order, with smooth corners.
4. Animate the camera along the path at walking speed, looking ahead along the path.
5. Render with Eevee to PNG frames and join them with FFmpeg into an MP4.
Do not use any paid video model. Show the path drawn on the plan before rendering.
```

For DELETE — Agent Wars this maps to arena fly-throughs and level trailers: draw the path through the playable spaces, then render.
