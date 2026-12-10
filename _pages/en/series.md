---
title: "Series"
permalink: /en/series/
layout: single
lang: en
locale: en-US
ko_url: /series/
author_profile: false
description: "Posts that continue across several parts, grouped by series."
---

Posts that continue across several parts, grouped together.

{% assign all_tags = site.en_posts | map: "tags" | join: "|" | split: "|" | uniq %}
{% for name in all_tags %}{% if name contains "[series]" %}
{% assign key = name | remove: "[series]" %}
{% assign posts = site.en_posts | where_exp: "p", "p.tags contains name" | sort: "path" %}
<h2 id="{{ key }}">{{ site.data.series.en[key] | default: key }} <small>({{ posts.size }} posts)</small></h2>
<ol>
{% for p in posts %}<li><a href="{{ p.url | relative_url }}">{{ p.title }}</a> <small>{{ p.date | date: "%Y-%m-%d" }}</small></li>
{% endfor %}</ol>
{% endif %}{% endfor %}
