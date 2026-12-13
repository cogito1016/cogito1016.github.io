---
title: "Putting AI to Work While Doing the Dishes: The Next Bottleneck Is the Interface"
description: "I spent a day looking for a voice mode so I could keep working with a coding agent while my hands and eyes were busy. Along the way, I came to think the next thing that needs to get faster is the channel between people and computers."
categories: "ai-tool"
tag: ["ai", "voice", "claude-code", "smart-glasses", "hci", "developer-tools"]
ko_url: /ai-tool/voice-is-the-next-interface/
permalink: /en/ai-tool/voice-is-the-next-interface/
---

Productivity inside the computer feels like it has nearly hit its ceiling.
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

Just filing a request and waiting felt like too little, so I decided to build something myself.
The plan was a Chrome extension: on the web page, it would read the coordinator's replies aloud, transcribe what I said, put it in the input box and send it.

Before building, I checked the terms of service first.
The problem was the "type and send" part. The terms say that, unless you use an API key or have explicit permission, you may not **access the service through automated means such as a bot or script.** ([Anthropic Consumer Terms](https://www.anthropic.com/legal/consumer-terms))
An extension I made for my own convenience could get my account suspended.

After some thought, I accepted the risk and decided to build it **for my own use only.** If I ever published anything, it would be a read-aloud-only version.

## 4. But the web already had it

When I opened the project page on the web to try the extension, there was a button next to the input box I hadn't seen before:
**"Claude와 대화하기" ("Talk with Claude" in my Korean UI).** Projects on the web already had a voice mode.

I tried it right away, handing off work by voice as if on a phone call.

- When I asked out loud, **a thread opened.**
- Midway, it **told me the progress out loud.**
- When the thread finished, it **read me a summary of the result.**

It worked much better than I expected. "Ask, wait, listen" all happened within a single call, without looking at the screen.
I dropped the extension on the spot. There was no reason to rebuild an existing feature while taking on the terms-of-service risk.

One more thing was interesting.
For casual chat, the voice partner answered right away. But when I asked something specific, like "what did we decide for that icon?", it said "let me check" and came back a moment later with the correct answer.
**My guess** is that a fast voice responder handles the conversation and passes concrete tasks and questions to the coordinator. The official docs don't describe this, so I couldn't confirm it.

The one letdown is that this is still web-only. The Mac desktop app I use at home still has no voice button.

## 5. It wasn't just me

Just as several of the same requests were open on GitHub, there's a lot of movement toward voice elsewhere too.

- Google said the Gemini app passed 1 billion monthly users and that **63% of them talk with Gemini directly by voice.** ([Google Korea blog](https://blog.google/intl/ko-kr/company-news/inside-google/gemini-one-billion-monthly-users-kr/))
- OpenAI is rolling out voice in its desktop app that can **start Codex tasks by voice and report progress, blockers and results out loud.** ([OpenAI docs](https://learn.chatgpt.com/codex/features/voice))

The second one in particular is almost exactly what I wanted while washing the dishes.
"Giving work to an agent by voice" is a direction that has already started shipping in products.

## 6. When you do need to see: smart glasses

Speaking to give work and listening for results now works. What's left are **the moments when you do need to see something.**
A code diff, or a decision with several options, is hard to take in by ear alone. So I looked at how far smart glasses have come.

- **AI glasses without a display** are already on sale. Google and Samsung's glasses launched in Korea too, at KRW 650,000 to 700,000. ([SamMobile](https://www.sammobile.com/news/samsung-intelligent-eyewear-smart-glasses-available-launch-price/))
- **Glasses with a small display** are out as well. They show messages, directions and live captions. That's enough for a notification or an approve button, but too small to read a diff. ([Meta](https://about.fb.com/news/2025/09/meta-ray-ban-display/))
- **True AR that overlays your view** is still for early adopters. It costs over $2,000, and with AR running continuously the battery lasts about an hour. ([Snap](https://newsroom.snap.com/specs-start-shipping-today?lang=en-US))

A developer preview for putting text and buttons on that small display has opened too. ([Meta for Developers](https://developers.meta.com/blog/build-for-display-glasses/))
"Give work by voice, and glance at a summary and an approve button in your glasses" is now something you could build yourself.

## 7. Wrapping up: the next bottleneck is between people and computers

Here's what I took away.

Thanks to AI, work gets done **inside** the computer remarkably fast.
But the **channel** I use to direct and check that work is still a keyboard and a screen. The bottleneck has moved there.

The web voice mode widened that channel a little, but some things are still missing:

- **The Mac desktop app I use at home has no voice.**
- **Being told about a blocked thread out loud and unblocking it by voice** is the part I requested, and I haven't been able to try it yet.

So for now, I plan to **make the most of the web and mobile apps** to stay productive even when my hands and eyes are busy.

Most of the time, voice is enough. Give the task, hear the progress, say "yes, go ahead."
A screen only needs to be there **when there's something you really have to see.**

For keeping that "occasional screen" always on you, smart glasses look like the strongest candidate.
After productivity inside the computer comes productivity between the computer and the person.
