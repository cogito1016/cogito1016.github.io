---
title: "I Open-Sourced My Mac Side Panel, and Sent My First Open-Source PR"
description: "What it took to turn a macOS side panel I built for myself into Jaydash, an open-source project, and what it was like to send my first open-source PR to SwiftTerm."
categories: "open-source"
tag: ["open-source", "macos", "swift", "swiftui", "github", "swiftterm", "jaydash"]
ko_url: /open-source/jaydash-first-open-source/
permalink: /en/open-source/jaydash-first-open-source/
---

I had a Mac side panel I'd built just for myself, called `Resource HUD`. I recently polished it up and published it on GitHub as **Jaydash**,
and along the way I sent **my first ever open-source PR** to SwiftTerm, the terminal library the app uses.

Here's what it was like to be on the "giving" side of open source for the first time, after only ever "using" it.

## Why I built it

I use several monitors. You can juggle multiple windows on one monitor, but what I've found most comfortable is **pinning one window to each monitor**.
Work on one, logs on another, chat or a browser on the third. That's roughly the pattern.

The trouble is all the small utilities I still need: the time and date, my calendar, notes, a terminal.

- **Calendar**: to check my schedule I have to open the Calendar app or go to Google Calendar every time. Unnecessary apps, more and more browser tabs.
- **Notes**: I have to keep a notes app or Heynote open in its own window.
- **Terminal**: I often open one for a quick command and then leave it open.

On top of that, it's never clear where these windows should go. Wherever I put them, they get buried as soon as a new window or app opens, and then I have to hunt for them or relaunch them. A vicious cycle.

So I decided to reserve a panel on one side of the screen and **pin these essentials there like a dashboard**. That's what this app is.

## What Jaydash is

Jaydash is a macOS side panel that always sits next to your screen. The name comes from "**Jay**den **dash**board". Jayden is my English name.

![The Jaydash panel with schedule, system, processes, Docker, notes, and terminal sections](https://cogito1016.github.io/images/2026-12-10-jaydash-first-open-source/jaydash-ko.png){: width="300"}
![Jaydash with the monthly calendar expanded](https://cogito1016.github.io/images/2026-12-10-jaydash-first-open-source/jaydash-month-ko.png){: width="300"}

*The screenshots were taken with the app's built-in demo data, with the UI set to Korean.*

One panel holds all of this:

| Section | What's in it |
|---|---|
| Schedule | Countdown to the current/next meeting, one-click join, today's and tomorrow's events, a monthly calendar |
| System | CPU, GPU, memory, disk, load average |
| Processes | Top processes by CPU/memory, with a quit button |
| Docker | Container status, ports, start/stop/restart |
| Notes | A block-based notepad |
| Terminal | A real zsh terminal built on SwiftTerm |

Once I actually used it, it was clear which parts I reach for:

- **Schedule**: the best part is seeing at a glance when the next meeting is and what it's about. Being able to expand the whole month is nice too. I almost never press Join, though. Most of my meetings are in meeting rooms, so I have to walk over.
- **Notes**: what I use most. I used to use Heynote a lot, and I think this has fully replaced it.
- **Terminal**: I used to open a new terminal just to run a one-off command. Now it's always in the same spot, so I just use it there.
- **System**: honestly I don't check it often. I glance at it when I feel like I'm pushing my Mac too hard. If memory use looks too high, I can close some Chrome tabs before my AI tools grind to a halt.

Repository: [https://github.com/cogito1016/Jaydash](https://github.com/cogito1016/Jaydash)

## From a personal app to a public one

Showing other people code that had only ever run on my Mac took more work than I expected.

### 1. Making it build on other people's Macs

The terminal uses the SwiftTerm library, and the dependency was pinned to `1.99.6`. That version requires **Swift 6.2**, so it wouldn't build on a machine with only the Command Line Tools and no Xcode.
So I pinned it to `1.18.0`, which builds with Swift 5.9 or later.

"It works on my machine" isn't enough. Building on someone else's setup was the first requirement for going public.

### 2. Licensing

To publish it, you have to decide how others are allowed to use the code. I added a `LICENSE` file with the MIT license,
and listed the licenses of bundled third-party code like SwiftTerm separately in `THIRD_PARTY_NOTICES.md`.

### 3. A security review

Looking at the features again as an app other people would use, I found things to fix.

- **An allowlist for meeting link domains** There's a feature that opens a calendar event's meeting link in one click.
  But anyone can send you a calendar invite, so a phishing link could be opened just like that. So I added an allowlist so that only known meeting domains like Google Meet, Zoom, Teams, Webex, Whereby, and Jitsi will open.
- **Protecting critical system processes from being quit** You can quit apps from the process list, but accidentally killing something like `loginwindow` or `WindowServer` logs you out or blanks your screen.
  Processes like these are marked with 🔒 and can't be quit.

### 4. Korean/English UI and English docs

I changed the UI to support both Korean and English, and wrote the README and other docs in English.

### 5. Scrubbing personal information

- **Screenshots**: my real calendar and process list couldn't appear in them, so I built a demo mode and took the screenshots with fake data.
- **Commit email**: I committed with my GitHub noreply email so my personal email wouldn't end up in the commit history.
- **A full sweep**: I went over all the code and docs once more to make sure no personal information was left.

I wasn't embarrassed by the code right before publishing. I think those days are behind us, because I do most of my work with AI now. And I think we should accept that and treat it as normal.

What worried me most was **security**. Since it's a public repository, I was afraid my personal information had slipped in somewhere,
so even for a small project I cross-checked it several times.

## My first open-source contribution: SwiftTerm

Jaydash's terminal runs on SwiftTerm.

Before I found this library, I tried building a screen that imitated a terminal myself, and it was really clunky. SwiftTerm let me embed an actual terminal in the app, and the quality jumped.

I'd always thought of contributing to open source as something vague and far off. But this time I got curious about how this library I use is put together, and what problems people run into with it.
As I looked around, I spotted an issue I thought I could handle, and decided to contribute. I think I also felt grateful, since it was what let me build the app properly.

### The issue I picked: a trailing period gets pulled into path links

SwiftTerm recognizes file paths in terminal output and turns them into clickable links. But when a path comes at the end of a sentence, there's a problem.

```
The PR description is in /Users/alice/project/pr.md.
```

Clicking the path here tries to open **`pr.md.`** instead of `pr.md`, a file that doesn't exist. It treats the period at the end of the sentence as part of the path. ([SwiftTerm #882](https://github.com/migueldeicaza/SwiftTerm/issues/882))

### Bringing over an existing fix

Looking into it, I found that SwiftTerm's path-matching regex is kept in sync with the one in the Ghostty terminal app, and Ghostty already had a commit fixing the same problem.

So rather than reinvent anything, I chose to **port Ghostty's fix to SwiftTerm**.

- Paths can't end in `.`, `?`, `!`, `;`, or `:`.
- But when the path itself ends in a dot, as in `cd ../..` or `ls ~/.`, it's still recognized.

### Adding tests

- I added the test cases from Ghostty's fix and the sentence from the issue as tests.
- I checked that even an extreme input, a path followed by 200 dots, matches just the path. This was to make sure the regex didn't bring back slow backtracking.
- For the 356 strings containing `/` in the existing test code, I compared the old regex's results with the new one's to confirm nothing changed except what I intended.

Finally, I ran SwiftTerm's full test suite locally. The latest SwiftTerm code needs Swift 6.2 or later, but my Mac only had the Command Line Tools (Swift 6.1), no Xcode.
Installing Xcode just to run some tests felt far too heavy, so I looked for something lighter and went with **swiftly**, the official Swift toolchain manager. swiftly lets you install just a Swift toolchain on its own. The 6.2 I installed first hung partway through the tests, so I ran them with 6.4.3.

- PR branch: 211 suites, **2,438 tests passed**
- main before the fix: 2,436 passed (the difference of 2 is the tests I added)
- I skipped 12 XCTest-only test files, since XCTest needs Xcode to run.

### fork → branch → PR

As a first-timer, even the workflow was unfamiliar. Here it is in short:

1. **Fork** the original repository to my account
2. Create a working **branch** locally (`fix-882-path-trailing-punctuation`)
3. Commit the fix and tests and **push to my fork**
4. Open a **pull request** from my fork's branch to the original repository

I don't have permission to push to the original repository, so I work on my own copy and ask, "please take this."

The PR I opened: [migueldeicaza/SwiftTerm#889](https://github.com/migueldeicaza/SwiftTerm/pull/889)

I was excited when I opened it. As I write this, I'm waiting for the maintainer's review. Even if it's closed, I'd be glad just to get a response.

## Wrapping up

Here's what I did for the first time:

- Took an app I used alone and got it to **a state where others can build and use it**
- Took care of **the things that become my responsibility the moment I publish**: licensing, security, and personal information
- Contributed to someone else's project with **fork → branch → PR**

Having done it, I realized that problems I run into might be problems other people have too. If something I build makes things even a little easier for them, I'll be glad.
I can already think of several inefficiencies I run into at work, and I'd like to build tools for those that others can use as well.

There are a few things I'd like to try next:

- **Show the meeting room in Jaydash's schedule**: most of my meetings are in meeting rooms, so I'd like to see where the next one is at a glance.
- **Keep adding features as I need them**: it's a tool I use every day, so the more I use it, the more I see what's missing.
- **A tool that makes SFTP setup easy in any IDE**: as I remember it, SFTP could be set up in IntelliJ-family IDEs and Cursor but not in VS Code or Zed. I'm not sure what it's like now, but I'd like to build a tool that makes it easy to set up whichever IDE you use.

If you're curious about Jaydash, I'd be grateful if you stopped by the repository. 👉 [https://github.com/cogito1016/Jaydash](https://github.com/cogito1016/Jaydash)
