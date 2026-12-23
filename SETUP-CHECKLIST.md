# Setup checklist: what we fill in together next

The structure is built and every page works with your 2023 material.
These are the **manual settings** still open, in priority order. Recruiters judge the first screen in about 7 seconds, so Part A matters most.

---

## A. Positioning (decide first: everything else follows)

- [ ] **Target role(s).** Pick 1–2. Examples: *Robotics/Control Engineer intern*, *Autonomous Systems*, *Embedded/Controls*, *ML for Robotics*, *Industrial Automation (PLC/MES)*. → sets `role`, `bio`, `interests`, `highlights`
- [ ] **Target market.** Italy only, EU-wide, or open? Do you need visa sponsorship after graduating? → `availability.detail`
- [ ] **Availability.** Internship vs. thesis-in-company (*tesi in azienda*), start month, duration (e.g. "6 months from Mar 2027") → `availability`
- [ ] **Headline.** Make it identical on the website and on LinkedIn → `profile.role`

## B. Facts I could not verify (in `src/data/profile.ts`)

- [ ] Polimi **start date** (I assumed Sep 2024), **track/orientation**, GPA so far, key courses, any scholarship
- [ ] **Thesis**: topic, lab, supervisor (if already chosen)
- [ ] **IRLab**: full lab name, your role (research assistant?), dates
- [ ] **ICROM 2023**: were you an attendee, volunteer or presenter?
- [ ] Anything **2024–2026** not on the old CV: jobs, student teams (e.g. Skyward, Dynamis PRC, PoliMOVE), hackathons, certificates, volunteering
- [ ] **Italian** level
- [ ] Skills you actually use now (ROS 2? Gazebo? PyTorch? MPC?)
- [ ] A **@mail.polimi.it** address to show? (It reads as more official to recruiters.)
- [ ] Google Scholar / ORCID, if you have any publication or poster

## C. Projects (in `src/content/projects/`)

- [ ] **Robotics Academy (Polimi, 2026)**: your most recent and most relevant work, so we need full details plus a photo or video
- [ ] **IoT challenges**: the % energy saved and the protocols used
- [ ] **Quadruped**: 1–2 numbers (speed, detection accuracy, cost) and a short "what I learned"
- [ ] **Robot arm**: are the 6-DoF Stäubli analysis and the 3-DoF physical arm the same project?
- [ ] **Truss bridge FEM**: what was the context?
- [ ] **EMCNet / Shallow CNN**: final accuracy numbers, plus a figure for the cover
- [ ] Other Polimi course projects worth showing (pick ones with a result you can explain in 30 seconds)

## D. Assets

- [ ] **Professional headshot** (`src/assets/profile/avatar.jpg`). The Alamut selfie is a decent stand-in. Best option: plain background, shoulders up, natural light, and the same photo as on LinkedIn.
- [ ] **Gallery captions** (`src/data/gallery.ts`): check the dates and places
- [ ] Optional: a short demo **video/GIF** of the quadruped walking (the strongest single asset you have)

## E. Go live

- [ ] Create the repo `Sajad-Ghadiri.github.io` and push (see README → Deploy)
- [ ] Settings → Pages → Source: **GitHub Actions**
- [ ] Put the URL in: LinkedIn (Contact info + Featured), GitHub profile, CV header, email signature
- [ ] Pin your 4–6 best repos on GitHub, and give each one a README with an image
- [ ] Older repos (`TestRepo`, `Shallow-` duplicate, small homework repos): archive them or make them private so your profile looks curated

---

## After the site: phase 2 (LinkedIn & job search)

1. **LinkedIn profile audit**: headline, About, Featured, Experience, Skills, open-to-work settings, custom URL
2. **Content strategy**: 2 posts/week for 8 weeks. Pillars: *Build logs* (projects), *Polimi life & learning*, *Control-engineering explainers*. Each longer post also lives in `src/content/posts/`.
3. **Target list**: Italian and EU robotics/automation companies and labs (e.g. Comau, ABB Italy, Leonardo, Brembo, Pirelli, IIT, Polimi AIRLab/MERLIN), internship windows, and the Polimi Career Service portal
4. **Outreach templates**: alumni messages, cold emails to professors and engineers, and follow-ups
