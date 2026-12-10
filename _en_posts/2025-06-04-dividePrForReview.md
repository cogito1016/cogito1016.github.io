---
title: "[Git] Git Branching in Practice: Splitting Review and Merge When a PR Gets Too Big"
description: "Looking back on splitting an oversized PR into per-feature branches for review, the cherry-pick commit-hash duplication problem it caused, and the compromise I settled on."
categories: "git"
tag: ["git"]
ko_url: /git/dividePrForReview/
permalink: /en/git/dividePrForReview/
---

Sometimes during development you end up doing too much work on a single branch, and the PR (pull request) grows so large that it's hard to review.
In this post I'll share a situation I actually ran into, what I weighed, the compromise I chose, and my thoughts afterward.

---

## The problem

I did the initial development on one branch (A), but so many commits and changes piled up that I decided **the PR would be too big to review well**.

---

## The approach

I **split the PR by responsibility** and organized it like this:

A-1 (core feature)
A-2 (depends on A-1)
A-3 (depends on A-1)

- Branches `A-1`, `A-2`, and `A-3` were all created from `main`, and the commits from branch `A` were `cherry-pick`ed into them by feature
- An **individual PR** was opened and reviewed for each branch
- Finally, `A-2` and `A-3` would be merged into `A-1`, and then `A-1` into `main`

---

## 🚨 The catch: duplicate commit hashes

But there was a serious problem.

> Branch `A` had already been merged into `dev`, and the new `A-1`, `A-2`, and `A-3` branches had been cut from `main` and filled by `cherry-pick`,
> so **the commit hashes were different**, which meant that merging them into `dev` could **duplicate the commits**.

If your CI/CD uses an automatic `main` → `dev` merge strategy, this leaves a messy commit history.

---

## Final decision: a compromise

In the end I **opened the PR from branch A again**, and compromised by including review links for `A-1`, `A-2`, and `A-3`, organized by responsibility, in the PR description.

- Merging happens only from branch `A`
- Reviews happen on `A-1`, `A-2`, and `A-3`, **split by feature so code review is easier**
- Reviewers can clearly follow each feature through the logical split

```text
Review structure by responsibility (included in the PR description):
1. Core changes that A-2 and A-3 build on. (link to the A-1 into main PR)
2. Branch A-2 covers ~~ (link to the A-2 into A-1 PR)
3. Branch A-3 covers ~~ (link to the A-3 into A-1 PR)
```

## Summary

Here's the whole situation in order:

1. Branch A exists with development finished
2. Too many commits make the PR hard to review
3. Per-feature branches (A-1, A-2, A-3) are cut from A
4. Each branch keeps only its feature's commits and gets a PR
5. Reviews happen separately on A-1 to A-3
6. Merging is unified into the single branch A, which is merged into main
7. A-1 to A-3 are discarded
8. The main/dev history stays clean, with no duplicate commits

If I had planned this strategy before starting development, it would have wrapped up much more cleanly. I think it would be far cleaner to create branch A first, cut branch A-1 from it to work on the core,
open a PR when A-1 is done and merge it into A,  
→ then, when A-2 is done, open a PR and merge it into A,  
→ then, when A-3 is done, open a PR and merge it into A.

## Looking back

One important lesson from this experience is that there's no single right answer in Git. (Even within our team, when we discussed this situation, everyone suggested a different approach.)

Branching strategy can vary with the team's CI/CD setup, review culture, and deployment process. What matters, I think, is thinking about a sustainable Git strategy and keeping a record so you can make a better choice next time.

I'll wrap up hoping this record helps someone (it might, right? 😅).
