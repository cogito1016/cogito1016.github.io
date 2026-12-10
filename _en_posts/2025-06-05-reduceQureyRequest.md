---
title: "[Speeding Up Product Thumbnail Badges] 1. Cutting 4,000 Calls per Second Down to 200"
description: "Product thumbnail badges were being queried 4,000 times per second. Query tuning, an index redesign, and batched lookups brought that down to 200."
categories: "db"
tag: ["db", "query", "refactoring", "[series]refactor-select-product"]
ko_url: /db/reduceQureyRequest/
permalink: /en/db/reduceQureyRequest/
---

![Product images with various badges on the thumbnail, such as discount rate, free shipping, and best seller labels](https://cogito1016.github.io/images/2025-06-05-reduceQureyRequest/image.png)  
See the badges at the top left and bottom of the image? They're the star of this post!

---

Recently I discovered that the badge feature attached to product thumbnails was being called from many different places and was causing **serious performance degradation**. That led me to do **query tuning, an index redesign, and an overhaul of the lookup logic**, which brought **a 95% drop in calls per second**.

In this post I'll walk through what the problem was and how I solved it, focusing on the technical side.

---

## 🧨 The problem

The logic that attaches two main badges to each product was shared by pages like these:

- Promotions
- Product listings
- Product detail pages
- etc.

But **each of these places ran its own separate lookup every time**, which caused the following.

### 🔍 The numbers

| Metric                         | Value             |
| ------------------------------ | ----------------- |
| **Badge queries per second**   | about 4,000       |
| **Rows scanned per call**      | about 4,200       |
| **Total rows scanned per sec** | about 16,800,000  |

It was a single query, but it was being called far too often, and that one query was scanning about 16.8 million rows per second. We were worried about **DB connection errors and system load**.

---

## Strategy

To fix it, I worked on **query optimization and the calling structure** in parallel.

### 1. Query tuning: removing unneeded conditions and redesigning the index

- Old query: `WHERE col1 + col2 + col3 order by col4 desc` (col1 could be removed, and col4 was used for sorting, but no sorting was actually needed)
- New query: `WHERE col2 + col3`
- **Composite index**: simplified from `col1 + col2 + col3 order by col4 desc` → an index on `col2 + col3`

#### 🎯 Effect

- **Rows scanned per call**: dropped sharply, `4,200 → about 10`

### 2. Logic change: per-position lookups → one batched lookup

- Before, each badge lookup ran one query → **two calls per product**
- The number of badges is fixed (two), so **we fetch them all at once and split them by position in code**

#### 🎯 Effect

- **Queries per second**: `4,000 → about 200`
- About **95% less** total query volume

---

## 📊 Results

Monitoring before and after the change showed these numbers.

| When   | Peak calls per second |
| ------ | --------------------- |
| Before | about 1,800           |
| After  | about 200             |

By optimizing the query and the calling pattern side by side, we **dramatically reduced database load** and **headed off the connection errors and loading delays** that could have hit us in the long run.

**End users should also notice the thumbnail badges loading faster.**

---

## A final note: caching? refactoring? there are other ways too

This time I approached it by adjusting the query structure and the calling pattern, but problems like this can be tackled in many ways:

- **Use Redis or an in-memory cache**: cache lookup results with a TTL
- **Load lazily**: look the badges up on user interaction instead of on page entry
- **Introduce async batch processing with client polling**

There's never just one direction for an improvement. I think what matters is **applying the most feasible approach first**, within the current infrastructure and business constraints.

---

> It was a meaningful experience: I tried to make sure solving a technical problem didn't stop at shrinking a number, but turned into an improvement that mattered to both the team and our users. 😎
