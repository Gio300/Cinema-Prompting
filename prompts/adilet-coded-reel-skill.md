---
id: adilet-coded-reel-skill
title: One line to a coded reel
category: cinema
branches: [cinema-prompts, creative-ux, framework-prompts]
tags: [reels, skill folder, script, voice, captions, self check, code animation]
keywords: [reels, skill, script, voice, captions, selfcheck, explainer]
accounts: [adilet.fndr]
sources: [De4byPBoLWT, De6BhOXo0s3, De6cx6MRxbZ, De8yh94R0SZ, De9RuthIkyL, De_3hwXIBYi, DfKEQRUoIyd, Dg7KSA8IES4]
free_stack: true
---

# One line in, a coded reel out

Sources: @adilet.fndr reels De4byPBoLWT, De6BhOXo0s3, De6cx6MRxbZ, De8yh94R0SZ, De9RuthIkyL, De_3hwXIBYi, DfKEQRUoIyd, Dg7KSA8IES4.

These reels repeat one system: every reel on the account is drawn in code, not filmed and not made by a video model. The private skill folder (191 or 221 files) is behind a comment gate. Kept here is the workflow shown in the captions and on screen, rebuilt with free tools. This matches the @speedy_devv coded-explainer pipeline in prompts/09.

## Workflow

1. **One line in.** A topic or a question. Example on screen: "make a reel about why IKEA makes you walk through the whole store."
2. **Script and hook.** Write the hook first, then short spoken lines.
3. **Voice.** Record the voiceover with free speech (browser Web Speech API, or Piper locally).
4. **Animate every scene** in the style picked, in code.
5. **Captions.** Word-timed captions, synced to the voice.
6. **Audio chain.** Music and sound timed to the cuts, from free or synthesized audio.
7. **Self check.** The system watches its own video, scores the motion, and fixes weak moments.
8. **Render** the file.
9. **Feedback.** Tell it what to fix, like a real editor, and run the check again.

Rules the folder is said to hold: hook patterns, pacing rules, motion physics, word-timed captions, and an audio chain.

## Setup shown step by step (De_3hwXIBYi)

1. Use a coding assistant that can work in a local folder.
2. Make a project folder for the reels.
3. Open a local chat on that folder.
4. Ask it to check the setup.
5. Type the reel idea in one line.
6. Tell it what to fix, like an editor.

The desktop-app step is just "work in a local folder". Any coding assistant that can edit files and run commands works.

## Prompt

```
Make a vertical reel from this one line: [TOPIC OR QUESTION].
Work in the local reel folder. Write the hook and a short script, generate the voice with a free local voice, animate every scene in code in the [STYLE] style, add word-timed captions, and time free music and sound to the cuts.
Then watch the rendered video, score the hook, pacing, motion and caption timing, fix the weak moments, and render again.
Keep the script, scene list, style rules and render command in the folder so the reel can be rebuilt.
Use only free tools: Canvas or SVG or Three.js, Web Speech or Piper, FFmpeg.
```
