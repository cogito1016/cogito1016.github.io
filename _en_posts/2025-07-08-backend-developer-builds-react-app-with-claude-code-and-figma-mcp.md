---
title: "A Backend Developer Ships a Production Frontend App in 2.5 Days with Claude Code and Figma MCP"
description: "How I, a backend developer, built and deployed a back-office React app in 2.5 days with Claude Code and Figma MCP: the setup, the process, and the trial and error."
categories: "ai-tool"
tag: ["ai", "ai-tool", "claude", "ai-agent", "react", "frontend", "figma", "mcp", "[series]claude-code"]
ko_url: /ai-tool/backend-developer-builds-react-app-with-claude-code-and-figma-mcp/
permalink: /en/ai-tool/backend-developer-builds-react-app-with-claude-code-and-figma-mcp/
---

Hi! I tried out **Claude Code** and **Figma MCP**, both getting a lot of attention lately, on a real work project.

**To give you the conclusion first:** I was able to build a back-office admin application to a fully working state in **2.5 days (about 20 hours)**. There are details left to polish, but every feature works, and it's deployed to production.

In this post I'll share in detail how I applied Claude Code and Figma MCP at work, and the trial and error along the way.

---

## 🔍 What is Figma MCP?

### Definition

Figma MCP (Model Context Protocol) is a standardized protocol that lets AI models interact directly with Figma design resources.

Put simply, it's **a bridge that lets Claude and other AI tools read and understand Figma design files directly**.

### Why MCP is a big deal

MCP is a standardized protocol that helps AI systems connect smoothly to all kinds of data sources. In frontend development in particular, it can automate work like:

- **Turning designs into code automatically**
- **Extracting design tokens automatically**
- **Supporting component-based development**
- **Keeping design and development consistent**

---

## ⚙️ Connecting Figma MCP to Claude Code

### Step 1: Set up the Figma desktop app

You need to enable the MCP server in the Figma desktop app.

```
Figma Desktop → Preferences → Enable Dev Mode MCP Server ✅
Server address: http://127.0.0.1:3845/sse
```

**Important**: MCP only works with Figma files where Dev Mode is enabled.

### Step 2: Connect the MCP server to Claude Code

Add the MCP server from the terminal with this command:

```bash
claude mcp add --transport sse figma-dev-mode http://127.0.0.1:3845/sse
```

### Step 3: Check the connection

Type `/mcp` in Claude Code to see the list of connected MCP servers. Once it's connected properly, the Figma tools become available.

---

## 🏗️ Strategy for setting up the micro-frontend app

### Building on a proven pattern

When starting the new project, I told Claude Code to **build the app by following the patterns of an existing, successful app**. The idea was to reuse a proven architecture to keep things stable.

### Why reuse a proven structure

1. **Ready to use right away**: the pattern is already proven in production
2. **Consistency**: the same architecture as our other applications
3. **Fewer problems**: avoids issues that earlier projects already solved
4. **Less to learn**: minimizes the risk of introducing a new pattern

---

## 🎨 Why connecting to the design system matters

### The problem I found

The most important discovery when using Figma MCP was that **you have to make the AI clearly aware that a design system already exists**.

At first I was happy that it turned Figma designs into code so quickly, but I soon realized it was implementing them with raw CSS and inline styles. We use a well-organized design system, so I needed to deal with that.

### What I did

1. **Told it to analyze existing component patterns**: study how the successful app uses the design system
2. **Pointed it to components explicitly**: told Claude Code to follow design system patterns when implementing specific components
3. **Required design tokens**: styling based on CSS variables and tokens

```tsx
// Example of applying design system tokens
const styles = {
  gap: "var(--ds-space-5)",
  padding: "var(--ds-space-4)", 
  color: "var(--ds-text-secondary)",
  borderRadius: "var(--ds-radius-medium)"
}
```

---

## 🎯 A step-by-step approach: don't hand the AI everything at once

### Why go step by step

The key was **taking it one step at a time** instead of trying to build every feature at once.

At first I wrote a prompt dozens of lines long and tried to get everything done in one go, but at some point it reached a state I couldn't recover from and the project went off the rails.

### How the steps went

**Step 1: Build the basic structure**
```
Request: "Start with the empty-state screen. Follow the existing successful pattern."
Check: confirm the basic layout and routing work
Feedback: "The navigation buttons weren't created."
```

**Step 2: Modal-based CRUD**
```
Request: "Implement the data creation modal. Use this Figma component as a reference."
Check: confirm modal behavior and form validation  
Feedback: "Please use the design system's Button component."
```

**Step 3: API integration**
```
Request: "Implement the OAuth authentication with the existing pattern."
Check: test token management and API calls
Feedback: "The token storage key pattern is different. Match the existing approach."
```

### Protecting what already works

During development, **adding a new feature often broke existing features that had been working fine**. So careful review and feedback at every step was essential to keep the overall direction on track.

For example:
- Adding file upload broke an existing modal
- File upload logic caused existing validation logic to go missing
- New state management logic caused problems with existing API integration

---

## 🛠️ How I actually used it, and prompt patterns

### Effective requests

**1. A Figma component link plus clear requirements**

```
"Implement the data creation modal from this Figma link.
https://figma.com/design/example/App?node-id=156-138891

Requirements:
- Use our own design system components
- Follow the modal pattern from the existing successful app  
- Keep TypeScript types safe
- Include form validation"
```

**2. Lean on existing successful examples**

```
"Implement this the same way as the file upload logic in the other application.
Use the two-step validation (client + server) pattern."
```

### Effective feedback patterns

1. **Give clear context**: explain the overall situation and goal
2. **Be specific**: "This API call returns a 400 error", "The API response is wrapped in a data field"
3. **Limit the scope**: "Only change this file and don't touch anything else"
4. **Keep patterns consistent**: "Make it the same structure as our other applications"

---

## 🚀 The final result

**What I built in 2.5 days:**

✅ **A complete CRUD system** (create/read/update/delete) ✅ **Excel file upload/download**
✅ **OAuth authentication** ✅ **Two-step file validation** (client + server)
✅ **Consistent use of the design system** ✅ **Responsive layout**
✅ **Error handling and loading states**

---

## 🤔 Limits and things to improve

### The fatigue of repeating yourself

It often kept making the same mistakes:

- Recreating problems that had already been fixed
- Trying to use design system components that don't exist
- Parsing the API response structure wrong
- Reverting changes I'd already made

### Not understanding unwritten rules

I had to explain project-specific rules every time, like "don't touch this part" or "avoid this pattern, it's legacy."

### Overconfidence

It tried to implement even complex architecture decisions with total confidence, so I had to keep verifying and course-correcting.

### The limits of Claude.md

I wrote a Claude.md in the project root and kept it updated, but ran into these problems:

- As the project grew, the guidelines got pushed down the priority list
- With a large codebase, the guidelines got dropped because of token limits
- Recent conversation took priority
- As the history of file edits piled up, the original guidelines got diluted

**Workaround**: for now I add "Be sure to follow Claude.md" to every prompt. 😅

### Unstable Figma MCP connection

When I gave it a Figma component link, the response sometimes stalled because of MCP connection problems.

**Workaround**: I added a note to Claude.md to check the MCP connection first whenever a response stalls.

---

## 💡 Recommended strategy for adopting it at work

### Areas you can apply it to right away

1. **Better design–development collaboration**: implement designs faster with Figma MCP
2. **Rapid prototyping**: MVPs and proof-of-concept projects
3. **Legacy refactoring**: gradual improvements based on existing patterns
4. **Repetitive CRUD work**: admin screens that follow similar patterns

### What successful adoption needs

**1. A stronger code review process**
- A systematic process for verifying AI-generated code
- Extra review for security, performance, and maintainability

**2. Written team conventions**
- An AI guidelines document for each project
- Clear rules for using the design system
- Documented coding style and architecture patterns

**3. A gradual rollout**
- Start with lower-stakes projects
- Build up the team's skill with AI tools
- Apply it to core projects once you have a track record

---

## 🌟 Conclusions and suggestions

Claude Code and Figma MCP are clearly powerful tools. But I realized that the key is **using the tools, not depending on them**.

### How the work actually split

- **Overall architecture** → the developer, directly
- **Mapping to the design system** → help from AI tools + developer verification
- **Business logic** → generated by AI + revised by the developer
- **Deployment and operations setup** → the developer, directly

### What made it work

1. **Leaning on existing successful patterns**: reusing a proven structure for stability
2. **A systematic, step-by-step approach**: not trying to build everything at once
3. **Design consistency via Figma MCP**: implementation based on the design system
4. **Continuous verification and feedback**: careful review at every step

### Looking ahead

AI tools are evolving fast, but in the end what matters is **how effectively you use them**. It's time to think beyond code generation, about how AI and developers will collaborate across the whole development process.

In particular, I think these areas need more research and experimentation:

- **Code review processes that involve AI**
- **Integrating design systems with AI tools**
- **Team-level strategies for adopting AI tools**
- **Quality control for AI-generated code**

If you've built things with AI tools too, please share your experience in the comments so we can learn and grow together.

Thank you!

---

## 📚 References

- [Claude Code documentation](https://docs.anthropic.com)
- [Model Context Protocol (MCP) guide](https://modelcontextprotocol.io)
- [Figma Dev Mode guide](https://figma.com/developers)
