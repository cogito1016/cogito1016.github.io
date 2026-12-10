---
layout: single
title: "About"
permalink: /en/about/
lang: en
locale: en-US
ko_url: /about/
description: "About Jayden (Jaehyeong Kim), a backend developer: what I work on, what I care about, open source, and what I write here."
author_profile: false
---

<div class="profile">
  <img class="profile__avatar" src="https://github.com/cogito1016.png" alt="Jayden (Jaehyeong Kim)" width="88" height="88">
  <div>
    <p class="profile__name">Jayden <span>Jaehyeong Kim</span></p>
    <p class="profile__role">Backend Developer · since 2020</p>
    <p class="profile__links">
      <a href="https://github.com/cogito1016" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>
      <a href="https://www.linkedin.com/in/jaehyeong-kim-09a6a51b5/" target="_blank" rel="noopener"><i class="fab fa-linkedin" aria-hidden="true"></i> LinkedIn</a>
      <a href="/en/contact/"><i class="fas fa-envelope" aria-hidden="true"></i> Get in touch</a>
    </p>
  </div>
</div>

Hi, I'm Jayden, a backend developer.

I started out as a full-stack developer in 2020 and now focus on the backend. I work in a cross-functional squad, and even when I'm building a single feature I like to follow the "why is this slow?" and "why was it designed this way?" questions all the way down. This blog is where I write those investigations up.

## What I work on

- **Performance:** I like improvements you can measure, such as cutting a lookup from 4,000 calls per second to 200, or collapsing a query that ran once per product into a single call.
- **API and data design:** cursor-based paging, and structures like a ranking system that keeps working when the requirements change.
- **Working with AI tools:** I bring Claude Code and MCP into real projects, and I also write down what gets lost when things get faster.
- **Open source:** I publish tools I built for myself, and when I hit a bug in a library I use, I try to fix it upstream.

## Stack

<dl class="stack-list">
  <dt>Backend</dt><dd>NestJS, Node.js, TypeScript, Go, Python</dd>
  <dt>Data</dt><dd>MySQL, TypeORM, Knex</dd>
  <dt>Cloud</dt><dd>AWS</dd>
  <dt>AI</dt><dd>Claude Code, MCP, Bedrock, LangChain</dd>
  <dt>Other</dt><dd>Swift/SwiftUI (side projects)</dd>
</dl>

## Open source

- **[Jaydash](https://github.com/cogito1016/Jaydash):** a macOS side panel that sits next to your screen. It brings your calendar, system stats, Docker, notes, and a terminal into one place, and it's my first public open-source project. ([the story](/en/open-source/jaydash-first-open-source/))
- **[SwiftTerm](https://github.com/migueldeicaza/SwiftTerm):** I found a bug in the Swift terminal library that Jaydash uses and sent my first pull request. ([#889](https://github.com/migueldeicaza/SwiftTerm/pull/889))

## Where to start

- [How we cut 4,000 calls per second down to 200](/en/db/reduceQureyRequest/)
- [The MySQL UPDATE trap: multi-column updates are applied in order](/en/db/the-trap-of-the-mysql-update-set-statement/)
- [Claude Code at work: a business module in four hours](/en/ai-tool/Claude-Code-Practical-Application-Day-1/)
- [Build fast, or learn properly?](/en/ai-tool/ai-development-dilemma-productivity-vs-learning/)

Posts were first written in Korean; the English versions are translations. If you have thoughts on a post or a topic you'd like to talk about, feel free to [get in touch](/en/contact/).
