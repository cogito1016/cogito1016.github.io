---
title: "Claude Code at Work: A Business Module in Four Hours, and My Honest Take"
description: "Building a new business module in a large Node.js backend with Claude Code in four hours: what worked, what went wrong, and my honest take."
categories: "ai-tool"
tag: ["ai", "ai-tool", "ai-agent", "claude", "[series]claude-code"]
ko_url: /ai-tool/Claude-Code-Practical-Application-Day-1/
permalink: /en/ai-tool/Claude-Code-Practical-Application-Day-1/
---

In the previous post I looked at what Claude Code is and what makes it different. This time I actually used it at work.

The task was adding a new business module to a large production backend, and since the existing codebase was fairly complex, I was a little worried.

To give you the result first: Claude Code exceeded my expectations. Here's how I used it, what worked well, and what mistakes it made.

## 📋 Project background

The project was a large backend system that had been running for years: a microservice architecture built with Node.js and TypeScript, in a monorepo. I needed to add a new business module to it, developing quickly while staying consistent with the existing code.

## My first real project with Claude Code

### 🔍 Understanding the existing code patterns

The first thing I tried was testing how well Claude Code could understand the project's existing patterns.

```bash
# I started with a simple request
"Analyze the project's existing entity pattern and create a new business entity"
```

Claude Code started scanning the whole project. It read the existing entity files one by one to work out the pattern, and even checked which decorators and libraries the project used.
It analyzed details like validation logic and transformation patterns, then produced the new entity.

### 💫 The first mistake, and a quick recovery

Of course it wasn't perfect from the start. At first, Claude Code generated code using the wrong ORM library. (This repository uses Knex, but out of nowhere it built everything around TypeORM...)

Honestly, this happened fairly often. The project structure was complex, so Claude Code sometimes made wrong assumptions. For example:
- Trying to import helper functions that didn't exist
- Recommending libraries the project doesn't use
- Trying to create files in the wrong directory structure

```typescript
// The code Claude Code generated first
@Entity('business_entity')
export class BusinessEntity {
  @PrimaryGeneratedColumn()
  id: number;
  // ...
}
```

When I saw this, I gave it feedback: "This project doesn't use TypeORM." It immediately rescanned the whole project, found the data access pattern we actually use, and refactored every related file to the right pattern.

What I was watching most closely here was how quickly it took feedback and fixed things, and Claude Code was excellent at that.

That said, it sometimes tried to change far too much. I'd say "just fix this part" and it would try to refactor every related file, so I had to keep narrowing the scope.

### ✅ It even handled the tests

When you're developing, writing tests is often the most tedious part. Mock setup and complex dependencies in particular eat up a lot of time.

```bash
# Running the tests, they failed, of course
yarn test libs/core/src/business-module/business-module.service.spec.ts
```

All 14 tests failed. Normally I'd have had to debug and fix them one by one, but Claude Code immediately analyzed why they failed and identified the mock setup problem. Then it fixed the test cases one at a time until all of them passed.

Watching that, I thought: "This is going to save a lot of time."

### 📝 Clean Git commits, too

Another strength of Claude Code was managing the Git workflow. It split the work into logical units and committed them, and the result was really clean.

```bash
git commit -m "feat: change business module code length"
git commit -m "fix: fix module code example format" 
git commit -m "test: update business module test file"
```

It naturally followed our team's commit convention (prefixes like feat, fix, test). That made code review much easier later.

### 🐛 An unexpected bug

Something fun happened during development. While testing the API, I noticed that related data wasn't being shown.

When I said "the related data is missing from the API response," Claude Code started debugging. It found a hard-coded empty array in the controller, traced through the service layer, and discovered that the actual data lookup logic was missing.

Testing further, I found the API response was returning internal fields it shouldn't. It suggested a security improvement to remove them and made the fix well.

But there were some problems along the way:
- At first it tried to remove fields that were actually needed
- It simplified the response structure so much that it broke compatibility with the frontend
- In the end I had to specify, one by one, which fields were needed    

### 🏗️ Advice on an architecture decision

While testing the data update logic Claude Code had written, I asked: "Is it right to delete all the existing related data and add it back?" An update could involve a huge amount of related data. It was obvious that this would fire off lots of unnecessary inserts and deletes.

When I shared this concern with Claude Code, it gave a fairly in-depth analysis. It pointed out the performance problem with the current approach and offered three alternatives (diff-based updates, upsert, or keeping the current approach). It even compared the pros, cons, and implementation complexity of each, and I thought it was balanced advice from a practical point of view.

## 💭 What I took away from using it

### 🎨 Fitting in with the existing code

What impressed me most was how well Claude Code fit in with the existing codebase. It accurately picked up the patterns of a large project and naturally followed the team's coding conventions. It felt like a teammate I'd worked with for a long time.

### ⚡ Fast feedback loops

I also liked being able to go back and forth with feedback in real time. When an error came up, it analyzed the cause right away, and it fixed whatever I pointed out immediately. That fast iteration sped up development overall.

### 🔎 Catching what's easy to miss

I got support across the whole development process, from writing code to tests, documentation, and Git. It was especially helpful at pointing out things that are easy to miss from a security or performance angle.

### 🤔 What still fell short

1. **Limits to understanding context**: no matter how thoroughly it scanned the project, it couldn't understand the team's unwritten rules or history. I had to explain things like "don't touch this part, it's legacy" one by one.

2. **Overconfidence**: it sometimes implemented things confidently even when it wasn't sure. With complex business logic in particular, I had to verify things again myself.

3. **Repeated mistakes**: sometimes it would repeat, in another file, a pattern I had already corrected. Having to give the same feedback every time got a little tiring.

### 📚 Value as a learning tool

It was worth more than just generating code. I learned a lot myself as it learned the existing project structure, applied best practices, and suggested better architecture.

## 📊 Concrete results

Here's how much it actually helped, in numbers.

### ⏱️ Less development time

I finished a complete CRUD API, with tests and documentation, in four hours. Normally this would have taken a day and a half to two days. That's roughly three to four times faster.

### 🎯 Better code quality

All 14 unit tests passed, and the API documentation via Swagger was done. Test coverage reached over 70%.

### 👥 Better teamwork

It produced code similar to the team's existing style, so code review was really smooth. The Git history is cleanly organized too, so it should be easy to understand when someone looks back at it later.

## 💡 Tips for using Claude Code well

Here are a few tips I picked up while using it.

### 📄 Give it plenty of project context

It helps to create a CLAUDE.md file with a project overview, the architecture, coding conventions, frequently used commands, and so on. Claude Code then understands the project better and generates more consistent code.

### 💬 Clear feedback matters

Rather than a vague "that's wrong," it's better to be specific, like "this project doesn't use TypeORM." With clear feedback, Claude Code learns and corrects quickly.

### 🔍 Verify along the way

It's important to run tests partway through and check your Git status to make sure nothing changed that you didn't intend.

## 🌟 Wrapping up

Before using Claude Code, I was skeptical: "Can AI really help with real work?" But after actually using it, it felt less like a code generator and more like a real development partner.

Of course, it still falls short of being a true "partner." I had to keep guiding it, verifying its work, and pointing it in the right direction. It felt like mentoring a new developer: capable, but without a full grasp of the project's context.

I think it shines especially on large projects and in environments where team collaboration matters. Its ability to understand the context of existing code and produce consistent code that fits the team's development culture was impressive.

Of course, Claude Code isn't a magic tool that solves everything. You still need a developer's judgment and verification, and complex business logic and architecture decisions still have to be made by people. 

To be honest, there were moments when using Claude Code was actually more tiring:
- Time spent reviewing every piece of generated code
- Constantly correcting it when it headed in the wrong direction
- Moments of thinking, "Wouldn't it be faster to just write this myself?"

But overall, it feels like I've gained a smart colleague who automates repetitive work, catches things that are easy to miss, and suggests ways to write better code. It's just that this colleague is, for now, at a junior level that still needs a lot of guidance.

I plan to keep working with Claude Code and build up more experience. Next time I hope to share how it does on a more complex project.

Personally, I'd love to see Claude Code improve in these areas:
- Remembering a learned pattern for the whole session
- Understanding a project's history and context more deeply  
- Being more careful with things it isn't sure about
- Grasping the developer's intent more accurately

Until then, I'll try to be a good guide and make the most of what Claude Code does well. Becoming a developer who grows alongside AI doesn't seem like a bad choice. 🙏
