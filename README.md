# Solution-paper portfolio (GitHub Pages)

A Jekyll site that GitHub Pages builds for you. No local install needed: edit Markdown, push, done.

## 1. Publish it (10 minutes)

1. On GitHub, create a **public** repo named exactly `YOUR-USERNAME.github.io`.
   - Already hosting the Scroll Bureau privacy policy at that address? Keep that file in this repo at the **same path** so the Play Store link doesn't break (Play rejects redirects).
2. Upload everything in this folder to the repo (drag-and-drop on github.com works, or `git push`).
3. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `root` → Save.
4. Wait about a minute, then open `https://YOUR-USERNAME.github.io`.
5. Edit `_config.yml`: your name, email, LinkedIn, GitHub username, MakerWorld profile, Instagram and TikTok handles.

## 2. Writing a case study

- Each app is one Markdown file in `_projects/`. Copy `_templates/case-study-template.md` to start a new one.
- The front matter (between the `---` lines) drives the header, document-control table, demo panel and home-page card.
- Callout boxes: put one of these on the line straight after a `>` blockquote:
  - `{: .ai-decision }` — terracotta box, "AI decision point"
  - `{: .not-ai }` — teal box, "Deliberately not AI"
  - `{: .decision }` — grey box, "Design decision" (for non-AI design choices)
  - `{: .todo }` — yellow box. **Delete all of these before you share the link.**
- Architecture diagrams are swim lanes, drawn from `architecture:` in the front matter (see below). For any other diagram, a ```` ```mermaid ```` code block still works.
- `order:` sets the position on the home page. The project with `card: featured: true` goes first, in the wide card.
- `coming_soon: true` locks a project or the small print (the footer link disappears too): its page shows only a "coming soon" note, its home-page card and small-print name stop being links, and Google is asked to leave it out. Delete the line when the write-up is ready. The Markdown file itself is still readable in this public repo.
- `card:` holds the home-page card's short `line`, `status` and background `colour`.
- `card: living:` picks how the home-page picture comes to life, once per visit: `film`, `count`, `outfit`, `friends`, `pet` or `recipe`. `outfit`, `friends` and `count` cover parts of the card's `screen` picture, so if you swap that screenshot, update the positions in `_includes/living-screen.html` (and `total:` or `screen_empty:`), or delete the `living:` line to show a plain picture.
- Posts in `_trying/` appear in the home page feed and on the "Curiouser and curiouser" blog page, newest first. The "Coming next" line is `coming_next:` at the top of `index.html`; leave it empty to hide it.
- Posts use `layout: post`. Blocks to reuse: `post-columns` (two columns), `post-pair` (a picture or video with its words beside it), and `post-steps` with `post-step` blocks plus `{% include post-steps.html label="..." %}` (one step at a time). `post-download.html` is a card with a download button. See `_trying/claude-3d-builds.md`.
- For Google and link previews, a page can set `seo_title` (the title Google and the browser tab show, about 60 characters), `seo_description` (about 155) and `share_image` with `share_image_alt` (1200 x 630, JPG or PNG). Without them it uses `title`, `tagline` and the site's own picture. Shared links always show `title`. When a post changes a lot, add `updated: YYYY-MM-DD` so Google knows to look again. The sitemap fills itself in.

Before sharing, search the repo for `TODO` to check nothing is left.

### "Today vs. with the app" journey

Section 2 of each project is drawn from the `journey:` list at the top of the file (see the template). Each **moment** covers one pain point: what happens **today**, then the **steps** in order, each tagged with who does it: `ai`, `app` (plain code) or `me` (stays human). If someone else does a `me` step, add `who: "My friends"` to change its label. Add an optional `group:` (e.g. "At home", "Out shopping") to sort moments under headings; each moment opens and closes, and the first starts open. `keep_human:` adds the "Kept human, on purpose" cards. Put `{% include journey.html %}` where you want it to appear.

### Architecture swim lanes

Section 4 of each project is drawn from the `architecture:` list at the top of the file. Put `{% include architecture.html %}` where you want it.

- `lanes:` are the columns. Each has an `id`, a `name`, `what` it is in a few words, and a `kind` that sets its colour: `you`, `app`, `cloud`, `ai` or `other`. Three or four fit best. A flow can have its own `lanes:` instead.
- `flows:` are the things a person does with the app. Each has a `title`, its `steps`, and an optional `status` and `note`. Add `planned: true` if none of it is built yet.
- `steps:` go in the order they happen. Each says which `lane` it's in and what it `do`es, in words anyone would understand. Put the technical version in `tech:` (it shows in small type), and add `planned: true` to a single step that isn't built yet.
- `overview:` draws "The whole system", which comes first, on a 12-column grid. Each item is either a `zone:` (a place where code or data lives, with its `parts:`) or a `link:` between two zones. `at:` is where it sits: row / first column / auto / end column. A link has `from:`, `to:` and a `dir:` (`both`, `down` or `right`); add `across: true` when its two zones share a row.
- `terms:` explains the technical terms. `what` is the plain-English meaning, and `here` is exactly how this app uses it. They start collapsed.

On a phone the columns become one list, top to bottom.

## 3. Adding demo media

Put files in `assets/media/<app>/` using the paths in each project's front matter (`demo.mp4`, `poster.png`, `thumb.png`, or `demo.gif`). A missing file shows a "coming soon" placeholder instead of a broken player.

- **Prefer MP4 over GIF.** It's often 10× smaller and sharper. Record on the phone (Android's built-in screen recorder), then compress:
  `ffmpeg -i raw.mp4 -vf "scale=720:-2" -c:v libx264 -crf 28 -preset veryfast -an demo.mp4`
- Aim for under 10 MB and 20–40 seconds: one happy-path journey, ideally showing the AI moment.
- `poster.png` is the still shown before the video plays; `thumb.png` is the home-page card image (16:10 crop).

## 4. Offering the APK (optional)

Don't commit APKs to the repo. Use **GitHub Releases** instead:

1. Repo → **Releases → Draft a new release** → tag e.g. `wardrobe-v0.1` → attach the `.apk`.
2. Copy the asset's download URL into `demo.apk:` in that project's front matter.
3. Optional: add the checksum (`sha256sum app.apk` / PowerShell `Get-FileHash app.apk`) to `apk_sha256:`.

**Before you publish an APK:** make sure no API keys are compiled into it (anyone can unzip an APK and read them). Your AI calls should go through a server-side proxy such as a Supabase Edge Function. Use a release build, not one that points at dev endpoints. Treat the video as the main demo: most reviewers won't sideload an app.
