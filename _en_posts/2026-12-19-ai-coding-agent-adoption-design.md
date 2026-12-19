---
title: "Designing an In-House AI Coding Agent: From Slack Request to PR Approval"
description: "We're about to adopt an in-house AI coding agent that takes requests in Slack, edits code, and opens a PR. The goal is junior-developer level; the start is copy and color edits. Here's the design before breaking ground: permissions, isolated workspaces (git worktree), a concurrency queue, choosing the AI tool, and deploy approval."
categories: "ai-tool"
tag: ["ai-agent", "coding-agent", "slack-bot", "socket-mode", "ai-adoption", "automation", "mcp", "git-worktree", "developer-productivity"]
ko_url: /ai-tool/ai-coding-agent-adoption-design/
permalink: /en/ai-tool/ai-coding-agent-adoption-design/
toc: true
---

**Leave a request in Slack, and an AI edits the code and opens a PR.** A human developer only reviews and approves.  
I want to bring an AI coding agent like this into my company.

The goal is **junior-developer level**: a teammate that understands a request, finds and changes the code, opens a PR, and asks when it doesn't know.  
That's where I want to get to eventually.

But I can't open that whole scope on day one. So I started small:  
**copy and color edits requested by planners and designers.**

The reason is simple. These requests come in more often than you'd think. The fix takes a few minutes, but stopping what you're doing, switching context, cutting a branch, getting a review, and deploying never takes just a few minutes.  
They're also narrow, and the result is easy to check by eye. There's no better first job to hand to an AI.

Nothing is built yet. We're still at the stage of deciding how to adopt it.  
But I think **we have to do this, no question.** So instead of asking whether, I started with how.  
This post collects that design and those concerns, right before breaking ground.

![Five steps from a Slack request to human approval, with what I weighed at each step. Out-of-scope requests go to a developer, and abandoned workspaces are cleaned up by a separate process. Start with copy and color edits; the goal is junior-developer level](/images/2026-12-19-ai-coding-agent-adoption-design/slack-ai-agent-flow-en.svg)

## 1. The overall flow

The flow is simple.

1. A requester leaves a request for the bot in Slack.
2. The request goes through an internal server to an AI running on a local MacBook.
3. The AI makes the change in an isolated workspace and opens a PR.
4. A developer reviews and approves it, and it gets deployed.

Everything from the request to checking the result stays in one Slack thread. I didn't want requesters to have to learn another tool.

### Connecting to Slack: Socket Mode

If you're building an in-house bot, Slack's **Socket Mode** is worth a look.

Normally a Slack app receives events over HTTP. Slack sends requests to your server's Request URL, so you need **a public endpoint reachable from outside.**  
But internal servers often sit behind a firewall, and security concerns can make it hard to expose an endpoint.

Socket Mode flips the direction. **Your app opens a WebSocket connection to Slack** and receives events over it. So the bot can run behind a firewall with no public endpoint. Slack's own docs name Socket Mode as the option when a firewall keeps you from exposing an HTTP endpoint.

A few things are good to know.

- **Apps listed in the Slack Marketplace can't use Socket Mode.** For an internal-only bot, that doesn't matter.
- Long-lived WebSocket connections can drop, and the connection URL is refreshed regularly, so you need **reconnection handling.** For the highest reliability in production, Slack recommends HTTP.
- Each event must be **acknowledged**, or Slack will retry it.

In my case the bot runs on an internal server with no plan to expose it, so I see this as a good fit for Socket Mode.

## 2. Who can ask, and for how much

The moment you let an AI change code, the first worry is: "What if it changes just anything?"

So first, **only people on an allowlist can call the bot.** Requests from anyone else are ignored.

Next, **permissions are split by role.** Planners and designers get only designated scopes. Right now, that means copy and colors.

Out-of-scope or wide-impact requests are blocked by two layers.

- **Code rules:** rules define which files and which kinds of changes are allowed. Anything outside them is blocked.
- **AI judgment:** requests that slip past the rules but look like they'd have a wide impact are stopped by the AI's own judgment.

A blocked request isn't just rejected. **It's handed to a developer.** From the requester's side, "I passed this to a developer" is better than "No."

Rules alone can't cover every case, and AI judgment alone is hard to trust. So I didn't settle for just one of them.

## 3. A separate workspace for every request

Each request runs in **its own isolated workspace**, a git worktree or clone created per request.  
That way requests don't touch each other's changes, and if one gets tangled, it doesn't spread to the others.

But one thing bothered me here.  
**People may not see a request through to the end.** They leave a request and forget it, or change their mind halfway and walk away.

Then workspaces pile up, and the local MacBook's storage isn't infinite.  
So I decided to have **a separate process that cleans up workspaces.**

### When to clean up

The problem is there's no way to know something is "done." **Slack gives no signal that a thread is closed.**  
So completion is inferred from the time of last activity.

- Workspaces with no activity for a while are cleaned up periodically.
- Separately, there's a cap on total capacity. Past it, the oldest go first.

### Before cleaning up

If I just deleted them, a requester who came back would find their work gone. So two things happen first.

- Any unpushed changes are **pushed to a temporary branch.**
- The Slack thread gets a notice: **"This will be cleaned up soon. Reply to keep going."**

That frees the space without losing the work.

## 4. How many at once

Running on a single local MacBook, there's a limit to how much it can handle at the same time.

So **the number of concurrent jobs is capped**, and the rest **wait in a first-in, first-out queue.** People who are waiting are told their position. If they don't know why they're waiting, the bot looks stuck.

I could have gone further: priorities, or splitting by job size.  
But I decided to **start simple and add complexity only once a real bottleneck shows up.** Complexity built before you know where things will jam mostly goes unused.

## 5. Which AI tool

The company hasn't mandated a tool, and the company pays for it.  
So I set the criteria first.

- **Can it attach internal MCP servers and local tools?** If it can't touch internal systems, what it can do shrinks a lot.
- **Can it run cleanly without a person?** If it stops midway asking for confirmation, it can't work as a bot.
- **Cost and terms of service for automated use.** Terms for a bot may differ from terms for a person using it directly.

I'll start with one tool, but build it so **the tool can be swapped later** instead of locking in. Tools change fast.

And one thing is settled: **the company bot doesn't run on my personal subscription.** Once you start running it on a personal account because it's convenient, both cost and responsibility get blurry.

## 6. A human approves the deploy

Code the AI changed doesn't ship as is.

- The default is **a PR review by a developer on the same squad.**
- For requests from planners or designers, **an approval request goes out in Slack**, so the requester can see the result and confirm it.

For very safe scopes, like copy edits, auto-merge might be worth considering later.  
But that's something to decide **after actually running it.** How safe it is will be told by the operating record, not by the design.

## Wrapping up

I haven't written a line of code yet. But while thinking it through, I kept coming back to the same question. **Not "Can I leave this to AI?" but "How much do I leave to it, and where does it hand off to a person?"**

Open permissions narrowly, and hand off to a person when a request goes beyond them.  
Isolate the work, and clean up abandoned work without losing it.  
Start simple, and add complexity when a bottleneck shows.  
A human approves deploys, and automation widens only after there's an operating record.

Copy and colors are just the start. Keeping these rules, I'll widen what it handles step by step, toward junior-developer level.

Whether these choices were right, I'll only know once it's built and running.  
After breaking ground, I'll write about what turned out differently than I expected.
