---
title: "시리즈"
permalink: /series/
layout: single
author_profile: false
---

여러 편으로 이어지는 글을 묶어 두었습니다.

{% assign series_tags = "" | split: "" %}
{% for tag in site.tags %}{% assign name = tag[0] | append: "" %}{% if name contains "[series]" %}{% assign series_tags = series_tags | push: name %}{% endif %}{% endfor %}
{% for name in series_tags %}
{% assign key = name | remove: "[series]" %}
{% assign posts = site.tags[name] | sort: "path" %}
<h2 id="{{ key }}">{{ site.data.series[key] | default: key }} <small>({{ posts.size }}편)</small></h2>
<ol>
{% for p in posts %}<li><a href="{{ p.url | relative_url }}">{{ p.title }}</a> <small>{{ p.date | date: "%Y-%m-%d" }}</small></li>
{% endfor %}</ol>
{% endfor %}
