---
title: "Trying Claude Code: What It Means for an AI to Understand Your Whole Project"
description: "Why I switched from Cursor to Claude Code, plus /init, context management commands, and my experience with multi-file understanding and test generation, compared with Cursor."
categories: "ai-tool"
tag: ["ai", "ai-tool", "ai-agent", "claude", "[series]claude-code"]
ko_url: /ai-tool/what-is-the-claude-code/
permalink: /en/ai-tool/what-is-the-claude-code/
---

## 🤔 Why I chose Claude Code

Until now I'd been using Cursor. It was useful for autocomplete and simple code generation, but it struggled to grasp the context of a whole project or to refactor across multiple files. In real development work you almost always have to consider how the whole system flows, not a single file, so that limitation bothered me.

I also liked that Claude Code runs from the CLI. It isn't tied to an IDE and can be used freely through the terminal even in JetBrains IDEs, so I figured I could keep my existing development setup and still get help from AI.

## 🚀 Start with /init

The first step with Claude Code is to run `/init` in the project root.

```bash
claude /init
```

This isn't just initialization. It analyzes the project's folder structure, figures out the tech stack, and reads the key config files to understand the project as a whole. Then it summarizes all of that in a document called `CLAUDE.md`.

The document includes things like:
- A project overview and the tech stack
- Build and test commands
- Coding conventions and architecture patterns
- How the environment is configured

If you think about it, it plays a similar role to the onboarding document you'd give a new teammate joining the project.

## 💻 Using it in practice

### Understanding context across files

The biggest difference from other tools is that it understands the relationships between files. For example, when a NestJS project needs changes across the Controller, Service, and Repository layers, it works out what each file does and how they relate, and suggests consistent changes.

Even if you simply ask "change this function", it finds out how that function is used elsewhere and proposes a change that accounts for everything that might be affected.

### Generating tests

It automatically recognizes the test framework the project uses and writes tests in that style. If you use Jest, it writes Jest syntax and creates mock objects where needed.

What impressed me most was that it doesn't just write function-level tests; it also suggests integration test scenarios that follow the flow of the business logic.

### Breaking work into steps

When it gets a complex request, it automatically splits the work into steps. For example, if you ask it to "implement a user authentication system", it might break it down like this:

- Define the entities and DTOs
- Implement the service logic
- Create the controller endpoints
- Set up middleware and guards
- Write tests

It splits the work up systematically like this and updates you on progress as each step finishes.

## 🛠️ Essential commands

### Context management commands

| Command | What it does | When to use it |
|--------|---------------------------|------------------------|
| `/init` | Analyzes the whole project and creates CLAUDE.md | When you first start, or when the project structure changes |
| `/reload` | Re-reads CLAUDE.md | When you've edited the document yourself |

### How do you use it?

A typical workflow looks like this:

1. Run `/init` in the project root
2. Describe the feature you want in plain language
3. Review the implementation Claude proposes
4. Ask for more or for changes if needed

The important thing is to commit or stash your current state in Git before applying any changes. Code suggested by an AI isn't always perfect.

## ⚖️ Compared with Cursor

|  | Claude Code | Cursor |
|-----------|-------------|--------|
| Project understanding | Knows the overall structure | Focuses on the file you're looking at |
| Multi-file work | Can change several files at once | One file at a time |
| Where you use it | CLI, so any IDE works | VS Code only |
| Refactoring | Can handle large structural changes | Mostly simple suggestions |

I think Claude Code is better suited to larger changes and architecture-level work, while Cursor is more specialized for real-time coding assistance.

## 📋 After trying it myself

### What I liked

- It understands the whole project, so the code it writes is consistent
- It handles even complex refactoring systematically
- It writes tests and documentation along with the code
- It gets more accurate once you tailor CLAUDE.md to your project

### As you'd expect

- Even AI-written code still has to be reviewed
- Security- and performance-critical parts need an even closer look

### More than I expected
- Being CLI-based wasn't inconvenient at all.

## 📝 In summary!

I think Claude Code goes beyond a simple code generator; it's an AI tool that can be woven into the whole development process. In particular, the way it understands and keeps the project's context seems to set it apart from other tools.
If you write the project structure and guidelines into CLAUDE.md and keep it updated, it refers to them on every request. It won't be perfect in every situation, of course, but for repetitive work like boilerplate, tests, and refactoring, I saw a real boost in productivity.
I plan to keep using it across different projects and find more effective ways to work with it.   

(I only played with it for about half a day after work, but I plan to use it at work too, so this might turn into a series! 🫡) (Still, I already miss Cursor Tab...)
