---
title: "Build Fast, or Learn Properly? The Dilemma of Developing with AI"
description: "I built a product-management back office in 10 days with AI tools. But did I actually learn React? A look back at the trade-off between productivity and learning."
categories: "ai-tool"
tag: ["ai", "ai-tool", "claude", "ai-agent", "react", "frontend", "figma", "mcp", "[series]claude-code"]
ko_url: /ai-tool/ai-development-dilemma-productivity-vs-learning/
permalink: /en/ai-tool/ai-development-dilemma-productivity-vs-learning/
---

# Looking back on building a product-management back office in 10 days with AI tools

Our team is currently migrating a legacy PHP back office to a modern React + NestJS stack. With frontend developers in short supply,
I, a backend developer, built the frontend application with AI tools, and I want to share that experience.  

**What did I actually learn from this project?**   

---

## Project context

### The project

- **Duration**: 10 business days
- **Size**: 85 files, thousands of lines of code
- **Complexity**: 19 dialogs and a wide range of business logic
- **Tech stack**: React, TypeScript, TanStack Table, React Query

### Scope

The product-management back office went well beyond simple CRUD:

- Category tree management
- Setting up and managing promotions
- Bulk product status changes
- Excel upload/download
- Discount and coupon settings
- An inventory management system
- Bulk application of pricing policies
- and so on, and so on...

> ![The current product back office](https://cogito1016.github.io/images/2025-08-12-ai-development-dilemma-productivity-vs-learning/img.png)

## What 10 days produced

### Goals met

The project's **core goals were met**:

✅ **Productivity**: a backend developer built a complex React app in 10 days ✅ **Completeness**: every feature of the legacy system was implemented
✅ **Stability**: verified to work across browsers and environments  

The fact that I, a backend developer, **finished a frontend app in 10 days** was a remarkable result in itself. Implementing all 19 complex dialogs and the business logic behind them really drove home how powerful AI tools are.

## But did I learn React?

### A learning curve I didn't expect

It's interesting to think about how my backend experience affected learning the frontend.

| Area | NestJS (backend) | React (frontend) |
|------|-----------------|-------------------|
| **Understanding** | Deep understanding of dependency injection, decorators, etc. | Stopped at surface-level implementation |
| **What AI did for me** | I could analyze and improve the generated code | I only focused on getting working code |
| **What I learned** | The framework's philosophy and patterns | Almost nothing |

### Why I didn't grow

#### 1. Background knowledge matters

I learned the hard way that to use AI tools well, **a basic understanding of the technology is essential**. Because I knew the backend, I could verify and improve the NestJS code, but I couldn't do that with React.

```typescript
// To understand and improve AI-generated code,
// you need to know React patterns like this:

// ❌ creates a new function on every render
const handleClick = () => { ... }

// ✅ optimized with useCallback
const handleClick = useCallback(() => { ... }, [deps])
```

I didn't notice differences like this; I was just happy that it worked. (heh...)

#### 2. Schedule pressure and trade-offs

**I hit 70% completion in 7 days**, but with these trade-offs:

- Not enough time for code review
- Missed chances to learn patterns and anti-patterns  
- Not enough time to read the documentation
- Too little thought given to performance optimization

### What I missed

**What I missed about React:**
- Deeper React concepts (Hooks, Context, render optimization)
- The philosophy of component design
- Frontend performance optimization techniques

Personally, what I missed bothers me more. In particular, it feels uncomfortable to have finished the project without really understanding React's core concepts.

## Still, my ability to use AI grew a lot

### How my prompting evolved

Over the course of the project, **my prompting improved a lot**:

```
Early prompt example (Day 1):
"Make a product list table"
"Use this for the design spec: {FIGMA_DESIGN_LINK}"

Later prompt example (Day 7):
"Implement the product list table with TanStack Table v8
- Apply the style patterns of the existing ProductCard component
- Fetch data with the useProductQuery hook
- Manage sort/filter state in URL parameters
- Wrap it in an error boundary for stability"
```

I'm sure my prompt writing got better. I think that will keep paying off. (These are just examples: my early prompts were even simpler than this, and my later prompts asked for smaller units in more detail.)

## The AI techniques I used

### Core tool stack

The main AI tools and techniques I used on the project:

- **Claude Code**: the main code generation tool
- **Figma MCP**: design-to-code conversion
- **Few-shot learning**: pattern-based code generation
- **Chain of thought**: implementing complex logic step by step

### Few-shot learning in practice

Few-shot learning is a technique for **generating consistent code by showing the model existing code patterns**. Here's how I actually used it:

```
[The actual prompt I used]

Create a new dialog based on the existing dialog components.

Example 1) ProductDeleteDialog.tsx
- Receives an array of selected product IDs as props
- Shows a delete confirmation message
- On confirm, calls the API and refreshes the list
- Use this for the design spec: {FIGMA_DESIGN_LINK}

Example 2) CategoryEditDialog.tsx  
- Receives a category ID as props
- Handles form field validation
- Runs a mutation on save
- Use this for the design spec: {FIGMA_DESIGN_LINK}

Now, following the patterns above, create DiscountSettingDialog.tsx.
- Discount settings for the selected products
- Can choose a discount rate or a discount amount
- Includes a date range
- Use this for the design spec: {FIGMA_DESIGN_LINK}
```

This way I was able to **generate all 19 dialog components with a consistent pattern**. Honestly, at first I didn't expect it to work this well.

### Using chain of thought (CoT)

For complex components, I **broke them down into steps and approached them systematically**:

```
[Prompt for implementing the product list table]

Step 1: Analyze requirements
- Sorting (price, date added, stock, etc.)
- Filtering (category, status, price range)
- Pagination (20 per page)
- Multi-select checkboxes

Step 2: Decide on the tech stack
- Use TanStack Table v8 (reason: performance and type safety)
- Manage server state with React Query
- Style with Tailwind CSS

Step 3: Design the component structure
ProductTable/
├── ProductTable.tsx (main component)
├── ProductTableColumns.tsx (column definitions)
├── ProductTableFilters.tsx (filter UI)
└── ProductTablePagination.tsx (pagination)

Step 4: Start implementing
Implement the components following the structure above.
```

Splitting it into steps like this made Claude Code generate code much more systematically. Sometimes I planned one big piece and did it in a single prompt,
and sometimes I split it into small pieces across several prompts.

### Other features I used

- **Sub-agents**: several specialized agents split up complex work
- **SuperClaude**: used agents that SuperClaude provides
- **Various Claude Code options**: the best settings for each situation (referencing other repos, skipping permissions, etc.)

## Suggestions for using this at work

### Things to keep in mind with AI tools

From this experience, I think these points matter:

1. **The fundamentals matter**
   - AI is just a tool; without understanding the technology, its limits are obvious
   - You need to be able to verify the code it generates

2. **Balance project size and schedule**
   - Weigh the trade-off between learning and building
   - Have a strategy for managing technical debt

3. **Approach it as a team**
   - Set guidelines for using AI tools
   - Strengthen the code review process
   - Build a way to share knowledge

## Wrapping up

I think this project **showed both the potential and the limits of AI tools at the same time**. 

I achieved overwhelming productivity, but missed out on learning the technology in depth. This seems to be a new dilemma for developers in the age of AI: **"Build fast, or learn properly?"**

What's clear, though, is that developing with AI tools is now **a necessity, not an option**. What matters, I think, is how wisely you use them.

On the next project, building on this experience, I think I can strike a better **balance between productivity and learning**. At the very least, I should study React's basic concepts before I start.

---

*I hope this post is genuinely useful to developers thinking about building with AI tools. Especially if you're a backend developer who has to do frontend work, I hope my mistakes help you make better choices.*
