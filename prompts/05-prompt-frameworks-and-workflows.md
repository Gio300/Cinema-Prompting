---
id: 05-prompt-frameworks
title: Prompt frameworks and agent workflows
category: frameworks
branches: [framework-prompts]
tags: [workflow, agents, loop]
keywords: [workflow, frameworks, agents, audit, drift, playwright, codemode, buildloop, architecture]
accounts: [pragmaticcoder.ai]
sources: [several]
free_stack: true
---
# 05 — Prompt frameworks and agent workflows (reels 4, 6, 7, 15, 25, 27, 28, 33, 39, 40, 43, 44, 45)

These reels are about how to prompt and how to run an AI build. Only the free, tool-agnostic techniques are kept. Product names that are paid or tied to one vendor are left out; the technique is written so it works with any assistant and our free stack.

## A. Hand it the whole job (reels 4 and 7)
Idea: stop asking small questions; give the assistant one whole job with a finish line.
```
Here is the whole job: [feature] in DELETE — Agent Wars.
Done means: [visible result], runs with no console errors, works on desktop, mobile and Quest, and uses only free/open-source libraries.
Plan it, build it, test it in the browser, fix what fails, and report the finished result.
```

## B. Six agent concepts (reel 6)
| Concept | Meaning we use | Prompt line |
|---|---|---|
| Prompt auditing | Review the prompt itself for gaps and contradictions before running it | "Audit this prompt: list missing details, conflicts and vague words, then rewrite it." |
| Decision models | Decide with clear criteria instead of vibes | "Score each option on fun, clarity, performance and effort, then pick one and say why." |
| Minimal harness | Give the agent the fewest tools and rules that still let it finish | "Use only the tools you need. Keep the setup small." |
| Software factories | Repeatable pipeline: spec → build → check → ship | "Follow the pipeline: spec, build, automated check, fix, final check." |
| Leaderless swarms | Several workers split the work without one bottleneck | "Split this into independent parts that can be built in parallel, with a shared interface." |
| Loop engineering | Design the loop: attempt, test, measure, improve | "Loop: change one thing, run the check, keep it only if the check improves." |

## C. Three rules for long-running agents (reel 15)
1. No single step quietly widens permissions or scope.
2. Failures and safety warnings are surfaced, not swallowed.
3. Long runs get a drift check against the original goal.
```
Every 3 changes, re-read the original goal and list anything you added that was not asked for. Remove it or ask before keeping it.
Do not change keys, environment settings or unrelated files.
```

## D. Build, test, fix loop (reels 25 and 27)
The reels describe models that keep working on one assignment: write code, run it, find bugs, fix them, test again. The technique is free even though the models shown are commercial.
```
Keep going on this assignment until it passes: write the code, run it in headless Chromium, find bugs from the console and screenshots, fix them, and test again.
Stop only when: no console errors, the feature is visible and playable, and the frame rate stays acceptable.
```

## E. Build order for an AI system (reel 28)
Order shown: Python & backend → how LLMs work → APIs & context → RAG → AI agents → multi-agent systems → MCP → evals & observability → security & guardrails → fine-tuning & serving.
Game-build version:
```
Build in this order and check each step before the next: core loop → controls → camera → enemies → UI → saving → multiplayer → polish (lighting, shaders, audio) → performance → QA.
```

## F. Layers of a real system (reel 33)
Layers shown: system prompt → retrieval over your docs → tools → access control → guardrails → caching → observability and evals.
Game version: design brief → asset/context folder → tools (MCP) → permissions → guardrails (performance and content rules) → caching (asset reuse) → logging and playtests.

## G. A prompt sequence (reel 39)
The reel runs prompts in one chat, in order, each building on the last. Adapted for design review:
```
1. Based on everything in this project, name 5 weaknesses in the current DELETE — Agent Wars experience that nobody has pointed out. Don't soften it.
2. What patterns do you see in how the game teaches controls and rewards players? What is the one thing players keep getting stuck on?
3. Predict the game 3 versions from now if nothing changes, then if we fix the biggest weakness. Show both side by side.
4. Write the one-paragraph design rule the team should read before every build.
```

## H. Modern web guidance (reel 40)
Free, open-source guidance from the Chrome, Edge, Firefox and MDN teams: use native browser features (dialogs, popovers, modern CSS) and scan for outdated code.
```
Use modern native web platform features for UI: <dialog>, the Popover API, CSS animations, container queries. Avoid outdated patterns. Then scan the UI code for legacy patterns and replace them.
```

## I. Answer style (reel 43) — free skills: answer first, cut filler, write less code
```
Answer first. Then numbered steps. End with one next step.
No greetings, no recaps, no filler.
Write the least code that fully solves it; prefer built-in features over new code.
```

## J. Four fixes (reel 44)
| Fix | Technique kept | Free route |
|---|---|---|
| Sounds AI-written | Check for AI tells and rewrite plainly | Plain-language rewrite rules |
| Can't see the app | Let the assistant open and click the app itself | Playwright (open source, free) |
| Too much junk in context | Trim logs and tool output before reading | Keep only errors and the relevant lines |
| Runs out mid-task | Switch to another available tool and continue | Continue with the next available assistant; no paid upgrade |
Dropped here: nothing required, but any paid plan or paid API mentioned alongside these is not used.

## K. Code mode (reel 45)
Idea: instead of many separate tool calls, have the assistant write one script that does the work and returns only the result.
```
Instead of doing this step by step, write one script that performs all the steps (build check, run the game, collect console errors, take screenshots) and print only the summary.
```
