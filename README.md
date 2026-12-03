# Sampotency Okoh: Professional Portfolio

A static, production-ready personal portfolio for **Sampotency Okoh**, aspiring AI engineer,
Python programmer and software developer. It is plain HTML, CSS and JavaScript with no build
step, no dependencies and no backend, so it deploys to Render as a static site in under a minute.

Live content: hero, about, technical skills, four project case studies, professional experience,
education and professional development, career readiness, and contact.

---

## What is in the box

```
portfolio-site/
├── public/                    ← the published site (Render publish directory)
│   ├── index.html             all page content, semantic sections, SEO metadata, JSON-LD
│   ├── styles.css             design tokens and every component
│   ├── script.js              navigation, scroll reveal, case study dialogs, copy email
│   ├── 404.html               branded not-found page
│   ├── favicon.svg            monogram favicon
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/
│       ├── profile.jpg        professional portrait, 825 × 1024
│       ├── profile-480.jpg    smaller variant used by srcset on phones
│       └── cv/sampotency-okoh-cv.pdf
├── tools/
│   ├── cv-source.html         print source for the CV (edit here, then re-print)
│   └── profile-source.jpg     original portrait upload
└── render.yaml                Render Blueprint (static site)
```

---

## Preview locally

Any static file server works. Two options:

```bash
# Python (already installed on most machines)
python3 -m http.server 3000 --directory public

# or Node
npx serve public
```

Then open http://localhost:3000. Opening `public/index.html` directly from disk also works,
but a server is closer to production because of root-relative paths in `404.html`.

---

## Editing content

There is no CMS, database or admin area by design: the brief asks for a front-end portfolio
with content updates made in source. Everything lives in `public/index.html`, in the order it
appears on the page. Each section is marked with a comment such as `<!-- ============ SKILLS ============ -->`.

| To change | Edit |
| --- | --- |
| Name, headline, introduction, hero buttons | `index.html`, `<section class="hero" id="home">` |
| Biography and "How I work" list | `<section id="about">` |
| Skills and their honest levels | `<section id="skills">` |
| Project cards and full case studies | `<section id="projects">` and the `<dialog>` blocks at the bottom |
| Roles, dates, responsibilities | `<section id="experience">` |
| Education, fellowship, current focus | `<section id="education">` |
| Roles sought and commitments | `<section id="readiness">` |
| Email, WhatsApp number, LinkedIn, GitHub | `<section id="contact">`, the footer, and the JSON-LD block in `<head>` |
| Page title, meta description, Open Graph | `<head>` |

### Adding a project later

1. Copy an existing `<article class="card reveal">` block inside `.projects__grid`.
2. Update the title, tags, summary and the repository URL.
3. For a full case study, copy one `<dialog class="dialog">` block at the bottom of the file,
   give it a new id, and point the card button at it with `data-dialog="your-id"`.

Keep the honesty rule: only describe features that exist in the repository. Where a project has
no public deployment, the case study says so rather than showing a dead "Live demo" button.

### Skill levels

Three levels are used, and the legend on the page explains them:

* **Foundational**: knows the basics, building depth.
* **Developing**: used in practice, improving with each project.
* **Project experience**: applied in a public project that can be inspected.

To change a level, edit the `level--foundational`, `level--developing` or `level--project`
class on the span and its label text.

---

## Replacing the portrait

1. Crop to a 4:5 portrait ratio (for example 825 × 1024) and save as JPG.
2. Overwrite `public/assets/profile.jpg` and `public/assets/profile-480.jpg` (480 × 596).
3. Keep the `width` and `height` attributes in `index.html` in step with the new file so the
   layout does not shift while the image loads.
4. Update the `alt` text if the photograph changes significantly.

## Replacing the CV

1. Edit `tools/cv-source.html` (plain HTML with print styles).
2. Print it to PDF with headless Chrome:

```bash
google-chrome --headless --no-pdf-header-footer \
  --print-to-pdf=public/assets/cv/sampotency-okoh-cv.pdf \
  --virtual-time-budget=3000 tools/cv-source.html
```

3. Or simply overwrite `public/assets/cv/sampotency-okoh-cv.pdf` with an exported CV.

Every "Download CV" button and the `/cv` short link point at that file.

---

## Live deployment

The site is live at **https://sampotency-portfolio.onrender.com**, served from
`github.com/sampotency-creator/portfolio` (branch `main`).

| Render setting | Value |
| --- | --- |
| Service type | Static Site |
| Service name | `sampotency-portfolio` |
| Repository | Public Git repository, `https://github.com/sampotency-creator/portfolio` |
| Branch | `main` |
| Build command | `echo "no build step"` |
| Publish directory | `public` |
| Environment variables | none |

Two things are configured in the Render dashboard rather than in this repository, because the
service was created from a public repository URL instead of a Blueprint:

* **Redirects/Rewrites**: `/cv` rewrites to `/assets/cv/sampotency-okoh-cv.pdf`, so
  https://sampotency-portfolio.onrender.com/cv always serves the current CV.
* **Headers**: `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`
  and `Permissions-Policy: geolocation=(), microphone=(), camera=()` on `/*`, plus
  `Cache-Control: public, max-age=604800` on `/assets/*`.

`render.yaml` in this repository describes the same configuration for anyone who deploys it as a
Blueprint instead. Blueprint deploys also get pull request previews and automatic deploys on
push. A service created from a public repository URL does not, so publishing an edit is two steps:

1. Commit and push to `main`.
2. In Render, open the service and choose **Manual Deploy → Deploy latest commit**.

### Creating it again from scratch

1. In Render, choose **New → Static Site**.
2. Select **Public Git Repository** and enter `https://github.com/sampotency-creator/portfolio`.
3. Name it, keep branch `main`, set the build command to `echo "no build step"` and the publish
   directory to `public`, then deploy.
4. Add the rewrite and headers above under **Redirects/Rewrites** and **Headers**.

To use a custom domain, add it under **Settings → Custom Domains**, then update the canonical URL
and `og:url` in `public/index.html`, `public/sitemap.xml` and `public/robots.txt`.

## Quality notes

**Responsive**: breakpoints at 1080 px (tablet and mobile navigation), 860 px (single column
skills, education and readiness), 620 px (phone spacing, stacked actions) and 380 px. Tested at
1440, 1024, 834, 768, 390 and 360 px wide with no horizontal scrolling.

**Accessibility**: skip link, semantic landmarks, one `h1`, logical heading order, visible focus
rings, `aria-expanded` on the menu button, `aria-current` on the active nav link, native
`<dialog>` elements with focus trapping, descriptive alt text, and `prefers-reduced-motion`
support that disables reveal animations.

**Performance**: two small files (CSS and JS), one portrait image with a `srcset` variant and
explicit dimensions, no framework, no tracking scripts. Fonts are loaded from Google Fonts with
`display=swap` and system fallbacks, so the page still reads correctly if fonts are blocked.

**SEO**: descriptive title and meta description, Open Graph and Twitter cards, canonical hook,
`Person` JSON-LD with `sameAs` links to GitHub and LinkedIn, `robots.txt`, `sitemap.xml`, and a
single-page structure with anchored sections.

**No fabrication**: every project claim is traceable to a public repository. Skills are labelled
by level rather than invented percentages. There are no testimonials, no invented employers and
no statistics.

---

## Final checklist

- [ ] Every navigation link jumps to the right section, on desktop and mobile.
- [ ] The four project repository links open the correct GitHub repositories.
- [ ] The GitHub profile and LinkedIn links open correctly.
- [ ] The WhatsApp button opens a chat with +234 706 779 6493 and a pre-filled message.
- [ ] The email link opens a message to sampotency@gmail.com.
- [x] Both "Download CV" buttons download the current PDF, and `/cv` serves it.
- [ ] The portrait loads at every screen size without distortion.
- [ ] No console errors, no broken images, no placeholder text.

Last updated: December 2026.
