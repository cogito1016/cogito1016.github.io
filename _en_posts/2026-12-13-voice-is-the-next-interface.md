---
title: "Putting AI to Work While Doing the Dishes: The Next Bottleneck Is the Interface"
description: "I spent a day looking for a voice mode so I could keep working with a coding agent while my hands and eyes were busy. Along the way, I came to think the next thing that needs to get faster is the channel between people and computers."
categories: "ai-tool"
tag: ["ai", "voice", "claude-code", "smart-glasses", "hci", "developer-tools"]
ko_url: /ai-tool/voice-is-the-next-interface/
permalink: /en/ai-tool/voice-is-the-next-interface/
---

At least in my own work, productivity inside the computer feels like it has hit its ceiling.
With AI, writing code, running tests and opening PRs now move along on their own once I give the instruction.

But when I wanted to keep giving it work while doing chores, I got stuck somewhere unexpected:
**the channel I use to give those instructions is still a keyboard and a screen.**

This post is a record of a day spent trying to get around that bottleneck.

![Before AI, the work inside the computer was the bottleneck. Now the keyboard-and-screen channel is. Next, voice becomes the main channel and glasses are used only when you must see something](/images/2026-12-13-voice-is-the-next-interface/voice-interface-en.svg)

## 1. What I wanted: giving work without hands or eyes

These days I run my personal projects with the Projects feature in Claude Code.
You talk to an AI called the coordinator, and it opens a thread for each task, hands the work off, and reports back with the results.

At home I mostly use a Mac. When I'm washing dishes or cleaning, I can't even touch my phone.
I wanted to keep talking to the coordinator and keep work moving during that time too.

The conditions were simple:

- **No hands.** I give instructions by speaking.
- **No eyes on the screen.** I hear progress and results.

## 2. The desktop app had no voice

First I checked the Mac desktop app. The Projects screen had no voice mode.
Searching GitHub issues, I found I wasn't the only one. Several requests for "voice mode in Projects" were already open.

So I narrowed my own feature request to the part that didn't overlap. ([#116766](https://github.com/anthropics/claude-code/issues/116766))
Not "let me talk by voice," but **let me unblock threads without the screen.**
When a thread starts waiting on me, tell me out loud, and when I answer by voice, pass that answer to the thread.
Even with a voice mode, without this the work stops right there while I'm not looking.

## 3. What stopped me from building it: the terms

Just filing a request and waiting felt like too little, so I thought about building something myself.
The plan was a Chrome extension: on the web page, it would read the coordinator's replies aloud, transcribe what I said, put it in the input box and send it.

Before building, I checked the terms of service first.
The problem was the "type and send" part. The terms say that, unless you use an API key or have explicit permission, you may not **access the service through automated means such as a bot or script.** ([Anthropic Consumer Terms](https://www.anthropic.com/legal/consumer-terms))
An extension I made for my own convenience could get my account suspended.

So I **looked into the extension and put it on hold.** A read-aloud-only version might be fine, but I decided not to build the part that types and sends for me.

## 4. But the web already had it

Then I opened the project page on the web and found a button next to the input box I hadn't seen before:
**"Claude와 대화하기" ("Talk with Claude" in my Korean UI).** Projects on the web already had a voice mode.

I tried it right away, **while actually washing the dishes**, handing off work by voice as if on a phone call. The tasks were simple ones: a quick web search and a code change.

- When I asked out loud, **a thread opened.**
- Midway, it **told me the progress out loud**, the same way the coordinator passes along a thread's progress as it goes.
- When the thread finished, it **read me a summary of the result.**

Here's what it was like:

- **The waiting didn't feel frustrating.** Hearing progress along the way made the wait fine.
- **It understood me even with the water running.** The recognition felt better than macOS dictation.
- **There was no moment where voice failed and I had to look at the screen.** It never misheard me in a way I had to correct.

At first I had one worry: that voice mode would lose the project's context and go off on its own track.
In practice, that only applied to light back-and-forth. The voice partner answered short small talk itself, but **important requests ended up going to the coordinator.** When I asked something specific, like "what did we decide for that icon?", it said "let me check" and came back a moment later with the correct answer.
So the flow of work never broke. How it's split internally isn't described in the official docs, so this is just what I felt from using it.

"Ask, wait, listen" all happened within a single call, without looking at the screen.
The extension I had put on hold was no longer needed at all.

The one letdown is that this is still web-only. The Mac desktop app I mainly use at home still has no voice button.

## 5. It wasn't just me

Things are moving the same way elsewhere. Google said 63% of Gemini app users talk with it by voice. ([Google Korea blog](https://blog.google/intl/ko-kr/company-news/inside-google/gemini-one-billion-monthly-users-kr/))
OpenAI is rolling out voice that can start Codex tasks and report progress, blockers and results out loud. ([OpenAI docs](https://learn.chatgpt.com/codex/features/voice)) It's almost exactly what I wanted while washing the dishes.

## 6. What works by voice, and what needs eyes

The tasks I handed off this time were simple, so voice was enough. But as work gets bigger, a moment always comes when you need to see something. So I tried setting a rule.

**If it can be undone and fits in a sentence or two, voice is enough. If it can't be undone, or you have to read the content itself to decide, you need a screen.**

| Voice is enough | Needs a screen |
| --- | --- |
| Assigning a task | Reviewing a code diff |
| Hearing progress and a summary of results | Confirming the target of something irreversible, like a deploy, merge or delete |
| A short answer like "yes, go ahead" | A decision with many options, or numbers and tables to compare |
| Picking one of two or three options | Checking a UI design or screenshot |

If every item on the right sends me back to the screen, my hands and eyes still aren't free.
What I need is "a screen that shows only what I must see, just for a moment." Smart glasses with a small display do about that much today. They show messages and captions, too small to read a diff, but enough for an approve button and a one-line summary. ([Meta](https://about.fb.com/news/2025/09/meta-ray-ban-display/))

## 7. Wrapping up: if the bottleneck moved, here's what's needed

Thanks to AI, work gets done **inside** the computer remarkably fast.
But the **channel** I use to direct and check that work is still a keyboard and a screen. The bottleneck has moved there.

The web voice mode widened that channel a little. The Mac desktop app I use at home still has no voice. Beyond that, for hands and eyes to be truly free, three more things are needed:

1. **Spoken alerts.** When a thread finishes or starts waiting on me, tell me out loud instead of with an on-screen notification.
2. **Spoken approvals.** For anything in the left column, my spoken answer should go straight to the thread.
3. **Showing only what must be seen.** Pick out only the items in the right column and flash them on the nearest screen, glasses or phone.

Items 1 and 2 are what I requested in [#116766](https://github.com/anthropics/claude-code/issues/116766), and I haven't been able to try them yet. Item 3 is where I think smart glasses fit best.

Until then, I plan to **make the most of the web and mobile apps** to stay productive even when my hands and eyes are busy.
After productivity inside the computer comes productivity between the computer and the person.
