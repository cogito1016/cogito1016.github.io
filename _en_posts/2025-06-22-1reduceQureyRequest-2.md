---
title: "[Speeding Up Product Thumbnail Badges] 2. From 100 Query Calls to 1 by Changing the Structure"
description: "The badge query ran once per product. Switching to a batched lookup with an IN condition cut it from 100 calls to 1, the second round of improvements."
categories: "db"
tag: ["db", "query", "refactoring", "[series]refactor-select-product"]
ko_url: /db/1reduceQureyRequest-2/
permalink: /en/db/1reduceQureyRequest-2/
---

> In part 1, I fixed the excessive row scanning by tuning the query and changing how it was called. In this post I take that structure further and cut down the number of query calls themselves.

---

## 🧩 What was left

After the first round, the badge query itself was light enough. But there was still **a structural limit: it was called once for every product**.

- e.g. a product list with 100 products → 100 queries
- Each call is cheap, but the repeated calls keep tying up resources

In other words, we were sending a "light query" "many times".  
**Could we get rid of the repetition?** That was the starting point for this round.

---

## 🛠 The idea: **switch the lookup itself to a batch**

### Before (AS-IS)

- 1 product → 1 badge query
- 100 products → 100 badge queries

### After (TO-BE)

- 100 products → collect their `prod_code`s and look them up at once
- Fetch all the badges in one go, then match them to products in code

```ts
// look up prod_codes in batches of at most 100
const chunks = split(prodCodes, 100);
for (const chunk of chunks) {
  fetchBadgesByProdCodes(chunk);
}
```

---

### Caveat: handling the limits of IN

In the page designer, a page can show at most 98 products, so in practice this isn't a problem, but I added chunking to keep things flexible in the future.

- If there are more than 100 `prod_code`s → split them into groups of 100 and process them in sequence
- This keeps it both safe and scalable

---

### ✅ The effect

| Item                     | Before                                    | After                              |
| ------------------------ | ----------------------------------------- | ---------------------------------- |
| **Query calls**          | one per product (e.g. 100)                | 1–2 batched lookups at most        |
| **DB/network load**      | grows linearly with the number of products| stays nearly constant              |
| **Logic complexity**     | per-product handling needed               | one batched lookup, then mapping   |
| **Scalability**          | load grows as products grow               | constant regardless of product count |
| **Risk of failure**      | connection pressure from too many calls   | stable, with minimal calls         |

---

### Wrapping up

This went beyond making a query faster: it redesigned the lookup structure itself to cut the number of calls at the source.

A structural approach like this pays off not just in the short term, but also by heading off bottlenecks that could appear as the service grows.

I'll keep looking for repeated calls, unnecessary query structures, and patterns that hurt scalability, and keep improving them.

(I didn't originally plan a series, but one feature ended up producing two improvements 😅)
