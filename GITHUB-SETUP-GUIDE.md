# Publishing the website on GitHub: step-by-step guide

You do this **once**. Afterwards, every update is just `git add` → `git commit` → `git push` (Part 8).
Total time: about 20 minutes. Do the steps in order and tick each box.

**Final result:** your site live at **https://sajad-ghadiri.github.io**, rebuilt automatically on every push.

---

## Part 0: Background (read once)

### How it works

```
your PC (D:\Apply\MySite\website)
   │  git push
   ▼
GitHub repository  Sajad-Ghadiri/Sajad-Ghadiri.github.io
   │  GitHub Actions runs .github/workflows/deploy.yml:
   │  npm ci → npm run build → upload dist/
   ▼
GitHub Pages  →  https://sajad-ghadiri.github.io
```

- **Git** is the version-control tool on your PC. **GitHub** is the website that stores the repository.
- The repository **name** matters. A repo named exactly `<username>.github.io` becomes your main site at `https://<username>.github.io`. Any other name ends up under a sub-path (`/repo-name/`), and the site's links would break.
- GitHub Pages is free for **public** repositories. Everything in the repo is visible to everyone. That's fine here: there's no CV PDF, no private data, and no passwords.

### What's already prepared in the folder (no need to create these)

| File | Purpose |
| --- | --- |
| `.gitignore` | keeps `node_modules/`, `dist/`, `.astro/` and `.env` out of Git (they're generated or secret) |
| `.gitattributes` | normalises line endings between Windows and GitHub's Linux servers |
| `LICENSE` | **MIT** license for the code (GitHub shows it as a badge) |
| `LICENSE-CONTENT.md` | **CC BY-NC-ND 4.0** for your texts and photos |
| `README.md` | explains the project; includes the acknowledgement to Erfan |
| `.github/workflows/deploy.yml` | the automatic build and deploy |
| `package-lock.json` | locks exact package versions so GitHub builds the same site you see locally |

### About the license, and using Erfan's work

1. **What happened:** I studied Erfan's repo to learn the *approach* (Astro, one typed profile file, Markdown project files, deployment with GitHub Actions). Your code and design were written from scratch. Ideas and architecture can't be owned. His code is MIT-licensed, so even copying parts would be allowed, as long as his copyright notice stays.
2. **Split code and content:**
   - **Code → MIT.** Anyone can learn from and reuse your code with credit, just as you learned from Erfan's. It's the most common license for personal sites.
   - **Content → CC BY-NC-ND 4.0.** Your bio, photos and project texts may be shared with credit, but not modified and not used commercially. Erfan uses the same split.
3. **Credit your inspiration:** the README's *Acknowledgements* section links to Erfan's repo. This is normal open-source etiquette.
4. **Ask when it's unclear:** you asked Erfan even though MIT didn't require it. That's the right habit, especially for content (texts and photos), which is usually *not* free to reuse.
5. **In the GitHub form, choose "No license"** (Part 2), because the `LICENSE` file is already in the folder. Adding one on GitHub creates a conflicting first commit.

---

## Part 1: One-time Git setup on your PC

- [ ] **1.1 Check Git is installed.** Open a terminal (PowerShell or Git Bash) and run:
  ```bash
  git --version
  ```
  You should see something like `git version 2.56…`. (It's already installed on your PC.)

- [ ] **1.2 Protect your email in commits (recommended).** Every commit records an email address, and in a public repo anyone can read it. Use GitHub's private "noreply" address instead:
  1. Go to github.com → your avatar (top right) → **Settings → Emails**.
  2. Tick **Keep my email addresses private**.
  3. Also tick **Block command line pushes that expose my email**.
  4. Copy the address shown, which looks like `12345678+Sajad-Ghadiri@users.noreply.github.com`.

- [ ] **1.3 Tell Git who you are** (paste your own noreply address):
  ```bash
  git config --global user.name "Sajad Ghadiri"
  git config --global user.email "12345678+Sajad-Ghadiri@users.noreply.github.com"
  git config --global init.defaultBranch main
  ```
  Check with `git config --global --list`.

---

## Part 2: Create the repository on GitHub

- [ ] **2.1** Log in to github.com → **+** (top right) → **New repository**.
- [ ] **2.2** Fill in the form exactly like this:

  | Field | Value | Why |
  | --- | --- | --- |
  | **Owner** | `Sajad-Ghadiri` | your account |
  | **Repository name** | `Sajad-Ghadiri.github.io` | this exact name makes it your main site |
  | **Description** | `Personal website: robotics, control & machine learning. Built with Astro.` | shown on the repo page and in search |
  | **Visibility** | **Public** | free GitHub Pages needs a public repo |
  | **Add README** | **Off** | we already have one |
  | **Add .gitignore** | **No .gitignore** | we already have one |
  | **Choose a license** | **No license** | we already have `LICENSE` and `LICENSE-CONTENT.md` |

  > ⚠️ If you add a README, .gitignore or license here, your first push gets **rejected**, because GitHub has a commit your PC doesn't. If that happens, see Troubleshooting T2.

- [ ] **2.3** Click **Create repository**. You'll see an empty page with setup commands. Ignore them and use Part 3 below.

---

## Part 3: Connect your folder and push

Run these in a terminal **inside the website folder**:

- [ ] **3.1 Go to the folder:**
  ```bash
  cd D:/Apply/MySite/website
  ```
- [ ] **3.2 Turn the folder into a Git repository:**
  ```bash
  git init -b main
  ```
- [ ] **3.3 Stage all files:**
  ```bash
  git add .
  ```
- [ ] **3.4 Check what will be uploaded:**
  ```bash
  git status
  ```
  ✅ You should see `src/`, `public/`, `.github/`, `LICENSE`, `README.md`, `package.json`, `package-lock.json`…
  ❌ You should **not** see `node_modules/`, `dist/` or `.astro/`. If you do, stop and tell me.
- [ ] **3.5 Make the first commit** (a snapshot with a message):
  ```bash
  git commit -m "Initial website: Astro site with projects, gallery and deploy workflow"
  ```
- [ ] **3.6 Link your folder to the GitHub repo:**
  ```bash
  git remote add origin https://github.com/Sajad-Ghadiri/Sajad-Ghadiri.github.io.git
  git remote -v
  ```
  The second command should print the URL twice (fetch and push).
- [ ] **3.7 Upload:**
  ```bash
  git push -u origin main
  ```
  A browser window (Git Credential Manager) asks you to sign in to GitHub. Sign in and authorise. Windows remembers this, so you won't be asked again.
  `-u` makes `main` the default, so from now on plain `git push` is enough.
- [ ] **3.8** Refresh the repo page on GitHub. All your files should be there, with "MIT license" in the right sidebar.

---

## Part 4: Turn on GitHub Pages

- [ ] **4.1** On the repo page → **Settings** (top tab) → **Pages** (left menu).
- [ ] **4.2** Under **Build and deployment → Source**, choose **GitHub Actions**. Not "Deploy from a branch": our workflow builds the site itself.
- [ ] **4.3** No custom domain for now. Leave that field empty.
- [ ] **4.4** "Enforce HTTPS" turns on automatically after the first deploy. Make sure it's ticked.

---

## Part 5: Watch the first deploy

- [ ] **5.1** Go to the **Actions** tab. The first push probably started a run before Pages was turned on, and it may have failed. Click **Deploy to GitHub Pages** (left) → **Run workflow** (right) → **Run workflow**.
- [ ] **5.2** Click the run to watch it. It has two jobs:
  - **build:** installs packages, builds the site, uploads `dist/` (about 1 minute)
  - **deploy:** publishes it (a few seconds)
- [ ] **5.3** A **green ✓** means it's live. A **red ✗** means: click the failed step, copy the error, and send it to me.
- [ ] **5.4** Open **https://sajad-ghadiri.github.io**. The first time it can take 1–2 minutes. If you see an old version, hard-refresh with `Ctrl + F5`.

---

## Part 6: Check the live site

- [ ] Home page: banner, photo, numbers, timeline, projects, skills, languages, contact
- [ ] **Projects** page: the filters work, and project pages open with their images
- [ ] **Gallery** page shows photos
- [ ] **Dark/light** toggle (top-right button)
- [ ] Open it **on your phone** and check that the menu (☰) works and nothing overflows sideways
- [ ] A wrong URL (e.g. `/abc`) shows the custom 404 page
- [ ] Paste the URL into a LinkedIn message draft (don't send it) and check the link preview shows your name and description

---

## Part 7: Polish the repository page (5 minutes, looks professional)

- [ ] **7.1 About box:** on the repo main page click the ⚙️ next to **About**:
  - **Website:** tick *Use your GitHub Pages website* (fills in `https://sajad-ghadiri.github.io`)
  - **Topics:** `astro`, `personal-website`, `portfolio`, `github-pages`, `robotics`, `control-systems`
  - Untick **Releases** and **Packages** (not used)
- [ ] **7.2 Settings → General → Features:** untick **Wikis** and **Projects**, which you won't use. Keep **Issues** on.
- [ ] **7.3 Pin the repo on your profile:** go to github.com/Sajad-Ghadiri → **Customize your pins** → select this repo and your 4–5 best projects (Quadruped, 4-wheeled robot, 6-DoF robot, COVID-19 diagnosis, Robotics Academy).
- [ ] **7.4 Profile website field:** github.com → **Settings → Public profile → URL**: `https://sajad-ghadiri.github.io`.

---

## Part 8: Everyday workflow (after the first time)

1. Edit files (e.g. `src/data/profile.ts`, or add a project `.md`).
2. Preview locally:
   ```bash
   npm run dev
   ```
   Open http://localhost:4321 and stop the server with `Ctrl + C`.
3. Publish:
   ```bash
   git status                     # what changed?
   git add .
   git commit -m "Add Robotics Academy details"   # describe the change
   git push
   ```
4. About a minute later the live site is updated. Check the **Actions** tab if not.

Good commit messages start with a verb and say *what* changed: `Add IoT project results`, `Fix typo in bio`, `Update headshot`.

---

## Troubleshooting

| # | Symptom | Fix |
| --- | --- | --- |
| T1 | `git push` asks for a password | GitHub no longer accepts account passwords. Wait for the browser login window, or run `git credential-manager github login`. |
| T2 | `! [rejected] main -> main (fetch first)` | You created the repo with a README or license. Run `git pull --rebase origin main`, fix any conflict, then `git push`. Or delete the repo (Settings → bottom → *Delete this repository*) and redo Part 2 with everything unticked. |
| T3 | Site shows **404** | Settings → Pages → Source must be **GitHub Actions**. Check that the latest Actions run is green, and that the repo name is exactly `Sajad-Ghadiri.github.io`. |
| T4 | Actions fails at **npm ci** | `package-lock.json` is out of sync. Locally run `npm install`, then commit and push `package-lock.json`. |
| T5 | Images work locally but not online | Linux is case-sensitive. `Photo.JPG` ≠ `photo.jpg`, so match the file name exactly in the `.md`. |
| T6 | `warning: LF will be replaced by CRLF` | Harmless. `.gitattributes` handles it. |
| T7 | Actions fails with "Node version not supported" | Tell me. It means Astro was upgraded beyond what the workflow's Node supports. |
| T8 | Site looks old after a push | Wait 1–2 minutes, then `Ctrl + F5`. |

---

## Later (optional)

- **Custom domain** (e.g. `sajadghadiri.com`, about €10/year): add `public/CNAME` containing the domain, set `site` in `astro.config.mjs`, configure DNS, and set it in Settings → Pages. Ask me when you want this.
- **Update Node.js on your PC** to ≥ 22.23 (`winget upgrade OpenJS.NodeJS.LTS`), then `npm install astro@latest`. This unlocks the newest Astro.
- **Clean up old repos** (`TestRepo`, `Shallow-`): archive them via Settings → *Archive this repository*, or make them private, so your profile looks curated.
