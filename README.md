# AI Pilipinas Website

The official website of AI Pilipinas: **https://aipilipinas.ph**

Built with [Jekyll](https://jekyllrb.com) and the [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/) theme, hosted on GitHub Pages. For what changed in the December 2026 redesign, with screenshots, see [CHANGELOG.md](CHANGELOG.md).

---

## Quick start for editors

**Every change goes live about 1 to 3 minutes after it is committed to the `master` branch.** You don't need to install anything; you can edit everything in your browser on GitHub.

| To… | Do this |
|---|---|
| Edit a file | Open it on github.com → click the **pencil icon** (Edit) → make your change → **Commit changes…** → keep "Commit directly to the `master` branch" → **Commit changes** |
| Add a new file | In the folder on github.com → **Add file → Create new file** → type the file name → write → **Commit changes** |
| Upload an image | In the folder on github.com → **Add file → Upload files** → drag the image in → **Commit changes** |

Prefer to preview before going live? See [Local development](#local-development).

> **Tip:** write a short, clear commit message, for example "Add February Cebu meetup", so others can see what changed.

---

## Add an event

Events live in one file: **[`_data/events.yml`](_data/events.yml)**. The homepage and the [Events page](https://aipilipinas.ph/events/) update from it automatically.

### Step by step

1. On GitHub, open `_data/events.yml` and click the **pencil icon**.
2. Scroll past the comment block at the top (the lines starting with `#`).
3. Paste the template below, then fill it in. **The order of events in the file doesn't matter**: the site sorts them by date.
4. Click **Commit changes…**, write a message such as "Add Feb 20 Manila meetup", and commit to `master`.
5. After 1 to 3 minutes, check https://aipilipinas.ph/events/.

### Template (copy and paste)

```yaml
# Source: https://luma.com/abc123
- title: "AI Pilipinas Manila: Meetup #34"
  date: 2027-02-20
  time: "7:00 PM – 9:00 PM PHT"
  venue: "Online (Google Meet)"
  chapter: "Manila"
  description: >-
    One or two sentences on what the event covers and who it's for.
  url: "https://luma.com/abc123"
  cta: "Register"
```

### Fields

| Field | Required? | What to put | Example |
|---|---|---|---|
| `title` | **Yes** | The event name, in quotes | `"Claude Code Masterclass"` |
| `date` | **Yes** | The date as `YYYY-MM-DD`, without quotes | `2027-02-20` |
| `time` | Recommended | Start–end time with `PHT` | `"1:30 PM – 4:30 PM PHT"` |
| `venue` | Recommended | Place and city, or `"Online (Google Meet)"` | `"iACADEMY Nexus Campus, Makati City"` |
| `chapter` | Recommended | Shown as a tag: `"Manila"`, `"Cebu"`, or `"Online"` | `"Cebu"` |
| `description` | Recommended | One or two sentences, written after `>-` on the next line, indented | see the template |
| `url` | Recommended | The registration or event page (usually Luma) | `"https://luma.com/abc123"` |
| `cta` | Optional | Button label; defaults to "Details" | `"Register"` |
| `draft` | Optional | `true` hides the event on the live site (see below) | `draft: true` |

### What happens automatically

- **Upcoming or past:** events with a date after the site was last built appear under **Upcoming events**; earlier ones move to **Past events**.
- **Homepage:** shows the next 3 upcoming events. If there are none, it shows the 3 most recent past events.
- **Events page:** shows all upcoming and past events.

> **Note:** the site only rebuilds when someone commits a change. An event moves from "Upcoming" to "Past" at the **next commit after its date**. If an event stays under "Upcoming" after it's over, any small commit refreshes it.

### Not confirmed yet? Use `draft: true`

Add `draft: true` to an event to keep it **off the live site**. It still shows in local preview, with a "Draft · not live" badge. Remove the line when the details are confirmed.

### Common mistakes (YAML)

The file uses YAML, which is strict about spacing:

- **Indent with 2 spaces**, never tabs. Every event starts with `- title:`; the other fields line up under `title`.
- **Put quotes around text** that contains a colon `:` or a `#`, for example `title: "Meetup #34: Agents"`. When in doubt, use quotes.
- **Write dates as `YYYY-MM-DD`** with no quotes: `2027-02-20`, not `Feb 20, 2027`.
- **Multi-line descriptions** go after `>-`, on the next lines, indented 4 spaces.

If the site doesn't update after 5 minutes, a YAML mistake is the usual cause. The previous version stays live; fix the file and commit again.

---

## Add a news post

News posts are files in the **[`_posts/`](_posts/)** folder. They appear on the [News page](https://aipilipinas.ph/news/) (6 per page) and the newest 3 appear on the homepage.

### Step by step

1. On GitHub, open the `_posts` folder → **Add file → Create new file**.
2. Name the file **`YYYY-MM-DD-short-title.md`**, for example `2027-01-15-cebu-meetup-recap.md`.
   - The date in the name is the post's publish date.
   - The rest of the name becomes the web address: `https://aipilipinas.ph/news/2027/01/cebu-meetup-recap/`.
   - Use lowercase letters, numbers and hyphens only; no spaces.
3. Paste the template below, fill it in, and write your post under the second `---`.
4. **Commit changes…** to `master`. The post is live in 1 to 3 minutes.

### Template (copy and paste)

```markdown
---
title: "Cebu meetup recap: AI in real businesses"
excerpt: "One sentence shown on the News page and in search results."
header:
  teaser: /assets/images/news/2027-01-cebu-meetup.jpg
tags:
  - cebu
  - meetup
---

Start with what happened, when and where, in one or two sentences.

## What we covered

- First point
- Second point

Thank you to everyone who joined us. See the [event page](https://luma.com/abc123).
```

| Field | Required? | Notes |
|---|---|---|
| `title` | **Yes** | In quotes. Use sentence case: capitalise only the first word and names. |
| `excerpt` | Recommended | One sentence. Shown on the News cards and in Google results. |
| `header.teaser` | Optional | The card image. If left out, the card shows no image. |
| `tags` | Optional | Lowercase words such as `cebu`, `manila`, `podcast`, `meetup`. |

### Writing basics (Markdown)

| You type | You get |
|---|---|
| `## Heading` | A section heading. Start at `##`, because the title is already the top heading. |
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `[link text](https://example.com)` | a link |
| `- item` | a bullet list |
| `1. item` | a numbered list |
| `![Description of the photo](/assets/images/news/photo.jpg)` | an image, with a description for screen readers |

### Adding photos

1. Go to `assets/images/news/` on GitHub.
2. **Add file → Upload files**, drag in your photo, and commit.
3. Use it in the post as `![Attendees at the Cebu iHUB meetup](/assets/images/news/your-photo.jpg)`. Always describe the photo in the brackets.

Keep photos under about 500 KB. Resize large phone photos to about 1600px wide first. Only use photos you have permission to share.

### Embedding a YouTube video

Use the video ID, the part after `v=` in the YouTube link:

```liquid
{% include video id="j0wUFJtX6ek" provider="youtube" %}
```

### Good to know

- **Future dates:** a post dated in the future doesn't appear until the site rebuilds on or after that date, which happens at the next commit.
- **Renaming a published post** changes its web address. Add the old address so existing links keep working:
  ```yaml
  redirect_from:
    - /news/2027/01/old-title/
  ```
- **Not ready to publish?** Save it in the `_drafts/` folder, with no date in the file name. Move it to `_posts/` with a dated name when it's ready.
- **Linking to an event** in the events list: link its Luma page. To link the Events page, use `[Events page](/events/)`.

---

## Other quick edits

| To change | Edit |
|---|---|
| Add a project (appears in the **Projects** menu dropdown and on `/projects/`) | [`_data/projects.yml`](_data/projects.yml): add one entry with `title`, `label` (short menu name), `url`, `description`, `image` |
| Add a podcast episode (newest first; the newest is featured on `/podcast/`) | [`_data/podcast.yml`](_data/podcast.yml) |
| Top menu and footer page links (a `submenu:` line turns an item into a dropdown) | [`_data/navigation.yml`](_data/navigation.yml) |
| Footer social links (Facebook, Luma, RSS) | `footer.links` in [`_config.yml`](_config.yml) |
| About, Events, Join, Projects, Podcast pages | [`_pages/`](_pages/) |
| Homepage | [`index.html`](index.html) |
| Colours and layout | [`assets/css/main.scss`](assets/css/main.scss); brand colours are at the top |

---

## Content guidelines

- **Only publish what can be verified.** Link the source, such as the Luma page or a Facebook post. Don't guess dates, venues or speaker names.
- **No member or meetup counts** ("thousands of members", "30+ meetups"). Official event titles such as "Meetup #34" are fine.
- **Sentence-case headings:** "What we covered", not "What We Covered".
- **Keep it friendly and plain.** A little Filipino is welcome, for example in sign-offs ("Salamat, Cebu!").

---

## Local development

For previewing changes on your own computer before they go live.

### Prerequisites
- Ruby 3.3. Ruby 4.x is too new for the `github-pages` gem. Install it with `brew install ruby@3.3`.
- Bundler, which ships with Ruby.

### Setup

```bash
export PATH=/opt/homebrew/opt/ruby@3.3/bin:$PATH
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve            # add --drafts to include _drafts/
```

Then open [http://localhost:4000](http://localhost:4000).

- Pages and posts reload automatically. **Changes to `_config.yml` need a restart**: stop the server with Ctrl+C and run it again.
- `draft: true` events show locally with a "Draft" badge. To preview exactly what the live site will show, run `JEKYLL_ENV=production bundle exec jekyll serve`.

---

## Project structure

```
aipilipinas/
├── _config.yml            # Site settings, footer links, plugins
├── _data/
│   ├── events.yml         # Events (homepage + Events page)
│   ├── podcast.yml        # Podcast episodes
│   ├── projects.yml       # Projects (menu dropdown + Projects page)
│   └── navigation.yml     # Top menu and footer page links
├── _includes/             # Event cards, episode cards, footer, masthead (top menu with dropdown)
├── _pages/
│   ├── about.md           # About (what we do, chapters, values, contact)
│   ├── events.md
│   ├── join.md
│   ├── podcast.md
│   ├── projects.md
│   └── redirects/         # Old addresses (/programs/, /community/, /contact/)
├── _posts/                # News posts: YYYY-MM-DD-title.md
├── _drafts/               # Unpublished posts
├── news/index.html        # News page (paginated)
├── assets/
│   ├── css/main.scss      # Brand colours and layout
│   └── images/            # Site images (news photos in images/news/)
├── docs/                  # Change screenshots (not published on the site)
├── index.html             # Homepage
├── CNAME                  # Custom domain: aipilipinas.ph
└── CHANGELOG.md           # History of changes (not published on the site)
```

---

## Deployment

The site is deployed by **GitHub Pages** directly from the **`master`** branch. There is no separate build step to run.

1. A commit lands on `master`, from the browser or with `git push`.
2. GitHub Pages builds the site, which takes about 1 to 3 minutes, and publishes it at https://aipilipinas.ph (the domain comes from the `CNAME` file).
3. To check a build, look at the status icon next to the latest commit on the repo's main page, or go to **Settings → Pages**.

If a build fails, for example because of a YAML mistake, **the previous version stays live**. Fix the file and commit again.

---

## License

Content © AI Pilipinas. Theme: [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) (MIT License).
