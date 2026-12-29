---
id: waithow-ui-micro-interactions
title: Ten high-craft UI micro-interactions AI skips unless you ask (@waithowstudio)
category: creative-ux
branches: [creative-ux, gameplay-prompts]
tags: [ui, ux, micro-interactions, animations, css, transitions, controls, hud]
keywords: [ui, ux, microinteractions, transitions, toggle, confirm, magnetic, tabs, skeleton, progress, menu, search, tilt, heart, button, hud]
accounts: [waithowstudio]
sources: [DhIwKPMp4m1]
free_stack: true
---

# Ten high-craft UI micro-interactions (@waithowstudio)

Source: https://www.instagram.com/reel/DhIwKPMp4m1/ by **@waithowstudio** (2026-12-19).

Core line: **AI builds working interfaces in seconds — but it almost never gives you the micro-interactions that make a product actually feel expensive.**

The comment-gated DM pack ("Comment UI") was not obtained. Kept here are all ten named micro-interactions from the reel, their exact motion behavior shown on screen, and how to implement each for free in plain HTML/CSS/JS (no paid animation libraries required).

## The 10 micro-interactions, in the reel's order

| # | Name | Motion behavior (from the reel) | Free Web / CSS / JS route |
|---|---|---|---|
| 1 | **Toggle Squash** | Knob stretches horizontally as it slides across the track, then snaps back round on arrival | CSS `transform: scaleX()` / `width` keyframe or spring easing on state change |
| 2 | **Hold to Confirm** | Press-and-hold fills a progress layer inside the button; releasing early drains right back — safer destructive actions (e.g. Hold to delete) | `pointerdown` / `pointerup` / `pointerleave` timer driving a CSS `scaleX` fill bar; trigger action only at 100% |
| 3 | **Magnetic Button** | Button subtly leans toward the cursor on proximity; the label inside leans slightly further for tactile parallax | `pointermove` offset relative to `getBoundingClientRect()` center; translate button by `0.2x` and inner label by `0.35x`, spring back on `pointerleave` |
| 4 | **Tab Pill Glide** | Active tab indicator pill stretches its leading edge first toward the target tab, then the trailing edge catches up cleanly | Measure source/target tab rects; animate `left` and `width` with staggered easing (leading edge faster than trailing edge) |
| 5 | **Skeleton Handoff** | Shimmer loading skeleton smoothly crossfades/reveals into the real loaded content with zero layout jump | Match exact card geometry; fade skeleton out while content fades + slides up `4–6px` once data resolves |
| 6 | **Button to Progress** | Clicked button morphs into a progress bar, fills to 100%, then morphs back to confirmation or default state | Single container animating `width`/`border-radius`/`height` with a state machine (`idle → loading → done → idle`) |
| 7 | **Origin-Aware Menu** | Context/dropdown menu scales and grows directly from the clicked trigger or tap point — never pops in from nowhere | Set `transform-origin` dynamically to the trigger anchor corner/point; animate `scale(0.92) → scale(1)` + `opacity` |
| 8 | **Search Expand** | Search icon unrolls smoothly into an input field while neighboring toolbar buttons slide cleanly aside | Flex/grid width transition + `opacity` on input; auto-focus on expand, collapse on blur/Escape |
| 9 | **Velocity Tilt** | Value bubble or slider thumb swings/tilts proportionally to how fast you drag (physics-coupled drag inertia) | Track pointer `dx / dt` velocity; map clamped velocity to `rotate(deg)` on the floating value bubble, spring back to `0deg` when stopped |
| 10 | **Liquid Heart** | Like/favorite icon fills and sloshes like liquid inside its outline, then settles solid | SVG `clipPath` with animated sine-wave path rising from bottom to top, damping wave amplitude to flat as it fills |

## Prompt

```
Upgrade the UI and HUD controls in [app / Agent Wars menu / QonMe creator portal] using plain CSS, SVG, and vanilla JS/TS (zero paid libraries, respects prefers-reduced-motion). Apply these named micro-interactions where they fit:
1. Toggle Squash: switch knobs stretch as they slide and snap back round on arrival.
2. Hold to Confirm: destructive buttons (delete, reset, leave match) fill while held and drain smoothly back if released early.
3. Magnetic Button: primary CTA buttons lean slightly toward the pointer, with the inner label leaning slightly further, springing back on leave.
4. Tab Pill Glide: active tab indicator stretches leading edge first, then trailing edge catches up.
5. Skeleton Handoff: loading cards shimmer at final dimensions and crossfade cleanly into real content with no layout shift.
6. Button to Progress: async action buttons (save, publish, deploy) morph into a progress bar, fill to 100%, and morph back to a confirmed state.
7. Origin-Aware Menu: every dropdown and context menu scales out from its exact trigger point via transform-origin.
8. Search Expand: compact search icon unrolls into the search bar while sibling icons slide smoothly aside.
9. Velocity Tilt: slider value bubbles tilt proportionally to drag speed and settle upright when drag stops.
10. Liquid Heart: favorite/like icons fill with a sloshing SVG wave before settling solid.
Keep every interaction under 16ms per frame using transform and opacity only.
```

## How a bot uses this in Agent Wars

- **Safer HUD & creator controls:** Use **Hold to Confirm** on delete/reset/abandon actions so players and QonMe creators never lose work on an accidental tap.
- **Responsive menus & loadouts:** Use **Tab Pill Glide**, **Origin-Aware Menu**, **Search Expand**, and **Toggle Squash** across weapon loadouts, settings, and mini-game selectors.
- **Async actions & publishing:** Use **Button to Progress** and **Skeleton Handoff** when loading arenas, saving builds, or publishing creator maps.
- **VR / touch note:** Disable hover-only **Magnetic Button** on touch/Quest pointer inputs or bind it to ray-hover; keep all transitions GPU-composited (`transform` / `opacity`) and honor `prefers-reduced-motion`.
