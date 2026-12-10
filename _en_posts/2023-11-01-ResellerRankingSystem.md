---
title: "What Is the Designer Ranking System? On Flexible, Extensible Design"
description: "The requirements behind imweb's designer ranking system, and how I improved its design so it could adapt when those requirements change."
categories: "architecture"
tag: ["architecture", "log", "db"]
ko_url: /architecture/ResellerRankingSystem/
permalink: /en/architecture/ResellerRankingSystem/
---

- A bookstore's bestseller list
- A cinema's box office chart
- A music streaming service's top charts

What do these three have in common? They're all ranking systems.

This time I'll talk about the designer ranking system we introduced at imweb: what it is, what the requirements were, and how I designed it.
In particular, I want to talk about how I kept the design flexible for when the requirements change!

# What are designers and portfolios?

First, there are two important concepts to cover: designers and portfolios.

imweb has designers who build great websites using the imweb service, and the sites they build are their portfolios.

imweb customers sometimes build their own sites, but they can also browse designers' portfolios and commission one of them to build a site.

The ranking system is the system that ranks those portfolios.

# What was it like before the ranking system?

The old portfolio system relied on strictly reviewing portfolios by hand.

That approach had a number of drawbacks.

The biggest was filtering. Portfolios were sorted by "date registered" by default, so even portfolios that clients had rated highly
were hard to surface.

# How did the ranking system solve this?

With a "by ranking" filter, portfolios that clients rate highly rise to the top. Clients can look at great portfolios first,
and designers get a better chance of being commissioned and earning from it.

So let's look at what the ranking system does.

# The ranking system has two main features

1. Scoring items (likes, views)

To rank portfolios, each one needs a score. For the ranking system, we implemented likes and view counts as the items that feed the score.

![The reseller ranking system UI showing the ranking list and point status](https://cogito1016.github.io/images/2023-11-01-ResellerRankingSystem/image.png)

2. The scoring process

With scoring items in place for each portfolio, we need to combine them into a final score.
Once a week, the ranking system computes each portfolio's final score for the previous week, and the "by ranking" filter works off that score.

# How can we design this from the requirements?

So we have likes and view counts, and a final score combined once a week.

Wait a moment! "Once a week"... that sounds like it might change, doesn't it?
Let's come back to that later!

# So how do we design for these requirements?

### First design

- Add like count, view count, and final score columns to the portfolio table.
- Once a week, compute the final score from the like and view counts and update it.

At first glance this looks like it solves the requirements simply. When a customer likes or views a portfolio, the like and view count columns are updated,
and once a week we can compute the final score from the likes and views so far.

**The problem is that the final score is computed from likes and views "so far".**

Suppose we compute final scores over N weeks:

- In week N-2, the score is based on the likes and views from week N-3,
- in week N-1, it's based on weeks N-2 + N-3,
- and in week N, it's based on weeks N-1 + N-2 + N-3.

But in week N, what we want is the score for week N-1! Here's how I'd improve it.

### Improved design

- Keep the portfolio table columns added in the first design
- Create a portfolio log table
- Log which user took which action (like, view) on which portfolio

It looks like the only change is the added log table. So what does that give us?

Now, when a user likes or views a portfolio, we:

1. update the portfolio's like count and view count, and
2. also write an entry to the portfolio log table.

Then, when the weekly batch process runs, we:

1. aggregate only the log data for the previous week (e.g. 23.01.01 to 23.01.07) to compute the final score, and
2. write that score to the portfolio table's "final score" column.

Let's check the original requirements again:

1. Implement likes and view counts
2. Use a scoring process to compute the final score for the previous week

Every requirement is met.

![Overall architecture of the reseller ranking system, showing the data flow and how the components relate](https://cogito1016.github.io/images/2023-11-01-ResellerRankingSystem/image-1.png)

# But the log table looks useful for more than this, doesn't it?

1. It can be used whenever a customer inquiry or business need requires looking at what users did.

- The log table records user actions on the scoring items that feed the ranking system!

2. If the aggregation period changes from "one week" to "two weeks" or "a month", we can handle it easily.

- The log already holds the data whether it's a week or a month, so we only need to change the date range when aggregating!

3. It keeps a record of user behavior.

- For now the scoring items are only likes and views, but more could be added.
- We can log which user took which action on which portfolio, and when.
- That data opens the door to all sorts of new features.

# Looking back on the designer ranking system

Working on this project, I think I grew in two ways from a backend design perspective.

First, it reminded me that as a backend developer, when you look at business requirements and design for them, it's not just about server and database load, efficient code, and maintainability.
It's also important to spot the parts of the requirements likely to change and design so you can respond flexibly.

Second, even when a feature is built for today's business requirements, it's worth considering how it could grow into more and better features.

For example, with a log table that records user behavior:

- We could show designers "who" took "which action" on "which portfolio" and "when".
- Designers could then use that solid information to build higher-quality portfolios.
- And customers would be more likely to choose those portfolios, creating a virtuous cycle!

Thanks for reading this long post.

---

This post was originally contributed to the imweb tech blog:
[imweb tech blog](https://medium.com/imweb-tech/디자이너-랭킹시스템이란-유연하고-확장성-있는-설계에-대하여-486bca2e105f).
