---
title: "[Cursor-Based Paging] 1. What Is Cursor-Based Paging?"
description: "Why a data-collection API kept firing select count(*), what offset paging has to do with it, and how cursor-based paging fixed it."
categories: "paging"
tag: ["api","paging","refactoring","[series]cursor-based-paging"]
ko_url: /paging/PagingBasedOnCursor/
permalink: /en/paging/PagingBasedOnCursor/
---

Offset is not the only way to decide which slice of data to return.

# Series

[1. What Is Cursor-Based Paging?](/en/paging/PagingBasedOnCursor/)

[2. API Communication with Base64-Encoded Tokens](/en/paging/1.Base64Encoding/)

[3. Looking for Best Practices for Cursor-Paging API Requests and Responses](/en/paging/2.CursorPagingBestPractice/)

---

# Background

At one point I was asked to find out why we were seeing a flood of `select count(*)` calls that nobody could explain.

When I looked into it, it turned out that a customer with millions of rows was hitting their table with `select count(*)` over and over, and that this was driving up load on both the database and the network.

# 1. The cause

Every time a particular dataset was queried, `count(*)` was called again,

and the reason was paging.

You might say: of course paging needs `count(*)`.

The key point, though, is that this API wasn't serving pagination for a UI. It was an API for **collecting data**.

## 1.1. What paging does

It's easiest to picture a pagination bar.

To render pagination in a UI, you need the total number of pages and the data for the current page.

That information has to come from the API.

So how does the API figure it out?

It takes two parameters from the caller: `limit` (how many rows to show at once) and `page` (the current page).

## 1.2. select count(*) and offset-based paging

At that point:

1. The API runs a `count(*)` query to work out the total number of pages.
2. It uses `limit n, m` to read through n rows and then return only m of them.

That is where the load comes from, and this is offset-based paging.

## 1.3. Side effects of offset-based paging

Offset-based paging is familiar to everyone and easy to implement.

You can build it anywhere, and a company working MVP-first or in an agile way may well choose it to ship quickly.

With a small amount of data there's no problem.

But what if there's a lot of data?

Say you want to page through a table with a million rows.

With offset-based paging you have to:

1. First count all one million rows, and then
2. Use the `limit` and `page` parameters to run `limit n, m`, selecting n rows and returning only m of them as the result list.

So the more data there is, the slower it gets, and the slowdown grows rapidly.

## 1.4. Is offset-based paging always evil?

We've just looked at its downsides,

but I don't think it's evil.

The numbered pagination you see on an ordinary message board pretty much has to be implemented with offset-based paging.

It's also worth considering when there isn't much data, or when you need to move fast.

# 2. How to improve it

So how do we fix the existing API that keeps calling `select count(*)`?

By using cursor-based paging.

## 2.1. Cursor-based paging

Cursor-based paging uses the value of the last row the client saw, plus a `limit`.

In other words, you tell a client who has seen rows 1 to 10: "next time, ask for row 11."

A client that has seen rows 1 to 10 and knows "ask for 11" can then request "give me 10 rows starting at 11."

That lets you return the list easily, with no `select count(*)` at all.

## 2.2. The requirement for cursor-based paging

The data must be sorted by a **unique value**.

If it isn't unique, paging can break.

For example, say you page by `name`,

and the client asks for "the next 10 after Jayden". What if the data looks like this?

1 Jayden, age 10

2 Jayden, age 12

3 Jayden, age 14

4 AirPods, age 16

I wanted to get 10 rows starting from row 2,

but I'd get 10 rows starting from row 4.

If the sort key isn't unique, something that is unique has to be added to the `order by`.

# 3. The improvement

I'm going to implement cursor-based paging on the row's timestamp.

And in case a timestamp gets modified and rows collide (which shouldn't happen, but still), I'll use the index together with the timestamp.

**Naming**

- timestamp: `time`
- index: `idx`

## 3.1. The first query

```sql
select idx,time
from member
order by time desc, idx desc
limit 5; 
# last idx = 5, last time = 2023-05-15 17:16:02
```

- The ordering is `time desc, idx desc`.
- That means the last `idx` and `time` can be used as the starting point for the next query.

## 3.2. The next query

```sql
select idx,time
from member
where time <= '2023-05-15 17:16:02' and idx < 5
order by time desc, idx desc
limit 5;
```

- Using the `idx` and `time` from the first query, getting the next batch is easy.

# 4. Result

Even if there's another row whose `time` is also `2023-05-15 17:16:02`,

the `idx` acts as a safety net,

so we can fetch the next batch safely without the risk of skipping a duplicate.

# 5. Next

To make this work, the API has to accept `idx` and `wtime` as parameters.

But we don't take `idx` and `wtime` directly as parameters, for two main reasons:

- To keep API clients from tampering with them
- To guarantee reliability

So how do we solve that?

With Base64 encoding.

**To be continued in the next post**
