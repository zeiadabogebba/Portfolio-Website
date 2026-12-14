# Zeiad Abogebba: portfolio

My personal portfolio site. It shows 21 projects: client websites, full-stack apps and PWAs, a hackathon build, embedded hardware, and university coursework. There is no framework or bundler, just plain HTML, Tailwind CSS and vanilla JavaScript, with all project content in one data file. The compiled Tailwind file is committed, so hosting needs no build step.

## What it is

- `index.html` is the one-page site: hero, about and education, experience, client work, other projects, certifications, skills, and contact.
- `project.html` is one shared template that renders a detail page for whichever project you open (`project.html?id=<project-id>`): overview, how it works, features, stack, stats, an image and video gallery, and links to the live site, the repo or the paper.
- Every project's content (copy, stats, gallery, links) lives in one array in `js/projects-data.js`. Adding or editing a project only touches that file.

## Features

- Dark navy design with a faint amber dot grid and a single amber accent (Plus Jakarta Sans, with JetBrains Mono for dates, IDs and stack tags)
- Floating pill navigation with an animated mobile menu and active-section highlighting
- Client work shown as large featured pieces (entries with `featured: true`) plus a card grid, and the other projects as a 3D card deck you scroll, drag or click through, with each project's details beside it
- A detail page per project with a details panel, stats, implementation notes, features, stack and an image and video gallery
- One shared, focus-trapped lightbox for certificates and project galleries (images and muted looping video, captions, counter, arrow keys)
- A faint film grain and an amber light behind the hero, a scrolling "Built for" strip of client names, an Experience timeline that draws itself as you scroll, and an amber spotlight that follows the cursor on cards
- Motion: the hero settles in on load and featured images wipe open on scroll. Animations stop under `prefers-reduced-motion`
- A downloadable résumé in the hero and the contact section
- Fully static: deploy it anywhere (GitHub Pages, Vercel, Netlify), or just open `index.html`

## Tech stack

| Layer | Choice |
|---|---|
| Markup | Plain HTML5: `index.html` and `project.html` |
| Styling | Tailwind CSS v3, compiled once into `css/tailwind.css` from the theme in `tailwind.config.js`, plus a hand-written `css/style.css` for the dot grid, card decks, lightbox, menu and motion |
| Logic | Vanilla JavaScript, with no framework, bundler or dependencies |
| Data | `js/projects-data.js`: one `PROJECTS` array holds every project |
| Hosting | Vercel, with cache headers in `vercel.json`. Any static host works: nothing to build and nothing to run on a server |

## Structure

```
├── index.html              the one-page site: hero, about, experience, work, projects, certs, skills, contact
├── project.html            shared shell for every project detail page
├── 404.html                page shown for links that don't exist
├── tailwind.config.js      Tailwind theme (colours, fonts, easing) and the files it scans
├── vercel.json             cache and security headers for Vercel
├── css/
│   ├── style.css           dot grid, card decks, lightbox, mobile menu, motion + reduced-motion rules
│   ├── tailwind.input.css  Tailwind entry file
│   └── tailwind.css        compiled Tailwind output (committed)
├── js/
│   ├── ui.js               shared: scroll reveal and the lightbox
│   ├── main.js             homepage: client work, the project deck, active nav, mobile menu, copy email
│   ├── project.js          renders a project detail page and its screenshot deck from projects-data.js
│   └── projects-data.js    the PROJECTS array: every project's content lives here
└── assets/                 screenshots (WebP), project videos, certificates, résumé PDF, favicon, link preview image
```

## Adding or editing a project

Every project is one object in the `PROJECTS` array in `js/projects-data.js`. Content edits never touch another file:

```js
{
  id: 'my-project',
  card: {                       // what the homepage shows for this project
    kicker: 'Personal project',
    badge: 'Live',               // optional, shown in amber after the kicker
    summary: 'Two-line pitch for the card.',
    tags: ['Tech', 'Tech'],
  },
  title: 'Project Name',
  tagline: 'One-line pitch',
  course: 'Context · scope',   // split on ' · ' into the details panel
  badge: 'Optional status line',
  hero: 'assets/projects/my-project/hero.webp',
  gallery: [{ src: 'assets/projects/my-project/shot1.webp', caption: 'What this shows' }],
  overview: ['Paragraph one.', 'Paragraph two.'],
  highlights: [{ title: 'A real technical decision', short: 'Optional one-liner; the card opens to the full text', text: 'Why, with specifics.' }],
  features: ['Feature one', 'Feature two'],
  stack: ['Tech', 'Tech'],
  stats: [{ value: '10K', label: 'lines of code' }],
  live: 'https://your-deployed-url.com/',
  github: 'https://github.com/you/repo',
}
```

The homepage client work and the project deck are generated from this array (every entry with a `card`, split by `work: true`), in the same order, so there is nothing else to keep in sync. Screenshots are stored as WebP, capped at 1920 px wide.

## Changing styles

After adding or changing Tailwind classes in the HTML or JS, rebuild the CSS and commit the result:

```bash
npx tailwindcss@3 -i css/tailwind.input.css -o css/tailwind.css --minify
```

Edits to `css/style.css` and content edits in `js/projects-data.js` need no rebuild, unless they add new Tailwind classes.

## Running locally

Serve the folder statically:

```bash
npx serve .
# or
python -m http.server 8000
```

## At a glance

- 21 documented projects (5 client, 16 personal, hackathon and coursework), each with its own detail page
- No dependencies, build tools or frameworks

---

Designed and built by Zeiad Abogebba.
