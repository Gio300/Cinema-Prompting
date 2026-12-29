---
id: 10-speedy-reference-retention
title: Reference inputs and retention rewrites
category: frameworks
branches: [framework-prompts]
tags: [keyframes, transcript, retention]
keywords: [retention, keyframes, transcript, pacing, hooks, script]
accounts: [speedy_devv]
sources: [speedy reels 12, 25]
free_stack: true
---
# 10 — Reference inputs and retention rewrites (@speedy_devv)

Sources: @speedy_devv reels 12 and 25.

## Three inputs before you ask for a video (reel 12)

The reel asks "Which 3 tools does Claude need before you ask for a video?" and shows a reference video broken into:

1. **Keyframes** — still frames of the reference, so the look is visible.
2. **Timestamps** — when each beat happens (the frames show timed beats such as the launch, the landing and the bounce).
3. **Transcript / what is said** — the words and sounds tied to those beats.

Free way to produce all three: FFmpeg for keyframes (`ffmpeg -i ref.mp4 -vf fps=1 frames/%03d.jpg`), FFmpeg scene detection for beat times, and a local Whisper model for the timestamped transcript.

```
Before making the video, study this reference.
Here are its keyframes [attach frames], its beat timestamps [list], and its timestamped transcript [text].
Describe the look, the pacing and the beat order. Then make a new video on [topic] that follows the same structure and pacing, drawn in code.
```

## Retention rewrite (reel 25)

The reel shows a retention skill: give the assistant the video and its audience-retention graph, and it lines the drop-offs up with the script and the visuals, then rewrites those moments.

```
Here is [video / preview] and its retention or drop-off notes.
Find where attention drops. For each drop, quote the script line and describe the visual at that moment.
Say why it loses people, then rewrite that moment: a stronger line, a clearer or more surprising visual, a faster cut.
Keep everything that holds attention. Return the revised script and scene list.
```

For games, the same pattern works on play sessions: where players quit or stall → what was on screen and what they were asked to do → fix that moment.
