---
id: adilet-agent-setup-and-memory
title: Agent setup, memory, answer style, and usage limits
category: frameworks
branches: [framework-prompts]
tags: [skills, memory, planning, review, answer first, context, limits]
keywords: [agents, memory, skills, limits, planning, review, context]
accounts: [adilet.fndr]
sources: [DeEiGKKIKqB, DeJr2zFIDFG, DhSwBWNCHHX, DhU0NFYETNn, DhYcPrbEf6t]
free_stack: true
---

# Agent setup, memory and limits

Model names in the reels (Claude, Claude Code) are examples. Johnny's rule: if it says Claude, treat it as usable for other models and systems. The logic below is written for any assistant.

## Four setup skills (DeEiGKKIKqB)

The reel says all four are free and open source.

1. **Superpowers** — stops the assistant jumping straight into code. It asks what is being built, turns that into a spec to sign off, then hands work to subagents that write the tests first.
2. **Karpathy skills** — four rules against bloated code: think before coding, keep it simple, touch only what was asked, prove it works.
3. **I Have ADHD** — answer first. Next action first, steps numbered, lists capped at five. No filler.
4. **Claude Octopus** — sends the same task to several other models and flags every place they disagree before shipping. The logic works with any set of models.

```
Before coding, ask what is being built only if it is unclear, write a short spec, and wait for sign-off only when the spec changes the goal. Write the test first. Think before coding, keep the change simple, touch only what was asked, and prove it works.
Answer with the result first, number the steps, and keep lists to five items. No filler.
When the change matters, have a second model review it and list every place the two disagree before shipping.
```

## Memory between sessions (DeJr2zFIDFG)

Four free plugins, kept as behaviours:

1. **Claude-Mem** — it knows what was done yesterday. It watches the session and feeds the relevant context back next time.
2. **Pro Workflow** — every correction becomes a rule.
3. **Autoharness** — writes its own skills from repeated work.
4. **Ars Contexta** — a second brain in plain markdown.

```
At the end of a session, write a short markdown note: what was done, what was decided, and what is still open.
When I correct you, turn the correction into a rule and save it.
When the same job happens more than once, write it down as a reusable skill.
At the start of the next session, read those notes before doing new work.
```

## Ten ways to stay inside a usage limit (DhYcPrbEf6t)

These are habits, free to apply to any assistant.

1. One chat for everything re-reads the whole chat on every send. New topic, new chat.
2. Going back to an old chat after a break costs more. Ask for a summary and start a new chat.
3. The biggest model for every job wastes the limit. Small jobs get a smaller model. Pick before starting; switching later costs extra.
4. High effort for a typo burns more of the limit. Turn effort down for simple work.
5. A huge file for one question. Paste the part needed, or say which section to read.
6. The same file in every chat. Keep it in one project or folder and point there.
7. Every app connected. Turn off what this chat does not need.
8. Web search for no reason. If no fresh information is needed, say "don't search the web".
9. "Write me a post" causes redoes. Say who it is for, how long, and what you want.
10. Five tiny messages. Put related questions in one message.

Top 3 on screen: new topic, new chat · small job, small model · one message, not five.

Check the limit before a long job: the clock starts at the first message, resets on its own schedule, and one task can use a large share.

## Free courses, as a learning order (DhU0NFYETNn)

The carousel says all six courses are free and from Anthropic. Practice on some of them needs a paid plan or an API key, so the courses are listed as a learning order, not as a required tool. The ideas transfer to other assistants.

| Order | Course | Ideas |
|---|---|---|
| 1 | Claude 101 | Connectors, Projects, Artifacts, Skills |
| 2 | AI Fluency | Delegation, Description, Discernment, Diligence |
| 3 | AI Fluency for creative work | Value, standards, the AI's role, your policy |
| 4 | AI capabilities and limitations | Prediction, knowledge, memory, steering |
| 5 | Intro to Claude Cowork | Hand over a whole task: folders, office files, browser, plugins |
| 6 | Claude Code 101 | Plan mode, project instruction file, MCP, editor |

Short on time, the carousel suggests picking one: a one-evening overview, the free plan, or the full set over about two weeks.
