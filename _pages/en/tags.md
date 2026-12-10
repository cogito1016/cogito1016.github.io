---
title: "Tags"
permalink: /en/tags/
layout: single
lang: en
locale: en-US
ko_url: /tags/
author_profile: false
description: "All English posts, grouped by tag."
---

{% assign en_sorted = site.en_posts | sort: "date" | reverse %}
{% assign tags = site.en_posts | map: "tags" | join: "|" | split: "|" | uniq | sort %}
<p class="taxo-index">{% for t in tags %}{% unless t contains "[series]" %}<a href="#{{ t | slugify }}">{{ t }}</a>{% endunless %}{% endfor %}</p>
{% for t in tags %}{% unless t contains "[series]" %}
{% assign posts = en_sorted | where_exp: "p", "p.tags contains t" %}
<h2 id="{{ t | slugify }}">{{ t }} <small>({{ posts.size }})</small></h2>
<ul>
{% for p in posts %}<li><a href="{{ p.url | relative_url }}">{{ p.title }}</a> <small>{{ p.date | date: "%Y-%m-%d" }}</small></li>
{% endfor %}</ul>
{% endunless %}{% endfor %}
