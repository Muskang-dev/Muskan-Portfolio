# Muskan Kumari — Portfolio

A full-stack developer portfolio built with **React (Vite) + Express + MongoDB**
— deployed as a **single service**: Express serves both the API and the
built React app from one server, on one URL.

The design direction is an "engineering console" aesthetic — graphite-navy
background, amber/teal signal accents, HUD corner-bracket panels, and a live
diagnostic-style status bar — built to echo the real full-stack projects
this portfolio showcases (SpiceHub, WanderLust) rather than a generic template.

---

## 🔗 Live Demo
 
[https://muskan-portfolio-five-snowy.vercel.app/](https://muskan-portfolio-five-snowy.vercel.app/)


## Tech stack

| Layer      | Stack                                                             |
| ---------- | ------------------------------------------------------------------ |
| Frontend   | React 19, Vite, React Router 7, Tailwind CSS, Axios                |
| Backend    | Node.js, Express 5, Mongoose                                       |
| Database   | MongoDB (Atlas in production)                                      |
| Integrations | GitHub API (live repo feed), LeetCode (activity panel), Nodemailer (contact form) |

## Project structure

```
portfolio/                (deploy from here — one service, one build)
  package.json             Root scripts: install everything, build, start, dev, seed
  backend/     Express API + MongoDB models (projects, blog, contact, GitHub feed)
               server.js also serves frontend/dist in production
  frontend/    React + Vite + Tailwind, 8 routed pages
```

`frontend/` and `backend/` stay as separate folders because they're
different toolchains (a Vite build vs. a Node process) — but they install,
build, run, and deploy as one project via the root `package.json`. There's
no second server, no second URL, and no CORS to configure between them.

## Pages

Home · About · Projects (+ project detail) · Skills · Blog (+ post detail) · Resume · Contact

**Home** leads with a boot-sequence hero, a live status bar (CGPA, DSA problems
solved, and a project count pulled straight from the API so it never goes
stale), a scrolling tech-stack strip generated from the real skills data, and
the two featured builds.

**Projects** are pulled from `backend/seed.js` via MongoDB:

1. **SpiceHub** — a full-stack MERN restaurant ordering platform with an
   admin analytics dashboard (`Muskang-dev/SpiceHub`).
2. **WanderLust** — a full-stack Airbnb-inspired travel listing and booking
   platform (`Muskang-dev/WanderLust-Project`).
3. Any additional public repos beyond these two are fetched live via the
   GitHub API at runtime.

**Preview images**, for featured cards and every repo card, resolve in this order:

1. An explicit `image` set on a curated project (highest quality — see below)
2. An auto screenshot of the live deploy URL, if one exists (via Microlink, no API key required)
3. GitHub's own auto-generated social preview card for the repo

**Live deploy links** on featured cards come from `liveUrl` in
`backend/seed.js` if set, or automatically from the repo's GitHub "Website"
field (`homepage`) if configured under repo → Settings. Every other repo
card follows the same rule.

## Design system

- **Signature motif**: HUD corner-bracket "panels" (`.panel` in `index.css`),
  used for every card and module.
- **Typography**: Space Grotesk (display) · Inter (body) · JetBrains Mono (data/labels).
- **Palette**: graphite-navy base (`#0C1116`), amber signal (`#FFB454`), teal data accent (`#4FD8C4`).
- Fully responsive, visible keyboard focus states, `prefers-reduced-motion` respected throughout (including the hero fade-ins and tech-stack marquee).

---

## Getting started

This is one project — one `npm install`, one build, one running server that
serves both the API and the React app. `frontend/` and `backend/` are still
separate folders (React and Express are different toolchains), but they run
and deploy together as a single app on a single port.

```bash
npm run install:all   # installs both backend/ and frontend/ dependencies
```

Then set up your environment:

```bash
cd backend
cp .env.example .env
```

Fill in `backend/.env`:

| Variable            | Required | Notes                                                        |
| -------------------- | :------: | -------------------------------------------------------------- |
| `MONGODB_URI`         |    ✅    | Free cluster at mongodb.com/atlas                              |
| `GITHUB_USERNAME`     |    ✅    | Powers the live repo feed — set to `Muskang-dev`                |
| `LEETCODE_USERNAME`   |    —    | Powers the LeetCode activity panel — set to `muskang-dev`       |
| `PORT`                |    —    | Defaults to `5000`                                              |
| `CLIENT_ORIGIN`       |    —    | Only needed if you ever split the frontend off again; leave blank for the single-service setup |
| `GITHUB_TOKEN`        |    —    | Optional — raises the GitHub API rate limit from 60/hr to 5000/hr |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD_HASH` / `JWT_SECRET` | — | Needed for the `/admin` dashboard login |
| `SMTP_*`              |    —    | Optional — lets the contact form actually email you             |

```bash
npm run seed   # loads SpiceHub + WanderLust into MongoDB (from the root)
```

**For day-to-day development**, run both with hot reload in one command:

```bash
npm run dev   # backend on :5000, frontend on :5173 (proxies /api to :5000)
```

Open `http://localhost:5173` while developing — that's the one with hot
reload. `http://localhost:5000` only serves the built app (see below), so
it won't reflect frontend edits until you build.

**To run it the way it runs in production** (one server, one port, no
separate frontend process):

```bash
npm run build   # builds the React app into frontend/dist
npm start        # Express serves the API *and* frontend/dist on :5000
```

Then visit `http://localhost:5000` — same single URL a real deployment uses.

The resume PDF is already at `frontend/public/resume.pdf`, and
`frontend/src/data/profile.js` is already filled in with Muskan's real
details (contact info, education, experience, skills, achievements,
certifications) — no placeholder fields left to fill in before shipping.

---

## Adding content

The site is built so new content never requires touching component code:

**New project** — add an entry to the array in `backend/seed.js`, then run
`npm run seed`. Set `featured: true` to surface it on Home and at the top of
`/projects`; otherwise it lands in the "More builds" grid. The homepage
project count updates automatically.

**New skill** — add it to the relevant category (or a new category) in
`frontend/src/data/profile.js`'s `skills` object. It appears on `/skills`
immediately, and in Home's tech-stack strip, without further changes.

Both pages use responsive Tailwind grids, so they reflow cleanly regardless
of how many items you add.

---

## Deployment

This is now **one deployable service** — no separate frontend host. Express
serves the built React app itself, so you deploy once and get one URL for
everything (site + API).

| Piece    | Suggested host                        |
| -------- | -------------------------------------- |
| Database | MongoDB Atlas (free tier)              |
| Everything else (API + site) | Render / Railway / Fly.io |

**Steps:**

1. **Database** — create a free Atlas cluster (mongodb.com/atlas), add a
   database user, and whitelist `0.0.0.0/0` for now. Copy the connection
   string as your production `MONGODB_URI`.
2. **Push to GitHub** — this repo, as-is, root folder included.
3. **Deploy** — on Render (or Railway/Fly.io), create a new Web Service
   pointed at the **repo root** (not a subfolder):
   - Build command: `npm run build` (installs frontend deps and builds it —
     the backend has no build step)
   - Start command: `npm start`
   - Environment variables: `MONGODB_URI`, `GITHUB_USERNAME=Muskang-dev`,
     `LEETCODE_USERNAME=muskang-dev`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`,
     `JWT_SECRET` (any long random string). Leave `CLIENT_ORIGIN` unset —
     same-origin requests don't need it.
   - Deploy. You'll get one URL, e.g. `https://muskan-portfolio.onrender.com`
     — that's the whole site, frontend and API together.
4. **Seed production** — run `npm run seed` once against the production
   database (locally, with `backend/.env`'s `MONGODB_URI` pointed at Atlas).
   This loads SpiceHub and WanderLust into the live database.
5. **Verify** — open the live URL, check the browser's Network tab, and
   confirm `/api/projects` returns 200 with real data.

That's it — no second deployment, no CORS setup between two hosts, no
keeping two env vars in sync across two dashboards.

<details>
<summary>Prefer to split it back into two services later?</summary>

The code still supports it — `frontend/`'s `VITE_API_URL` env var and
`backend/`'s `CLIENT_ORIGIN` / CORS setup are untouched, they're just unused
in the single-service setup. Deploy `backend/` and `frontend/` as separate
services (Render + Vercel, for example) exactly as you would with any
split frontend/backend project, setting those two env vars to point at
each other.
</details>



---

## Pre-launch checklist

- [x] `GITHUB_USERNAME` set to `Muskang-dev`, `LEETCODE_USERNAME` set to `muskang-dev`
- [x] Real `liveUrl` / `githubUrl` values for SpiceHub and WanderLust in `backend/seed.js`
- [x] Resume PDF at `frontend/public/resume.pdf`
- [x] Real LinkedIn URL in `frontend/src/data/profile.js`
- [ ] *(Optional, best quality)* Add real screenshots to `frontend/public/projects/`, reference them via `image` in `backend/seed.js`, and re-seed
- [ ] On GitHub, set the "Website" field for SpiceHub and WanderLust so their live links and screenshots show up automatically in the "more builds" tier
- [ ] Set `MONGODB_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, and `JWT_SECRET` before deploying
- [ ] Update the placeholder Portfolio link (`#`) and canonical URL in `frontend/index.html` once you have your live URL
