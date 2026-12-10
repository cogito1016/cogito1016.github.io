---
title: "The MySQL UPDATE Trap: Multi-Column Updates Are Applied in Order"
description: "MySQL applies the SET clause of an UPDATE from left to right, which can give different results from standard SQL. A real case from working with TypeORM, and how I fixed it."
categories: "db"
tag: ["mysql", "typeorm", "db", "sql", "backend", "query"]
ko_url: /db/the-trap-of-the-mysql-update-set-statement/
permalink: /en/db/the-trap-of-the-mysql-update-set-statement/
---

It was a simple UPDATE query: increment `sort_no` by 1 and update `sort_no_desc` to match. But the result wasn't what I expected. `sort_no_desc` came out as -3. Why -3 and not -2?

This post shares an unusual behavior of MySQL's UPDATE statement and what I ran into because of it at work.

## The problem

Our team had a table that managed the sort order of products. To handle ascending and descending sorts quickly, it used two columns.

```sql
CREATE TABLE prod (
    id BIGINT PRIMARY KEY,
    sort_no INT,           -- for ascending order
    sort_no_desc INT,      -- for descending order (sort_no * -1)
);
```

A requirement came in to increment the sort numbers of products in a given range, all at once. I implemented it quickly with TypeORM.

### First attempt: a TypeORM raw expression

```ts
  await queryRunner.manager
    .createQueryBuilder()
    .set({
      sortNo: () => `sort_no + ${value}`,
      sortNoDesc: () => `(sort_no + ${value}) * -1 `,
    })
    .where(/* conditions */)
    .execute();
```

Here's what I expected:
- Currently `sort_no = 1`, `sort_no_desc = -1`
- Increment `value = 1`
- **Expected**: `sort_no = 2`, `sort_no_desc = -2`

Here's what actually happened:
- **Actual**: `sort_no = 2`, `sort_no_desc = -3`

Why -3?

## How MySQL's UPDATE actually behaves

Looking at the generated SQL, this was the query being run:

```sql
UPDATE `prod` 
SET 
  `sort_no` = `sort_no` + 1,
  `sort_no_desc` = (`sort_no` + 1) * -1
WHERE `site_code` = ? AND `sort_no` <= ? AND `sort_no` >= ? AND `deleted` = ?
```

At first glance it looks fine. But MySQL behaves differently from other databases.

### The root cause: MySQL evaluates in order

The answer was in the [MySQL documentation](https://dev.mysql.com/doc/refman/8.0/en/update.html):

> "Single-table UPDATE assignments are generally evaluated from left to right."

MySQL evaluates the SET clause of an UPDATE **in order, from left to right**. More importantly, **later assignments see values that earlier assignments already changed**.

Let's walk through it again:
1. `sort_no = 1 + 1 = 2` (sort_no is now 2)
2. `sort_no_desc = (2 + 1) * -1 = -3` (uses the updated sort_no value, 2)

Ah, so that's where the -3 came from.

### How it differs from standard SQL

Digging further, it turns out this behavior **differs from standard SQL**.

According to the [PostgreSQL documentation](https://www.postgresql.org/docs/current/sql-update.html), databases like PostgreSQL evaluate all SET expressions as if in parallel, always against the original values. So running the same query in PostgreSQL correctly gives `sort_no_desc = -2`.

```sql
-- MySQL: both columns end up with col2's value
UPDATE test_table SET col1 = col2, col2 = col1;

-- PostgreSQL: the values are swapped as expected
UPDATE test_table SET col1 = col2, col2 = col1;
```

## The fix

### First attempt: split it into two queries
```typescript
// Step 1: update only sort_no
await queryRunner.manager
  .createQueryBuilder()
  .set({ sortNo: () => `sort_no + ${value}` })
  .where(/* conditions */)
  .execute();

// Step 2: update sort_no_desc
await queryRunner.manager
  .createQueryBuilder()
  .set({ sortNoDesc: () => `(sort_no + ${value}) * -1` })
  .where(/* conditions */)
  .execute();
```
The downside is that it runs two queries, but the result is 100% predictable. I was going to go with this at first, but while discussing the problem with my teammates we found a more fundamental fix.

### A more fundamental fix (if we'd done this from the start, there'd have been no problem...)
`sortNoDesc` is always guaranteed to be `sortNo * -1`. So writing it like this is safe even though MySQL applies multi-column SETs in order:
```ts

await queryRunner.manager
  .createQueryBuilder()
  .set({
    sortNo: () => `sort_no + ${value}`,
    sortNoDesc: () => `sort_no_desc + ${value * -1}`,
  })
  .where(/* conditions */)
  .execute();
```
In other words, the real risk wasn't multi-column updates as such. It was the indirect self-reference (using `sortNo` to compute `sortNoDesc`), as opposed to a direct self-reference (using `sortNo` to compute `sortNo`).

## Wrapping up

This experience taught me a few important lessons.

First, **every database has its own quirks**. MySQL's in-order UPDATE evaluation differs from standard SQL, and not knowing that can lead to unexpected bugs.

Second, **always check the SQL that's generated**. If you don't know what SQL your ORM produces, sooner or later it'll bite you.

Personally, falling into this trap threw me, but it gave me a deeper understanding of MySQL. From now on I'll check and test each database's quirks more carefully.

If you're running into a similar problem, I hope this post helps.
