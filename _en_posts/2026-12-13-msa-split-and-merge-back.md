---
title: "Why We Decided to Merge Our Delivery Microservice Back In"
description: "After splitting a commerce product domain into microservices, we decided to fold the delivery app I helped split out back into the product app as a module. Here's how my criteria for splitting apps changed."
categories: "architecture"
tag: ["msa", "architecture", "modular-monolith", "domain", "retrospective", "backend"]
ko_url: /architecture/msa-split-and-merge-back/
permalink: /en/architecture/msa-split-and-merge-back/
---

I work on the product-domain backend at a commerce platform.
First, we pulled products out of our PHP monolith into a separate app. A few months later, we split out delivery as well.
Then recently, **we decided to fold that delivery app back into the product app as a module.**

I was there both when we split it and when we decided to merge it back.
This is a look at why we split, why we merged, and how my criteria for splitting apps changed in between.

![From a monolith, to separate product and delivery apps, to delivery as a module inside the product app. The database stays shared throughout](/images/2026-12-13-msa-split-and-merge-back/msa-split-merge-en.svg)

## 1. Why we pulled products out of the monolith

We started with a single PHP monolith, and it had plenty of problems.

- The code had no consistent patterns, and the patterns that did exist weren't followed.
- It was raw PHP with no framework, so we got no help from the system itself. The PHP version was old, too.
- Everything ran as one, so it was a **single point of failure**. Work in one domain could become the cause of an outage in another.
- Each domain had its own traffic profile, yet they all shared the same code. So **a small feature used only by our internal developers could end up affecting the production product.**

Products in particular needed careful traffic management and isolation, and they mattered a lot to the business.
So I felt we needed more than code-level isolation: **we needed to split it into its own app.** I took part in that decision and helped build it.

## 2. We split out delivery, too

Around then, the microservices paradigm was sweeping through the company.
The rule of thumb I had learned went roughly like this:

> If a domain can exist on its own without depending on other domains, and its business process is independent too, split it out.

I thought delivery met that bar, so we built a separate delivery app.

To be honest, something bothered me even then. The product app already had a lot of delivery-related logic.
Part of me wondered, "Couldn't we just keep using it in the product app?"

But at the time, **"we'll change it later if we need to" was practically understood as "we're never going to do it."**
So I thought that if we had the will, we should go ahead now.

I still hold that mindset. But looking back, it was a case of **acting quickly on will alone, with little experience and judgment**, since none of us had run microservices before.

Looking at it now, delivery didn't actually meet that bar. Whenever we changed delivery, we almost always had to change products too. **Things that change together should have stayed together.**

## 3. The product app used delivery logic more than the delivery app did

Once it was running, it turned out that apart from very simple CRUD, **almost everything about delivery was tied to products.**
And I really do mean almost everything.

We rarely needed delivery information on its own. It was almost always **"the delivery information for this product."**
So the product app kept having to call the delivery app over internal APIs.

Service-to-service calls are a given in a microservices setup. But this felt wrong.
**The product app was calling the delivery app to use its logic more than the delivery app itself was.**

## 4. The costs along the way

Apart from delivery, splitting out the product app came with its own costs.

The biggest was that **we haven't split the database yet**. The apps were separate, but the product app, the delivery app, and the old PHP code all pointed at the same MySQL.
So a problem in the database could spread right across app boundaries.

- When orders piled up on a single product, lock contention on that product's stock row spread into an outage on the order side, which was a different app. Afterward, we stopped waiting so long on locks and redesigned how stock is handled.
- During a DB failover, the PHP code was fine because it opens a new connection per request. But the Node app held a connection pool and kept using dead connections, so some product features stayed down until we redeployed. Afterward, we added connection reconnection settings.

Both are resolved now, but I'm keeping them here because they show what's easy to miss when you split into apps.
The second one in particular is something we should have caught up front. The moment you split into apps, you need **basic defenses against connection failures** (reconnection, timeouts, and so on), things you never had to think about in the monolith.

## 5. Deciding to merge it back

Not long ago, a teammate who needed to work on the delivery app came to me with a question.
My first thought was, "There's a delivery app, so why not just do it there?"

Thinking it through, that was **half right and half wrong**.

- If the delivery app had existed from the start and handled everything about delivery, sure.
- But with so much delivery logic already living in the product app, keeping a separate app without moving all of it over **actually increased maintenance cost**.
- Delivery was **so dependent on products that it practically belonged to the product domain.** It was less an independent domain and more an area inside the product context.
- It **didn't have the traffic** to justify a separate app, either. Splitting a domain doesn't mean you have to split the deployment unit too.

So I proposed this:

> Keep delivery inside the product app it depends on, and **isolate the delivery code as a module**.
> If delivery later gets its own independent lifecycle, or its traffic grows a lot, we can split it into an app then.

I shared this with the team, and we agreed on it.
Conveniently, the product app was already settling into a module structure that separates code by domain, so "isolate it as a module" was a concrete option rather than a vague idea.

## 6. Splitting out products was still necessary

Merging delivery back doesn't mean I think microservices were a mistake.

I agree that it isn't a real split until the database is split too. Splitting the database is still the next step ahead of us, so database problems could still take things down together. I admit that.

But **outages caused by another domain's logic became much rarer, and we could develop and deploy our code independently.** That alone was a big productivity gain.
It's also groundwork for splitting the database someday. So I believe splitting out the product app was something we had to do.

There's a condition, though. As long as PHP or other services write directly to the product tables, you can't move the database out. The moment you do, they break.
It only becomes real groundwork for a database split **once the product app is the only thing writing product data.**

## 7. If I did it again

**If things change together and depend heavily on each other, start with a module, not an app.**
Delivery was exactly that case. It's not too late to split out an app once you have a reason, like an independent flow or real traffic.
Looking back, this was also the answer to the worry that "later means never." If you draw the boundary as a module first instead of going all the way to an app, there's little left to do when you eventually pull it out into its own app. The will should have gone into **splitting the module first**, not the app.

**Make all callers look at the same place.**
When several places each write the same data, consistency breaks easily. If you build a feature in a new app, the callers need to be moved over to call that app. That's also the precondition for the database split I mentioned above.

**Put basic defenses against connection failures in from day one.**
Once you split into apps, network and database connections become things that can drop at any moment. Reconnection, timeouts, and stopping failures from spreading belong at the start, not later.

On the other hand, **I don't think you need to get the structure perfect from the start.**
Speed of execution and productivity matter too. It's fine to start simple. As more domains start using products, and areas like delivery and inventory grow underneath products, you change the structure to fit each stage.
There's no silver bullet. Even if you think you built it perfectly from the start, over time you end up adjusting it bit by bit to fit the moment.

## Closing

When I suggested merging it back, honestly, I felt proud.

Back when we split out delivery, I thought splitting was the best option, and I believed that at the time.
Today I know **the reasons not to**, and can put them into words.
That difference felt like a measure of how much I'd grown.

The decision to split and the decision to merge back both come from the same question: **"Does this really need to live on its own?"**
Once you've built up the reasons to answer that, you can always make the decision again.

---

The structure inside the product app also changed a few times along the way. I'll cover that in a separate post.
