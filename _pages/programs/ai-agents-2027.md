---
title: "AI Agents Masterclass 2027"
layout: single
permalink: /programs/ai-agents-2027/
classes: wide
header:
  overlay_image: /assets/images/feature-programs.jpg
  overlay_filter: "linear-gradient(135deg, rgba(139, 26, 26, 0.9), rgba(107, 18, 18, 0.75))"
  og_image: /assets/images/programs/ai-agents-2027.jpg
excerpt: "Go from using AI to building with it. Five free online sessions, January 16 to February 20, 2027, plus a community showcase."
luma: "https://luma.com/0wwed9n2"
---
{%- comment -%}
  Dates, titles and times come from _data/events.yml (entries with
  program: /programs/ai-agents-2027/), so update them there, not here.
  Details below follow the Luma page: https://luma.com/0wwed9n2
{%- endcomment -%}
{%- assign sessions = site.data.events | where: "program", page.permalink | sort: "date" -%}
{%- assign now = site.time | date: "%s" | plus: 0 -%}

<div class="ap-program-intro">
<div class="ap-program-intro__text" markdown="1">

A free online masterclass by AI Pilipinas. Across five live sessions, you'll go from the basics to building your own AI agents step by step, using **Python** and Google's open-source **Agent Development Kit (ADK)**. Ask questions as you go, or just watch: building along is optional.

- **When:** Saturdays, 9:00 AM PHT, January 16 to February 20, 2027 (no session on February 6). Each session runs 2 to 3 hours.
- **Where:** Online, on Google Meet. You'll get the links after you register.
- **Cost:** Free and open to everyone. Registration is required.

<a class="btn btn--primary btn--large" href="{{ page.luma }}" target="_blank" rel="noopener"><i class="far fa-calendar-check"></i> Register on Luma</a>

</div>
  <img class="ap-program-intro__img" src="{{ '/assets/images/programs/ai-agents-2027.jpg' | relative_url }}" alt="Build AI Agents: free online masterclass by AI Pilipinas, starting Saturday, January 16, 9am, live on Google Meet, for beginners. Jan 16 AI agent basics, Jan 23 your first agent, Jan 30 multi-agent teams, Feb 13 memory, Feb 20 test and deploy, Mar 6 showcase." width="1200" height="1200">
</div>

## Schedule

<ol class="ap-schedule">
{%- for e in sessions %}
  {%- assign t = e.date | date: "%s" | plus: 0 -%}
  {%- assign short = e.title | split: " · " | last %}
  <li class="ap-schedule__item{% if t < now %} ap-schedule__item--done{% endif %}{% if short == 'Showcase' %} ap-schedule__item--showcase{% endif %}">
    <span class="ap-schedule__date">{{ e.date | date: "%a, %b %-d" }}</span>
    <span class="ap-schedule__body">
      <strong>{{ short }}</strong>
      <span class="ap-schedule__desc">{{ e.description }}</span>
    </span>
    <span class="ap-schedule__time">{% if t < now %}Done{% else %}{{ e.time | default: "Time to be announced" }}{% endif %}</span>
  </li>
{%- endfor %}
</ol>

Every session is also on our [Events page](/events/).

## Showcase

On **March 6**, participants demo what they built during the masterclass. If you've made something of your own, submit it for a chance to present. Joining the showcase is optional, and everyone is welcome to watch.

<div class="ap-program-grid">
<div class="ap-program-card" markdown="1">

### Who it's for

Anyone can join. It's made for Filipino students, developers, researchers and professionals who are new to AI agents. Basic Python helps if you want to build along, but you don't need any experience building agents.

</div>
<div class="ap-program-card" markdown="1">

### What you need

- **January 16:** nothing to install. Any device works.
- **From January 23,** to build along: a laptop where you can install software, a stable internet connection and a personal Google account. We'll email setup steps before January 23.
- Just watching? Any device works.

</div>
<div class="ap-program-card" markdown="1">

### Certificate

Fill in the check-in form at **four or more of the five sessions** to get a certificate. The showcase isn't required.

</div>
</div>

<div class="ap-cta">
  <h2>Save your seat</h2>
  <p>One registration covers all five sessions and the showcase. You'll get the setup guide, Google Meet links and reminders by email.</p>
  <a class="btn" href="{{ page.luma }}" target="_blank" rel="noopener">Register on Luma</a>
  <a class="btn btn--ghost" href="/programs/">See all programs</a>
</div>
