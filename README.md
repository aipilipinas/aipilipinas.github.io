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
| Add a program (appears in the **Programs** menu dropdown and on `/programs/`) | [`_data/programs.yml`](_data/programs.yml): add one entry with `title`, `label` (short menu name), `url`, `description`, `image`. Give it a page in [`_pages/programs/`](_pages/programs/) (copy `ai-agents-2027.md`) |
| Sessions of a program (e.g. masterclass dates) | Add each one to [`_data/events.yml`](_data/events.yml) with `program:` set to the program's `url`. They show on the Events page with a "Part of…" link, and in the program page's schedule |
| Add a podcast episode (newest first; the newest is featured on `/podcast/`) | [`_data/podcast.yml`](_data/podcast.yml) |
| Top menu and footer page links (a `submenu:` line turns an item into a dropdown) | [`_data/navigation.yml`](_data/navigation.yml) |
| Footer social links (Facebook, Luma, RSS) | `footer.links` in [`_config.yml`](_config.yml) |
| About, Events, Join, Programs, Podcast pages | [`_pages/`](_pages/) |
| Homepage | [`index.html`](index.html) |
| Visitor stats (Google Tag Manager container ID) | `analytics.gtm_id` in [`_config.yml`](_config.yml). The GA4 tag itself is set up in Tag Manager |
| Colours and layout | [`assets/css/main.scss`](assets/css/main.scss); brand colours are at the top |

---

## Newsletter

People subscribe with the form in the **footer of every page** (right side; under the links on phones). It lives in `_includes/footer.html`. Sign-ups go to a **private Google Sheet**, and volunteers send each issue from that Sheet with a mail-merge script. Each subscriber gets their own copy with a personal unsubscribe link, so nobody has to use BCC.

- **The subscriber list** is the Google Sheet owned by the AI Pilipinas Google account. Share it only with organisers who send the newsletter. It holds personal data (email addresses), so don't download or forward it.
- **The script** is [`tools/newsletter/Code.gs`](tools/newsletter/Code.gs). It lives in the Sheet's Apps Script editor; the copy here is for safekeeping and isn't part of the website.
- **Sign-up flow:** the visitor enters their email → gets a "Please confirm" email → clicks the link → their row in the Sheet changes from `pending` to `confirmed`. Only confirmed subscribers receive issues.
- **Confirm and unsubscribe links** in emails open pages on our website (`/newsletter/confirm/` and `/newsletter/unsubscribe/`), which talk to the Google script in the background. Links straight to script.google.com break for people signed into more than one Google account, so don't change the links to point there.

### One-time setup

1. Sign in to the **AI Pilipinas Google account** (the newsletter is sent from this account's Gmail).
2. Create a new Google Sheet, for example "AI Pilipinas newsletter".
3. Open **Extensions → Apps Script**, delete the sample code, paste all of `tools/newsletter/Code.gs`, and click **Save**.
4. Back in the Sheet, reload the page. A **Newsletter** menu appears. Choose **Newsletter → Set up sheets (first time only)** and approve Google's permission prompt. This creates the `Subscribers`, `Issue` and `Log` tabs.
5. In the Apps Script editor: **Deploy → New deployment → Select type: Web app**.
   - Execute as: **Me** (the AI Pilipinas account)
   - Who has access: **Anyone**
   - Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
6. Put that URL in [`_config.yml`](_config.yml) under `newsletter: endpoint:` and commit. The forms appear on the live site after the rebuild.
7. Test it: subscribe with your own email, confirm, and check your row says `confirmed`.

> **Changing the script later:** paste the new code, Save, then **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. Don't create a *new deployment*: that gives a different URL and the website forms would stop working until `_config.yml` is updated.

### Sending an issue

1. Open the **Issue** tab and fill in:
   - **Issue ID**: a new value for every issue, for example `2027-02`. The script uses it to make sure nobody gets the same issue twice.
   - **Subject**
   - **Body**: plain text is fine; a blank line starts a new paragraph and links become clickable. You can also paste simple HTML.
   - **Test recipient**: your own email.
2. **Newsletter → Send test** and check the email on your phone and computer.
3. **Newsletter → Send issue to subscribers** and confirm. The script emails each confirmed subscriber and adds an unsubscribe link automatically.
4. To share a new News post, put its title, one or two sentences and the link in the body. For a roundup, list upcoming events (from the [Events page](https://aipilipinas.ph/events/)), new posts and new podcast episodes.

**Daily limit:** Google lets a free Gmail account send about **100 emails a day** (about 1,500 with Google Workspace), and confirmation emails count toward it. If the limit is reached, sending stops safely and the `Log` tab shows how many are left. The next day, choose **Newsletter → Send remaining**. **Newsletter → Show emails left today** shows the current allowance.

### Security checklist

The script already blocks the common attacks: strict email check, values saved as plain text so nothing typed into the form can run as a spreadsheet formula, a hidden bot trap, a "too fast" check, and limits on sign-ups. Organisers still need to:

- **Turn on 2-Step Verification** on the AI Pilipinas Google account.
- **Share the Sheet only with named organisers.** Never use "Anyone with the link".
- **Don't download** the list to personal devices or paste it into other tools.
- **After updating the script**, redeploy (Deploy → Manage deployments → Edit → Version: New version → Deploy). If Google asks for permission again, approve it: the script only asks for access to this one Sheet (`@OnlyCurrentDoc`).

**Sign-up limits:** at most **40 sign-ups a day** and **10 per 10 minutes** (they send confirmation emails, which count toward Gmail's daily limit). Beyond that, the form asks people to try again later and nothing is saved. Change `maxSignupsPerDay` and `maxSignupsPer10Min` in `SETTINGS` at the top of the script; keep the daily number well under 100 so there's room to send the newsletter.

### Requests and privacy

- **Someone asks to unsubscribe or be deleted:** set their Status to `unsubscribed`, or delete their row. Do it promptly; it's required under the Data Privacy Act.
- **Never** copy subscriber emails into the To or CC field of a normal email.
- **Turn the forms off:** set `newsletter: enabled: false` in `_config.yml`.
- **If the list grows past a few hundred:** export the Sheet (File → Download → CSV) and import confirmed subscribers into a newsletter service such as Kit. Only the form's `endpoint` changes.

## Security

The site is static (no logins, no database), so the main risks are someone taking over an account that can change it, code loaded from other servers, and abuse of the newsletter form. AI tools make phishing and automated attacks cheaper, so keep these in place.

### Accounts (do these once, and check every few months)

- **GitHub:** every org member uses 2FA or a passkey, and the org setting **Require two-factor authentication** is on. `master` is protected against force-pushes and deletion; secret scanning and push protection are on.
- **Google account** that owns the newsletter Sheet and sends the emails: passkey or 2-Step Verification, recovery codes stored offline.
- **Domain registrar** (both domains): 2FA, **registrar lock** and auto-renew on.
- **Facebook pages:** 2FA for every admin.
- **Google Tag Manager / Google Analytics:** give access only to organizers with 2FA. Anyone who can publish in Tag Manager can run scripts on the site.
- Treat any "urgent" message about these accounts (password reset, page violation, domain expiry) as phishing until you've checked it by signing in directly.

### Domain email protection

Our domains only forward email; they never send any. These DNS records, on both domains, stop others from sending email that pretends to come from our addresses, and limit who can issue certificates:

| Type | Host | Value |
|---|---|---|
| TXT | `_dmarc` | `v=DMARC1; p=reject; adkim=s; aspf=s` |
| CAA | `@` | `0 issue "letsencrypt.org"` |

### Domains

- **aipilipinas.ph** is the website. **aipilipinas.org** only redirects to it, from a small separate repo in this organization.
- Both domains are verified in the organization's GitHub Pages settings. **Don't delete DNS records you don't recognize**, especially TXT records: some prove we own the domains or protect our email. Ask an organizer first.

### What the site does

- **Content Security Policy** (`_includes/head/custom.html`): the browser only loads scripts from this site, styles and fonts from this site or jsDelivr, videos from youtube-nocookie.com, and only sends data to this site or the newsletter script (script.google.com). **Before embedding anything new** (a map, a form, another video site), add its address to the policy, or the browser will block it.
- **Font Awesome is pinned** to an exact version with an integrity hash (`_includes/head.html`). To upgrade, change the version in both links and replace the hash with `sha384-` followed by the output of
  `curl -s https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@VERSION/css/all.min.css | openssl dgst -sha384 -binary | openssl base64 -A`.
- **Visitor stats:** Google Tag Manager (container ID in `_config.yml` under `analytics`) loads only on the live site, never in local preview, and is turned off on the newsletter confirm/unsubscribe pages. Only Google's analytics addresses are allowed in the policy, so any other tag added in Tag Manager (for example an ad pixel) stays blocked until its address is added to the policy on purpose.
- **Reporting a problem:** `/.well-known/security.txt` points security researchers to our email. Update its `Expires` date before it passes (currently 1 January 2028).
- **Newsletter:** see "Security checklist" under Newsletter. If a flood of fake sign-ups uses up the daily limit, lower `maxSignupsPer10Min`, or add a free Cloudflare Turnstile check to the form.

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
│   ├── programs.yml       # Programs (menu dropdown + Programs page)
│   └── navigation.yml     # Top menu and footer page links
├── _includes/             # Event cards, episode cards, footer, masthead (top menu with dropdown)
├── _pages/
│   ├── about.md           # About (what we do, chapters, values, contact)
│   ├── events.md
│   ├── join.md
│   ├── podcast.md
│   ├── programs.md
│   ├── programs/          # One page per program, e.g. ai-agents-2027.md
│   └── redirects/         # Old addresses (/projects/, /community/, /contact/)
├── _posts/                # News posts: YYYY-MM-DD-title.md
├── _drafts/               # Unpublished posts
├── news/index.html        # News page (paginated)
├── assets/
│   ├── css/main.scss      # Brand colours and layout
│   └── images/            # Site images (news photos in images/news/)
├── docs/                  # Change screenshots (not published on the site)
├── tools/newsletter/      # Newsletter Google Apps Script (not published on the site)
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
