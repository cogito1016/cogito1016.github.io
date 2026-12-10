---
title: "My ORDER BY Isn't Working! Is ORDER BY Inside a Subquery Safe?"
description: "Why ORDER BY inside a subquery gets ignored (a subquery is treated as an unordered table and the optimizer drops the sort), and how to guarantee the order you want."
categories: "query"
tag: ["api","query","db"]
ko_url: /query/OrderByStateInSubQuery/
permalink: /en/query/OrderByStateInSubQuery/
---

Why does the ORDER BY in a subquery get ignored?

# 1. Introduction

While implementing cursor-based paging, I settled on this pattern:

- For a request using the After cursor: `time desc, idx asc limit N`
- For a request using the Before cursor: `time asc, idx desc limit N`

In the Before case, the query above is treated as a subquery and wrapped in a main (outer) query that reverses the order.

Why wrap it in an outer query?

- `time desc, idx asc`, the After ordering, is the API's default sort spec, so Before needed to match it.
  - For example, if After returns 5, 6, 7, 8 in that order,
    Before should return 1, 2, 3, 4, not 4, 3, 2, 1.

Of course, the application code that receives the Before result could reverse it,

but I wanted the ordering guaranteed at the query level as much as possible.

# 2. The problem

## 2.1. What happened

So I ended up with a structure that has an outer query and a subquery.

When I test, I tend to evolve a query from a simple version to the full version (the one that meets the requirements), testing each step along the way.

That brought me to a stage where the subquery had an `order by` but no `limit` yet, something like the query below:

```sql
select b.*
from (
  select a.*
  from member
  order by time asc, idx desc # limit N not added yet
) a
join member b on a.idx = b.idx
order by time desc, idx asc
```

**The result:**

Surprisingly, the `order by` on `time` and `idx`, that is, the clause below, did nothing at all.

```sql
order by time asc, idx desc # limit N not added yet
```

## 2.2. The cause

It seems a bit more involved than I expected.

There appear to be two main factors.

(I've split them in two, but I don't think they're very different reasons.)

### 2.2.1. Because a subquery is a table

A subquery is also a kind of table. (Hint: we use subqueries precisely because we want to use a query's result as if it were table data.)

→ Per the SQL standard, a table (subquery) is an unordered set of rows.

→ The rows of a table (subquery) don't come in any particular order.

→ **So it's correct that `order by` doesn't take effect in a subquery.**

*(Reference: https://mariadb.com/kb/en/why-is-order-by-in-a-from-subquery-ignored/)*

### 2.2.2. The optimizer ignores ORDER BY for efficiency

In general, a subquery's `order by` doesn't affect the main query.

If you think about it,

we use a subquery so that the main query can work with the rows it returns.

I can't think of a time when the order of those rows actually mattered.

So **the MySQL optimizer seems to ignore ORDER BY in a subquery for these three reasons:**

- the overhead of sorting the data
- it's unnecessary work
- it makes optimization harder

# 3. Conclusion

## 3.1. Fix 1

Since what we want is to sort a table (the subquery's result),

the ORDER BY should go in the main (outer) query.

Then the output comes out sorted.

## 3.2. Fix 2

If you add a `limit` to the subquery along with its `order by`, you get sorted data.

This ties back to the **optimizer** in section 2.2.2.

Using `limit` caps the size of the subquery's data,

**so the data can be processed more efficiently than before (without a limit), and the `order by` is no longer ignored.**
