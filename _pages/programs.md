---
title: "Programs"
layout: single
permalink: /programs/
classes: wide
header:
  overlay_image: /assets/images/feature-programs.jpg
  overlay_filter: "linear-gradient(135deg, rgba(139, 26, 26, 0.9), rgba(107, 18, 18, 0.75))"
excerpt: "Masterclasses, a podcast and more from AI Pilipinas."
---

Beyond our meetups, we run programs that help our community learn and build with AI.

<div class="ap-projects">
{%- for p in site.data.programs %}
  {%- assign external = false -%}{%- if p.url contains '://' -%}{%- assign external = true -%}{%- endif %}
  <article class="ap-project">
    {%- if p.image %}
    <a class="ap-project__thumb" href="{{ p.url | relative_url }}"{% if external %} target="_blank" rel="noopener"{% endif %} tabindex="-1" aria-hidden="true">
      <img src="{{ p.image | relative_url }}" alt="" loading="lazy"{% if p.image_position %} style="object-position: {{ p.image_position }}"{% endif %}>
    </a>
    {%- endif %}
    <div class="ap-project__body">
      {%- if p.label %}<span class="ap-project__label">{{ p.label }}</span>{% endif %}
      <h2 class="ap-project__title">{{ p.title }}</h2>
      <p class="ap-project__desc">{{ p.description }}</p>
      <a class="btn btn--primary btn--small" href="{{ p.url | relative_url }}"{% if external %} target="_blank" rel="noopener"{% endif %}>{{ p.cta | default: "Learn more" }}</a>
    </div>
  </article>
{%- endfor %}
</div>

<div class="ap-cta">
  <h2>Have a program idea?</h2>
  <p>We'd love to build it with the community. Tell us what you have in mind, or join us and help with the programs we already run.</p>
  <a class="btn" href="/about/#contact">Share your idea</a>
  <a class="btn btn--ghost" href="/join/">Join the community</a>
</div>
