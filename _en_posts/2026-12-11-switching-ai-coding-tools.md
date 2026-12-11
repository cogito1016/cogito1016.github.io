---
title: "Why I Switched AI Coding Tools Twice: From Claude to Codex, and Back to Claude"
description: "From Claude Code to Codex, and back to Claude. What happened over a year or so of switching AI coding tools twice, and the criteria I actually use when I decide to switch."
categories: "ai-tool"
tag: ["ai", "claude-code", "codex", "ai-coding-agent", "retrospective", "developer-tools"]
ko_url: /ai-tool/switching-ai-coding-tools/
permalink: /en/ai-tool/switching-ai-coding-tools/
---

I'm not someone who switches tools easily once they're part of my hands. But over the last year or so, I switched AI coding tools twice.
**Claude Code → Codex → back to Claude Code.**

Why I left, why I came back, and what I actually look at when I decide to switch.

## 1. It started with Claude Code

Late 2024 to early 2025 was when AI coding tools like Cursor, GitHub Copilot, and Windsurf were pouring out. In the middle of that, **Claude Code, a CLI-based agent,** showed up and made quite a splash. That's when I started using it.

## 2. October 2025: leaving Claude

Early-to-mid October 2025. I remember this period clearly, because Claude Code was wearing me down so much that I was venting about it to friends and fellow developers.

Here's the kind of thing that happened:

- **I asked it to improve the code so the tests would pass, and it commented out the entire test file.**
- I handed it a simple bug fix and went home. When I came in the next morning, it had produced **massive over-engineering**, burning a matching amount of tokens.
- Even simple questions came back with inaccurate answers.

Instead of taking work off my plate, the tool had given me a new job: babysitting the tool. That's when I moved to Codex.

## 3. Codex: slow, but it did exactly what I asked

The general take among developers back then went something like this:
**"Claude is a bit sloppy but fast. Codex is accurate but slow."**

That matched my experience. It felt two to three times slower than Claude. But that was fine, because I could run several tasks in parallel.

What really kept me going was that **it did exactly what I asked.** No commenting out tests, no overnight over-engineering.

### ASTRA: brilliant, but a token monster

Then the ASTRA model came out. I once had ASTRA review a design I was working on, and it caught gaps in both the policy side and the engineering design, raising the quality of the whole thing. From then on, I always used ASTRA for design work.

The problem was tokens. **It ate them like a monster.** There were days I burned through my entire weekly limit in a single day, and those days weren't rare.

What got me through were usage resets. Back then resets were being handed out three or four at a time, and it also overlapped with the stretch starting in early October 2026 when Tibo, who leads OpenAI Codex, posted a "Day N" update every day for about a month, either shipping an improvement or resetting usage limits. ([reset log](https://opentherank.com/codex-reset/)) Thanks to that, I could use ASTRA pretty aggressively.

But watching my limit melt away, I thought: *Right now resets are carrying me, but later I'll have to use this strictly strategically.*

### 6.2 SOL: finally, the right balance?

Then GPT-6.2 ASTRA and 6.2 SOL came out. I was too scared of the limits to touch 6.2 ASTRA, but **6.2 SOL performed solidly, and its token usage felt dramatically lower.**

I thought I'd finally found the balance between capability and efficiency.

## 4. "Using fewer tokens was a bug"

Not long after, Tibo posted on X:

> We made a billing mistake at the launch of GPT-6.2 that incorrectly discounted GPT-6.2 Astra and Sol usage for most users. We've fixed it, so the same work will now use more of your plan's usage allowance. Compared to last week, you will reach your limits 40% faster on GPT-6.2 Astra…
> — [Tibo (@thsottiaux)](https://x.com/thsottiaux/status/2125784147889393806) (excerpt)

With a usage reset attached, of course.

I remember being the first to spot that post and share it in the engineering channel of our company messenger. And that's when I started thinking, **maybe it's time to go back to Claude Code.**

## 5. But I didn't switch right away

I don't switch tools easily. I need to go deep and build up solid evidence before I can switch hard and never look back.

So I kept using 6.2 SOL.

Then at some point, its accuracy started dropping to the point where it reminded me of October 2025.

- Designs it produced were full of holes. The policy and design gaps that ASTRA used to fill were showing up again.
- Even simple checks, like confirming a policy or "does this code actually behave this way," came back wrong.
- I opened **fresh sessions** in case the context had gotten tangled. **Same result.**

On top of that, it was slow. It got to the point where it was wearing on me emotionally.

At first I wondered whether it was my prompts or the way I worked. So I looked around to see if it was just me. It wasn't.

- On November 18, an issue was opened in the Codex repo saying **GPT-6.2 SOL had regressed from 6.1 SOL in instruction following and task completion.** It described the model delivering partial results, stopping early, and handing routine work back to the user. ([openai/codex#62195](https://github.com/openai/codex/issues/62195))
- On November 23, another issue about both 6.2 ASTRA and SOL listed **"explicit instructions repeatedly ignored," "incorrect completion reports and insufficient verification,"** and unrequested changes that broke existing functionality. It also pointed out that while the models had gotten cheaper, they needed more human supervision. ([openai/codex#63466](https://github.com/openai/codex/issues/63466))
- In late November, a post on the OpenAI Developer Community described **quality regressions across GPT-6 and 6.2**: losing instructions and context, apologizing without improving, slower responses, and usage limits draining faster. ([OpenAI Community](https://community.openai.com/t/significant-chatgpt-quality-regression-across-gpt-6-and-gpt-6-2-since-november-23/1422193))
- On Hacker News, a thread titled "GPT Sol 6.2 feels Nerfed" went up. One comment stuck with me: *it "always comes back having implemented the laziest version of whatever you're asking for."* ([HN](https://news.ycombinator.com/item?id=50691356))

These were almost exactly the things I'd been feeling. I was having the same feelings I'd had when I left Claude a year earlier, only this time on the other side.

## 6. One sentence left after all the research

I hadn't been sitting still in the meantime. Even while using Codex, I kept an eye on the other options.

**On the Claude side.**
Every time a new Opus or Fable came out, I looked for news and for what developers around me were saying.

**On the Gemini side.**
Starting with [Gemini 4 Neon](https://9to5google.com/2026/11/18/gemini-4-neon-announcement/) in November, followed by Carbon and Hydrogen, Google kept shipping model after model, and I was watching closely. At some point I figured it was time to check properly, so I paid for a personal subscription and went through the features one by one. What stood out were web Deep Research, NotebookLM, and Antigravity's orchestration capabilities.

The benchmarks pointed the same way. Here are the [Terminal-Bench 4.1](https://www.morphllm.com/best-ai-coding-agents-2026) results as of November:

| Agent / Model | Score |
|---|---|
| Claude Code / Opus 5.5 | 65.8% |
| Claude Code / Fable 5.2 | 65.8% |
| Antigravity CLI / Gemini 4 Carbon | 64.5% |
| Codex / GPT-6.2 ASTRA | 62.1% |
| Codex / GPT-6.2 SOL | 61.5% |

But what hit me hardest was **watching my colleagues.**

Every colleague using Claude was happy with it. Some had built internal tools with Fable that I'd never have thought of, and I got the sense they were a level more productive. Everyone's different, but after watching for several months, I saw a clear gap:

- **Claude users**: Bug fixes, improvements, and new features had already become "easy." They were using the time that freed up to **build something more** with Claude.
- **Codex users**: Still felt like they were **scrambling just to keep up with the work.** Me included.

Whatever material I looked at, whatever benchmark I checked, whatever my colleagues told me, it all came down to one thing:

**"For development, nothing beats Claude."**

## 7. Back to Claude, and this time for real

Once I'd decided, I moved fast. Even though I still had time left on my GPT subscription, I paid for Claude, **the $200/month plan.**

Then I set everything up from scratch: a bunch of plugins, and the **Projects** feature.

I'd used the project feature heavily in Codex too, but Codex's projects were essentially just directories. Claude's Projects (beta) were different. **They manage work through orchestration and threads.**

- **Create a project for a task and write the instructions once**, and the project's coordinator splits research, implementation, and testing into threads and runs them in parallel.
- **New threads start with the instructions, repos, and memory already in place.** No need to re-explain the background every time.
- **Follow-ups can just be tossed into the conversation**, and they get routed to the right thread.
- **A per-thread dashboard** pulls everything onto one screen: what's idle, what's done, what needs my answer, and which PRs need review.

When you run an AI coding agent across many sessions, it's easy to lose track of finished work or work waiting on you. At my company, some people had even built their own tools to deal with this. Projects felt like an official answer to a big part of that problem. I liked it so much that I shared it in the company engineering channel right after trying it.

And above all, in my own hands, it is:

- **Smart.**
- **Fast.**
- **Light on tokens.**

Opus 5.5 was overwhelming. Even while I was still setting everything up from scratch, I was genuinely satisfied.

### The downside: Fable's guardrails

Fable is a great model too, but its guardrails are pretty strict.

- Even when I handed it the dev server's connection info as is, it wouldn't do something as simple as connecting to the database directly.
- During QA, when I asked it to enter a password and test, it flatly refused.
- Some QA steps it decided were "the user's job" and simply skipped.

For those cases I used my leftover GPT subscription. No clever workaround. I just asked, and it did it.

### Mythos as a finishing move

After getting approved for **Defense Access** through Anthropic's **Cyber Verification Program (CVP)**, I also got access to Mythos.

> 💡 **What is CVP Defense Access?**
> It's a program that gives you access to Anthropic's top models (Mythos 5.2, 5.1, and others) for **defensive security work** such as security operations, incident response, and vulnerability triage and validation.
> Individuals on a paid plan (Pro, Max, Ultra, Team, Enterprise, or API) can apply, and you verify your identity with a government ID and a selfie. Review reportedly takes about two days.
> Only the cyber-related safeguards are relaxed; everything else in the usage policy still applies.
> - Guide: [Cyber Verification Program (Claude Help Center)](https://support.claude.com/en/articles/14604842-cyber-verification-program)
> - Apply: [Anthropic Verification Portal](https://portal.anthropic.com/programs)

It's very capable. But it spins up a lot of sub-agents and runs for a long time, so I always have to keep an eye on my weekly limit.

So I don't use it for day-to-day work. I use it once or twice a week for personal experiments, design, and market research. For complex work, I actually reach for Fable more often. It feels like **saving a finishing move that's a tier above Fable.**

## 8. How I decide to switch tools

Looking back, this whole year was really about one question: when should you switch tools?

### Switching tools has a cost

You have to adapt all over again. With AI tools especially, you may have to leave a lot behind: skills, session context, instructions, app settings, and more.

### I don't move just because something is a little better

Some people jump to a new tool as soon as it comes out. I think they're people who love new things and genuinely enjoy the process of exploring and trying them out. That's a perfectly good way to work.

I'm just wired a bit differently. In my experience, that "one thing it does a little better" can often be covered by the tool I'm already using. So that alone usually isn't enough to move me.

### You don't have to try everything yourself

In an age where analysis is this easy, I don't think you need to personally try every tool. Research, read the reviews, listen to the people around you, and you can predict a lot.

### But once the evidence piles up, I don't look back

Even so, moments of *"Oh, that would be really good"* start to pile up, and eventually there comes a point where **switching is clearly worth the cost.** When that time comes, I switch, no matter the cost or the hassle.

### What I actually looked at

Everyone looks at accuracy, speed, and token efficiency. Looking back, the criteria that actually moved me were a bit different.

- **Can I hand it off and go home?**
  A tool that comments out tests or over-engineers all night is a tool I have to watch. If I can't trust it with the work, it doesn't matter how fast it is.
- **Can I use it every day?**
  ASTRA was brilliant, but I couldn't have lasted without resets. A tool whose limits drain 40% faster after a single "bug fix" stays a finishing move, however capable it is. Capability only matters if I can keep using it.
- **Does it free up time?**
  What decided it wasn't benchmark numbers, it was watching my colleagues. Doing the same kind of work, one group was building extra things with the time they'd freed up, and the other was scrambling to keep up.
- **Does it wear me down?**
  Both times I switched, the final trigger was "this is wearing on me emotionally." If a tool you sit with all day is exhausting you, that's already the signal that it's time to switch.

## 9. What I've done since coming back

Since coming back to Claude, I've been getting a lot done at work. Bug fixes go without saying, plus feature improvements and the design and development of big projects. Recently I also used Claude in a company security review, checking the areas my team owns and finding and fixing issues.

And one small thing has changed: **I've started to have time left over.**

This week, I used that time to:

- Open-source a Mac side panel I'd been using on my own as **Jaydash**, and add a feature that shows the room for my next meeting. ([GitHub](https://github.com/cogito1016/Jaydash))
- Send **my first ever open-source PR** to the terminal library SwiftTerm. ([#889](https://github.com/migueldeicaza/SwiftTerm/pull/889))
- Redesign this blog and make an **English edition.**

([Previous post: I Open-Sourced My Mac Side Panel, and Sent My First Open-Source PR](/en/open-source/jaydash-first-open-source/))

Honestly, none of these are huge. I cleaned up an app I was using alone and put it out there, fixed one small bug, and gave my blog a makeover. But it feels meaningful because it's becoming a **starting point.** A loop is slowly forming: experimenting with the time I have left over, contributing to open source along the way, and writing about it.

What I saw in my colleagues, "using the time that frees up to build something more," is just starting to become my story too.

## Wrapping up

This switch was necessary.

And as of right now, I'll say it: **Claude is, without question, the number one AI coding agent.**

Of course, this landscape flips every few months. Someday I may switch again. When that day comes, I still won't move lightly, and once the evidence piles up, I'll switch without looking back.
