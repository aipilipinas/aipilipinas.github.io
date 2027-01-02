# Changelog

## January 2027: visitor stats

- **Google Tag Manager** (with Google Analytics set up inside it) counts visitors on the live site. It doesn't load in local preview or on the newsletter confirm/unsubscribe pages, and the security policy only allows Google's analytics addresses.

## January 2027: Programs and the AI Agents Masterclass

- **"Projects" is now "Programs"** in the top menu, at `/programs/`. The dropdown lists the AI Agents Masterclass and the Podcast. Old `/projects/` links redirect to `/programs/`. The list lives in `_data/programs.yml` (renamed from `projects.yml`).
- **New program page: AI Agents Masterclass 2027** (`/programs/ai-agents-2027/`). It has the overview, the schedule of five Saturday sessions (January 16 to February 20) and the March 6 showcase, who it's for, what you need, the certificate rule, and Register buttons to Luma. Details follow the Luma page; the cover is the official masterclass art.
- **Every session is on the Events page** too, with a "Part of AI Agents Masterclass 2027" link. The program page builds its schedule from the same entries in `_data/events.yml` (new `program:` field), so dates are edited in one place.

## January 2027: newsletter sign-up

- **Newsletter sign-up in the footer of every page**: one simple form on the right, under the links on phones. It's the only place the form appears.
- **Simpler footer:** page links, then Facebook, our email (aipilipinas.org@gmail.com) and RSS, with the copyright along the bottom. "Contact" was dropped from the footer links since the email is right there. The Cebu page and Luma calendar are still linked on the About and Join pages. The email is also on the About page's Contact section.
- **Clear feedback when subscribing:** a spinner and "Subscribing…" while it works, then a green "Almost done! Check your inbox" panel, or a clear message if the email is invalid, sign-ups are busy or the connection fails. It asks only for an email address and includes a consent line ("We'll only use your email to send AI Pilipinas updates. Unsubscribe anytime.").
- **Free, Google-based:** sign-ups are saved to a private Google Sheet through a Google Apps Script (`tools/newsletter/Code.gs`). Subscribers confirm by email (double opt-in), every email has a one-click unsubscribe link, and volunteers send issues from a **Newsletter** menu in the Sheet (test send, send to all, resume after Google's daily limit).
- **Confirm and unsubscribe pages on our own site** (`/newsletter/confirm/`, `/newsletter/unsubscribe/`). The links in emails go there rather than to Google, because Google's own pages fail for people signed into several Google accounts.
- **Spam and data protection:** strict email check; everything saved to the Sheet as plain text (blocks spreadsheet-formula attacks); hidden bot trap and "too fast" check; limits of 40 sign-ups a day and 10 per 10 minutes; at most one confirmation email a day per address; the script can only access its own Sheet; confirm/unsubscribe pages don't leak their links to other sites.
- Setup and sending steps are in the README.
- **Copy consistency pass:** one spelling for speaker names (Joshua De Guzman), the chapter is called "Manila" everywhere ("Metro Manila" only as a place), American spelling (organize, organization), official Luma event titles used word for word, the full Cebu venue name in posts, a clearer podcast tagline, and the same newsletter promise in the footer and on the confirmation page. The 2025 welcome post no longer mentions the podcast, which launched in 2026.
- **Consistent chapter links:** the Metro Manila chapter's page is the main AI Pilipinas Facebook page. On About → Chapters, Metro Manila and Cebu sit side by side, each with a Facebook button ("AI Pilipinas page" for Manila, "Chapter page" for Cebu) and an Events button on Luma, with "Your city?" as a wide card below. Card buttons now line up along the bottom across About and Join. The Join and Contact sections say the main page covers Metro Manila. Fixed the Join page's "Volunteer with us" button, which went to the homepage instead of the Volunteer section.

## January 2027: security hardening

- **Content Security Policy** on every page: browsers refuse scripts from other sites and won't send data anywhere except this site and the newsletter script.
- **Font Awesome pinned** to version 7.3.1 with an integrity hash, so a changed or compromised CDN file is blocked.
- **`/.well-known/security.txt`** with a contact for reporting security problems.
- **GitHub:** `master` is protected against force-pushes and deletion; secret scanning and push protection are on.
- README "Security" section: account checklist (2FA, registrar lock), DMARC and CAA records, and how to update the policy and the Font Awesome pin.

## January 2027: "Projects" menu

- **The "Podcast" menu item is now "Projects".** Hovering it (or tabbing to it with the keyboard) opens a dropdown that lists our projects; for now that's the podcast. Clicking "Projects" opens the new **Projects page** (`/projects/`), which shows a card per project and invites project ideas. On phones, the ☰ menu shows Podcast indented under Projects.
- **Projects live in one file, `_data/projects.yml`.** Each entry appears in both the dropdown and the Projects page, so adding a future project is one entry (see the README).
- **New podcast description** on the podcast page, the About page and the Projects page: "Real-life lessons about AI, from the people building and using it."
- `/podcast/` keeps its address, so existing links still work.
- Technical: the theme's top menu (`_includes/masthead.html`) is overridden to support dropdowns. The theme reuses one copy of the menu on every page, so a small script marks the current section.

## December 2026: site redesign, content rewrite and 2026 update

The site keeps Jekyll, the Minimal Mistakes theme, the logo and the red, cream and gold look. This release:
- fixes layout bugs that made parts of pages overlap or sit off-centre
- removes content that couldn't be verified
- simplifies the menu from 7 items to 5
- adds a Join page, a Podcast page, and the community's real 2026 events

Screenshots are in [`docs/changes-2026-12/`](docs/changes-2026-12/). Each full-page image shows a page at **500, 768, 1024 and 1440px wide**, left to right. That folder and this file are excluded from the live site.

---

### 1. Site structure and menu

**Menu:** About · Events · Podcast · News · **Join** (was About · Programs · Events · News · Community · Contact).

| Page | What changed |
|---|---|
| **About** (`/about/`) | One page with section links: Who we are, What we do (formerly Programs), Chapters, Values, Join the community, Contact |
| **Join** (`/join/`, new) | Three ways in (follow, attend, volunteer), where to follow, four volunteer roles with a Messenger call to action, start a chapter, community guidelines |
| **Podcast** (`/podcast/`, new) | *Lessons from the Field*: featured latest episode (privacy-enhanced YouTube player), host and guests, subscribe and suggest-a-guest links |
| **Events** | Driven by `_data/events.yml`: upcoming and past lists, Luma sign-up buttons for Manila and Cebu |
| **News** | Grid of posts with dates; moved to `news/index.html` so pagination works |
| Programs, Community, Contact | Removed as separate pages. The old URLs redirect: `/programs/` → `/about/#what-we-do`, `/community/` → `/join/`, `/contact/` → `/about/#contact` |

**Join button:** always visible, even on phones where other items fold into the menu icon. It's white with red text, vertically centred with the other links. It's listed first in `_data/navigation.yml` so the theme never hides it; CSS `order` displays it last.

**Footer:**
- a row of page links, plus Contact
- Facebook, AI Pilipinas Cebu, Luma calendar, RSS
- GitHub, Twitter, LinkedIn and Discord placeholders removed

| Before: About | After: About (merged) |
|---|---|
| ![About before](docs/changes-2026-12/before-about.jpg) | ![About after](docs/changes-2026-12/after-about.jpg) |

| Before: Community | Before: Contact | Before: Programs |
|---|---|---|
| ![Community before](docs/changes-2026-12/before-community.jpg) | ![Contact before](docs/changes-2026-12/before-contact.jpg) | ![Programs before](docs/changes-2026-12/before-programs.jpg) |

| After: Join (new) | After: Podcast (new) |
|---|---|
| ![Join](docs/changes-2026-12/after-join.jpg) | ![Podcast](docs/changes-2026-12/after-podcast.jpg) |

---

### 2. Layout fixes

All changes are in `assets/css/main.scss` (sections 17, J, K, L, M) and the page templates.

#### Round 1: overlaps and spacing

| Issue | Where | Fix |
|---|---|---|
| Sign-up banner squeezed into the news row | Homepage, 768px and wider | Card grids moved from floats to flex/grid; the banner clears them |
| Content pushed off-centre | Text pages, 1024px and wider | Pages without a sidebar are centred, with a 760px reading column |
| Cramped feature cards | Homepage, 768px: uneven heights, wrapping buttons | 3 columns from 900px, horizontal cards from 600 to 900px, aligned buttons |
| Uneven spacing between sections | Homepage | One spacing scale: 4rem between sections, 2.5rem on phones |
| Invisible author avatar | Posts | Author sidebar turned off for posts |
| Clumsy event cards on phones | Events, homepage | Compact date pill, details stacked |
| Sticky header covers headings | Anchored sections | `scroll-margin-top` on headings |
| Cramped tables on phones | Community, Contact | Rebuilt as cards and lists; remaining tables scroll sideways |
| Emoji mixed with icons | Programs, Contact | Consistent Font Awesome icons |
| Footer misaligned, no page links | All pages | Aligned with content, page-link row added |
| Orphaned cards in grids | About, Community, Contact | 2 columns by default, 3 where the count suits |

| Before: banner overlap (1024px) | After |
|---|---|
| ![Overlap before](docs/changes-2026-12/before-overlap.jpg) | ![Overlap after](docs/changes-2026-12/after-overlap.jpg) |

| Before: feature cards (768px) | After |
|---|---|
| ![Cards before](docs/changes-2026-12/before-cards768.jpg) | ![Cards after](docs/changes-2026-12/after-cards768.jpg) |

#### Round 2: front end

| Issue | Fix |
|---|---|
| Small gold text (section labels, podcast kicker) at 2.6:1 contrast | New `$gold-text` (#8A5A14), 5.5:1, passes WCAG AA; bright gold kept for borders and accents |
| Half-empty card rows on the homepage and News | Cards fill rows, up to 3 per row, centred |
| News cards off-centre at 1024px and wider | Removed the theme's reserved sidebar space on the archive |
| "You may also enjoy" off-centre, oversized on phones | Follows the reading column; smaller cards |
| Post date only at the bottom ("Updated"), read time at the top | Date under the title and on every card; read time and duplicate date removed |
| Search description read "intelligence.Community" | Plain one-sentence descriptions for the homepage and site |
| Same hero photo on four pages | Podcast uses the episode thumbnail, News a community photo |
| Text pages left of centre on large screens | The theme floated the content column; it's now centred |

| Before: homepage | After: homepage |
|---|---|
| ![Home before](docs/changes-2026-12/before-home.jpg) | ![Home after](docs/changes-2026-12/after-home.jpg) |

---

### 3. Information design

| Issue | Fix |
|---|---|
| The homepage told the mission twice and showed the Cebu launch three times | Removed the duplicate "About AI Pilipinas" block |
| Labels didn't match destinations ("Meet the community" went to Join; "Our story" led to no story) | "Join us / How to join"; the hero's second button is "See events"; "Our story" removed |
| Contact was hard to find | Contact link added to the footer |
| Events overclaimed ("across the Philippines, in person and online") and had no sign-up path | Accurate intro, plus Luma buttons for Manila and Cebu |
| News promised "AI insights" that don't exist | Title "News", subtitle "Event recaps, announcements and community updates." |
| Three identical "See events" links on About | "Find a meetup", "Find a workshop", "Find a hackathon" |

---

### 4. Content

**Removed (not verifiable):**
- the "5 Filipino AI Projects" post (made-up projects) and the "Summit 2025" post
- invented events (Summit 2027, monthly meetups)
- invented courses with schedules and certificates
- "thousands of members", "one of the most active AI communities in Southeast Asia", and all member and meetup counts
- placeholder Discord, Twitter, LinkedIn and Facebook-group links, and the `hello@aipilipinas.org` email
- unverified chapters (Metro Manila was later re-added from verified events, see below)

**Rewritten:** Home, About, Events, Join, Podcast and the welcome post. Every claim can now be checked. Headings use sentence case, and emoji appear only in sign-offs.

**Added:**
- **2026 events** in `_data/events.yml`, each verified on its Luma page:
  - **Mar 28**: *Exploring Career Paths in the AI Space*, online, AI Pilipinas Cebu (the first Cebu meetup)
  - **Apr 23**: *AI Pilipinas Manila: Meetup #32*, online, with Sam Matuba
  - **Jul 18**: *AI Pilipinas Meetup #33: Claude Code Masterclass*, iACADEMY Nexus Campus, Makati, with Joshua De Guzman
  - **Sep 5**: *Use Cases of AI in Real World Businesses*, DOST 7 Cebu iHUB, with DEVCON Cebu
- **Cebu story corrected:** the June 2024 "Cebu Community Launch" was replaced by the March 28, 2026 first meetup. A new post covers it, and the old post URL redirects to it.
- **Metro Manila chapter** on the About page, alongside Cebu.
- **Posts:**
  - *Introducing Lessons from the Field, our new podcast* (Oct 2, 2026)
  - *AI Pilipinas Cebu holds its first meetup* (Mar 28, 2026)
  - *AI Pilipinas in 2026: Our Year in Review* (Dec 31, 2026)
- **Podcast:** Episode 1, *How to Stay Competitive as a Developer in the Age of AI*, with Ralph Regalado, Joshua de Guzman and Sermil Matoto, recorded at Google I/O Connect China 2026.

| Before: Events | After: Events |
|---|---|
| ![Events before](docs/changes-2026-12/before-events.jpg) | ![Events after](docs/changes-2026-12/after-events.jpg) |

| Before: News | After: News |
|---|---|
| ![News before](docs/changes-2026-12/before-news.jpg) | ![News after](docs/changes-2026-12/after-news.jpg) |

| Before: a post | After: 2026 year in review |
|---|---|
| ![Post before](docs/changes-2026-12/before-post.jpg) | ![Year in review](docs/changes-2026-12/after-review.jpg) |

---

### 5. For editors

| To change | Edit |
|---|---|
| Events (upcoming and past sort themselves by date) | `_data/events.yml`; use `draft: true` for anything unconfirmed, which shows only in local preview |
| Podcast episodes (newest at the top, featured automatically) | `_data/podcast.yml` |
| Menu and footer page links | `_data/navigation.yml` |
| Footer social links | `footer.links` in `_config.yml` |
| News | Add a file to `_posts/` named `YYYY-MM-DD-title.md` |

**Local preview:** the github-pages gem needs Ruby 3.3 (`brew install ruby@3.3`), then `bundle install` and `bundle exec jekyll serve`. See the README. Restart the server after editing `_config.yml`.

---

### 6. Still open

- **Contact email:** contact goes through Facebook Messenger until a real address is confirmed. The newly purchased `aipilipinas.org` could host one.
- **aipilipinas.org redirect:** not set up yet. It needs DNS changes at the registrar.
- **Event photos:** most images are still the original set.
- **Sept 5 Cebu speakers:** the Luma page doesn't name them.
