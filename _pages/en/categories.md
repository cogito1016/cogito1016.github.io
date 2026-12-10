---
title: "Categories"
permalink: /en/categories/
layout: single
lang: en
locale: en-US
ko_url: /categories/
author_profile: false
description: "All English posts, grouped by category."
---

{% assign en_sorted = site.en_posts | sort: "date" | reverse %}
{% assign cats = site.en_posts | map: "categories" | join: "|" | split: "|" | uniq | sort %}
<p class="taxo-index">{% for c in cats %}<a href="#{{ c | slugify }}">{{ c }}</a>{% endfor %}</p>
{% for c in cats %}
{% assign posts = en_sorted | where_exp: "p", "p.categories contains c" %}
<h2 id="{{ c | slugify }}">{{ c }} <small>({{ posts.size }})</small></h2>
<ul>
{% for p in posts %}<li><a href="{{ p.url | relative_url }}">{{ p.title }}</a> <small>{{ p.date | date: "%Y-%m-%d" }}</small></li>
{% endfor %}</ul>
{% endfor %}
