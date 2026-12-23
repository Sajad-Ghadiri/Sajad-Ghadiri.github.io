# sajad-ghadiri.github.io

Personal website of **Sajad Ghadiri**, built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions.
The whole site is the CV: there is deliberately no PDF to download.

## Run it locally

```bash
npm install        # once
npm run dev        # http://localhost:4321 — live reload while you edit
npm run build      # production build into dist/
npm run preview    # serve dist/ to check the production build
```

> Astro is pinned to **7.3.x** because this PC runs Node 22.18. Install Node ≥ 22.23 (`winget upgrade OpenJS.NodeJS.LTS`) and run `npm install astro@latest` to move to the newest Astro.

## Where to edit what

| I want to change…                         | Edit                                              |
| ----------------------------------------- | ------------------------------------------------- |
| Name, headline, bio, “open to work” banner | `src/data/profile.ts` (top of file)               |
| Education / experience / teaching         | `src/data/profile.ts` → `education`, `experience`, `teaching` |
| Skills, honors, languages, hobbies        | `src/data/profile.ts`                             |
| Big numbers under the hero                | `src/data/profile.ts` → `highlights`              |
| A project                                 | `src/content/projects/<name>.md`                  |
| A post / article                          | `src/content/posts/<name>.md` (`draft: false` to publish) |
| Gallery photos & captions                 | drop the photo in `src/assets/gallery/`, add a line in `src/data/gallery.ts` |
| iPhone photos (.HEIC)                     | drop them in any `src/assets/` folder, run `npm run heic` → converted to `.jpg`, original moved to `../originals/` |
| Profile photo                             | replace `src/assets/profile/avatar.jpg` (square, ≥ 800 px) |
| Colours / fonts / spacing                 | tokens at the top of `src/styles/global.css` (`--accent`) |
| Hero step-response curve                  | `src/components/StepResponse.astro` (`zeta`, `wn`) |

Search the repo for `TODO` to find every value still waiting for your input.

### Add a project

Create `src/content/projects/my-project.md`:

```md
---
title: "My Project"
summary: "One line, result first: what you achieved and with what."
date: "2026-05-01"
period: "Spring 2026"
context: "Course: Robotics / Thesis / Internship at X"
category: "Robotics"      # Robotics | Control | Machine Learning | Industrial Automation | Embedded & IoT | Other
order: 5                  # lower = earlier
featured: true            # show on the homepage (max 6)
tags: ["ROS 2", "MPC"]
cover: "../../assets/projects/my-project.jpg"
coverAlt: "What the picture shows"
links:
  - { label: "GitHub", url: "https://github.com/Sajad-Ghadiri/..." }
---

## Problem
## What I did
## Results (with numbers)
## What I learned
```

Images go in `src/assets/projects/`. Astro resizes them and converts them to WebP automatically, so you can drop phone photos in as they are (ideally ≤ 2000 px).

## Structure

```
website/
├── .github/workflows/deploy.yml   # build + deploy on every push to main
├── public/                        # copied as-is: favicon, uploads/ (talk slides)
├── src/
│   ├── assets/                    # images (optimised at build time)
│   ├── components/                # Icon, Timeline, ProjectCard, StepResponse…
│   ├── content/projects/*.md      # one file per project
│   ├── content/posts/*.md         # one file per post
│   ├── content.config.ts          # schemas (typos in front-matter fail the build)
│   ├── data/profile.ts            # ← most of your content lives here
│   ├── data/gallery.ts
│   ├── layouts/Base.astro         # <head>, SEO, nav, footer, theme toggle
│   ├── pages/                     # routes: /, /projects/, /posts/, /gallery/, 404
│   └── styles/global.css          # the whole design system
└── astro.config.mjs               # site URL
```

## Deploy to GitHub Pages (first time)

1. On GitHub create a **public** repo named exactly **`Sajad-Ghadiri.github.io`**.
2. In this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial website"
   git remote add origin https://github.com/Sajad-Ghadiri/Sajad-Ghadiri.github.io.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Wait about 1 minute (watch the **Actions** tab). The site is live at **https://sajad-ghadiri.github.io**.

After that, every `git push` redeploys automatically.

**Custom domain (optional, later):** buy e.g. `sajadghadiri.com`, add `public/CNAME` containing the domain, set `site` in `astro.config.mjs`, and configure DNS as GitHub describes.

## License

- **Code:** [MIT](LICENSE). Anyone may reuse the code if they keep the copyright notice.
- **Content** (texts about me, photos, documents): [CC BY-NC-ND 4.0](LICENSE-CONTENT.md). People may share it with credit, but not commercially and not modified.

## Acknowledgements

The architecture (Astro, a single typed profile file, Markdown content collections, deployment with GitHub Actions) was inspired by
[Erfan Rasti's website](https://github.com/ErfanRasti/erfanrasti.github.io) (MIT), which I used with his permission.
The code and design in this repository were written from scratch for this site.
