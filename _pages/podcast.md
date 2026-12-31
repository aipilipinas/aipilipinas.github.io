---
title: "Lessons from the Field"
layout: single
permalink: /podcast/
classes: wide
header:
  overlay_image: https://img.youtube.com/vi/j0wUFJtX6ek/maxresdefault.jpg
  overlay_filter: "linear-gradient(135deg, rgba(139, 26, 26, 0.9), rgba(107, 18, 18, 0.75))"
excerpt: "AI Pilipinas presents a podcast about building a career and shipping products in the age of AI."
---

{%- assign show = site.data.podcast -%}
{%- assign latest = show.episodes | first -%}

{{ show.tagline }}

<section class="ap-episode-feature">
  {% include video id=latest.youtube_id provider="youtube" %}
  <div class="ap-episode-feature__body">
    <span class="ap-episode-feature__kicker">Latest · Episode {{ latest.number }}</span>
    <h2 class="ap-episode-feature__title">{{ latest.title }}</h2>
    <p class="ap-episode__meta">
      <i class="far fa-calendar" aria-hidden="true"></i> {{ latest.date | date: "%B %-d, %Y" }}
      · <i class="far fa-clock" aria-hidden="true"></i> {{ latest.duration }}
      {%- if latest.recorded_at %} · <i class="fas fa-map-marker-alt" aria-hidden="true"></i> Recorded at {{ latest.recorded_at }}{% endif %}
    </p>
    <p>{{ latest.summary }}</p>
    <ul class="ap-icon-list">
      <li><i class="fas fa-microphone" aria-hidden="true"></i><span><strong>Host:</strong> {{ latest.host }}</span></li>
      <li><i class="fas fa-users" aria-hidden="true"></i><span><strong>Guests:</strong> {{ latest.guests | array_to_sentence_string }}</span></li>
    </ul>
  </div>
</section>

{%- if show.episodes.size > 1 %}
## Previous episodes

<div class="ap-episodes">
{%- for ep in show.episodes offset:1 %}
  {% include episode-card.html ep=ep %}
{%- endfor %}
</div>
{%- endif %}

<div class="ap-cta">
  <h2>Never miss an episode</h2>
  <p>New conversations are released on YouTube. Have a story from the field, or know someone we should talk to? Send us a message.</p>
  <a class="btn" href="{{ show.channel_url }}" target="_blank" rel="noopener"><i class="fab fa-youtube"></i> Subscribe on YouTube</a>
  <a class="btn btn--ghost" href="/about/#contact">Suggest a guest</a>
</div>
