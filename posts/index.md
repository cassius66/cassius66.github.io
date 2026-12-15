---
layout: default
title: Posts
---

# Posts

{% assign list = site.pages | where_exp: "p", "p.path contains 'posts/'" | where_exp: "p", "p.date" | sort: "date" | reverse -%}
{% for post in list -%}
- **{{ post.date | date: "%Y-%m-%d" }}**: [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
