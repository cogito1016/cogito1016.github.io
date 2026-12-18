---
title: "When There's No Rule Yet, Bring Evidence, Not Arguments: Getting My First Open-Source PR Merged"
description: "On my first open-source PR, the maintainer replied that he wasn't sure and was leaning towards not taking it. Instead of arguing, I found one piece of evidence he could use to decide, and the outcome changed. Here's how I found that evidence, chose what to say, and asked again."
categories: "open-source"
tag: ["open-source", "swiftterm", "ghostty", "pull-request", "code-review", "retrospective"]
ko_url: /open-source/evidence-not-argument/
permalink: /en/open-source/evidence-not-argument/
toc: true
---

On my first open-source PR, the maintainer replied that **he wasn't sure, and was leaning towards not taking it.**
A few days later, the same maintainer wrote **"Merging - thank you!"**

What happened in between was a single comment. Not a rebuttal, just one piece of evidence.
Here's how I found that evidence, how I chose what to include, and how I asked again.

## 1. The situation: one period

[SwiftTerm](https://github.com/migueldeicaza/SwiftTerm) turns file paths in terminal output into clickable links.
But when a path came at the end of a sentence, the trailing period ended up inside the link. ([#882](https://github.com/migueldeicaza/SwiftTerm/issues/882))

```
The PR description is in /Users/alice/project/pr.md.
```

I fixed this bug and opened [PR #889](https://github.com/migueldeicaza/SwiftTerm/pull/889). I wrote about getting to that PR in [my previous post](/en/open-source/jaydash-first-open-source/).

## 2. The maintainer's reply: "I am wondering"

A few days later, the maintainer, Miguel de Icaza, left a comment.

> Someone suggested a PR linked here, but I am wondering if this belongs in SwiftTerm, and instead it should be a host decision on what to do with it, the link might show the dot, but the host could decide to have its own set of rules, or even validate the presence of the file before determining what to do.
>
> So I am leaning towards not handling this as a special case in SwiftTerm and delegating this to hosts.

In other words: whether to drop the period should be up to the app that uses SwiftTerm. The app could have its own rules, or even check whether the file actually exists. So he was leaning towards not special-casing it in the library.

Three things stood out to me.

- **It wasn't about the code.** Nothing said the regex was wrong. The question was *where* this decision should be made.
- **It wasn't a final answer.** "I am wondering", "leaning towards". I read it as: he hadn't settled on a rule yet.
- **The phrase "special case".** He saw this PR as adding one more exception for periods.

If there's no rule yet, you can offer one more thing to weigh. So instead of looking for a counterargument, I went looking for evidence.

## 3. Finding the evidence: where did the regex come from?

I already knew something from writing the PR. The fix was **ported from a commit in Ghostty**, another open-source terminal. For that to count as evidence, I had to confirm that SwiftTerm really does follow Ghostty.

I went back through the code and the history.

- The commit that introduced the current link detection was titled "Replace poor man's link matching with **Ghostty's regex**". Miguel wrote it himself.
- The regex variable is named `ghosttyImplicitLinkRegex`, and the test file is `GhosttyImplicitLinkDetectionTests.swift`. The test cases came from Ghostty too.
- Comments throughout the code said things like "This limit matches Ghostty", and in another issue Miguel wrote himself, he pointed to "how it behaves in xterm and Ghostty" as the expected behavior.

And on the Ghostty side, commit [ff61ef60dc](https://github.com/ghostty-org/ghostty/commit/ff61ef60dca4db5d846adee62b17d746a94f07fc) changed the default regex to drop punctuation at the end of paths, and updated the expected result of the `./spaces-end.` test to `./spaces-end`.

Put together: **SwiftTerm already contains a policy that came from Ghostty, and the source of that policy had changed.**
"Should the library have a policy?" had already been answered. The remaining question was "should the policy it has stay in line with its source?"

There was also one fact that cut the other way. In an earlier issue, Miguel had suggested solving a link-range problem on the app side. So that was already his inclination.
I had no idea whether this evidence would change his mind. And it was fine if it didn't. I felt my part was just to add one fact.

## 4. Choosing the evidence: no overstatement

Once I had the evidence, I re-checked every fact that would go into the comment. Four places changed after checking.

| What I first wrote | What I found | What I changed it to |
| --- | --- | --- |
| Ghostty changed its default regex | At the time it was only on Ghostty's **main branch**, not in a release yet | on Ghostty's main branch |
| SwiftTerm will drift from Ghostty | They already give different results today | currently give different results |
| fixture | It's really just one test case | test case |
| Hosts can handle it on top | Too vague. There's an actual API apps use | `requestOpenLink` |

With only one piece of evidence, that one piece couldn't be inflated even a little.

## 5. Asking again: sentences that don't correct the other person

The hard part was tone. He's the one who built SwiftTerm and has maintained it for years. There's history I don't know, and he has no reason to listen to a stranger's views on how software should be built.

So I took these out of the draft.

- **"this isn't a SwiftTerm-specific rule"**: it reads as correcting him ("no, it's actually..."), so I dropped it and opened with "In case it's a useful data point" instead.
- **"If you'd still rather..."**: "still" can read as "if you insist anyway", so I dropped it.
- **Offering to help with the host-side approach too**: polite, but too much. Dropped.

I acknowledged that his position made sense first, and left the decision with him. This is the comment I actually posted.

> Thanks for taking the time to look at this! In case it's a useful data point: this change mirrors ghostty-org/ghostty@ff61ef60dc (Nov 23), which updated the default link regex on Ghostty's main branch, including the expected result of its `./spaces-end.` test case. Since SwiftTerm's implicit link detection is based on Ghostty's regex, the two currently give different results for paths followed by punctuation.
>
> That said, I understand the case for leaving this to hosts, and they can check links in `requestOpenLink` with either behavior. If you prefer that direction, I'm happy to close this PR.

One fact, an acknowledgment of his position, and a readiness to close. That's all.

## 6. When the answer changed

A little later, he replied.

> I am not sure what to do. On the one hand, embedding the policy and changing the policy into the library seems like a bad idea, but at the same time, we already have embedded that policy - I think I have painted myself into a corner.
>
> Ok, I think that I have to accept that I already embedded a policy and live with this. Let me review the code and compare to ghostty.

What changed his answer was the realization that **"we already have embedded that policy."**
At first he saw this PR as adding a new policy (a special case). After seeing the evidence, he saw it as keeping an existing policy in line with its source. Once the question changed, so did the answer.

He compared it against Ghostty himself, then merged it. **"Merging - thank you!"**

## Wrapping up

When there's no settled rule, what an outside contributor can offer isn't an argument, but evidence to help make the call.

---

There's one more thing this reminded me of.

Looking back, the chance to offer evidence came from Miguel's first comment. Instead of a verdict, he said "I'm not sure" first.
I later learned that Miguel co-founded GNOME, led Mono, and co-founded Xamarin.
Even someone who has been doing this that long says "I don't know."

I'll admit I'm still afraid of saying "I don't know." I always hesitate once more before I say it.
This time, I saw again how those words can lead to a good conversation. I'm going to try to let go of that fear, little by little.
