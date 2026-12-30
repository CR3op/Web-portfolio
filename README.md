# My Developer Portfolio

A multi-page personal portfolio website built in the **Sumi.Grid Manga** aesthetic — high-contrast monochrome ink panels, slanted comic gutters, halftone screening, and whole-panel pop-out hover interactions. It showcases my engineering experience, projects, technical skills, and direct contact links.

---

## Design Philosophy

The **Sumi.Grid Manga** redesign replaces the earlier Mecha HUD layout with a crisp, print-inspired monochrome manga system:

* **Dual Manga Ink Polarity:** Dark Ink default (`#131313` ground / `#FFFFFF` ink) and Light Paper mode (`#F6F5F0` ground / `#0D0D0D` ink), toggled from any page and persisted in `localStorage` (`sumi-manga-theme`).
* **Editorial Typography:** Bitter display headlines, Poppins body copy, and Spline Sans Mono metadata/labels.
* **Custom Manga Panel Layouts:** Angled triple-slash landing spread with soft brush-stroke SVG speech bubbles, slanted 6-panel project gallery, Akira-style rectangular dossier & skills panels, and a 5-panel slanted contact spread.
* **Interactive Polish:** Whole-panel pop-out hover with comic drop shadows, project category filtering, keyboard focus support, and full `prefers-reduced-motion` support.

---

## Website Structure

Four static HTML pages share a unified sticky header, footer, theme toggle, and stylesheet:

1. **`index.html` (Home)** — Triple vertical angled-stack spread with soft brush-stroke speech bubbles linking to Project Gallery, About Me, and Contact. Legacy V2.0 hashes (`#projects`, `#about`, `#experience`, `#skills`, `#contact`) automatically redirect to their matching page.
2. **`projects.html` (Project Gallery)** — Six slanted manga panels featuring custom monochrome illustrations and category filter tabs (`ALL`, `ROBOTICS`, `EDGE AI`, `SECURITY`, `ALGORITHMS`, `CLI TOOL`, `HARDWARE`).
3. **`about.html` (About Me & Skills)** — Six-panel dossier covering VecSpace AI, SARE (graphic design & software co-lead), UTRGV B.S. Computer Science, Cyberbotics Incorporated, and 300+ electronics repairs, followed by a 3-column manga Skills tier (`21` verified skills).
4. **`contact.html` (Contact & Connect)** — Five-panel slanted spread with a full-width Transmission Panel (message delivery isn't wired up yet), availability status, location/SLA, LinkedIn profile, and GitHub `@CR3op`.

---

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Home angled-stack spread |
| `projects.html` | Project Gallery with 6 slanted panels & category filters |
| `about.html` | About Me dossier & 3-column Skills section |
| `contact.html` | 5-panel Contact & Connect page |
| `tailwind-theme.js` | Shared Tailwind CDN theme configuration |
| `sumi.css` | Shared tokens, chrome styles, and page-scoped panel layouts |
| `sumi.js` | Theme toggle/persistence, legacy hash redirects, filters, hover effects, contact form status |
| `images/` | 20 monochrome manga illustrations (`prj-01..06.jpg`, `about-01..06.jpg`, `skill-01..03.jpg`, `contact-01..05.jpg`) |
| `CNAME` | Custom domain for GitHub Pages (`www.carlos-roldan.com`) |

---

## Tech Stack & Local Preview

* **Frontend:** Semantic HTML5
* **Styling:** Tailwind CSS (via CDN) + custom CSS (`sumi.css`)
* **Interactivity:** Vanilla JavaScript (`sumi.js`, zero build step)
* **Hosting:** GitHub Pages

To preview locally, serve the repository root with any static HTTP server (for example `npx serve .`) and open `http://localhost:3000`.

---

## 📄 License & Copyright

Copyright © 2026 Carlos Roldan. All rights reserved.

The source code in this repository is **not** open-source. I am sharing the code for transparency and as part of my professional portfolio to demonstrate my technical skills to recruiters and peers. 

**Unauthorized copying, distribution, or modification of any part of this repository is strictly prohibited.** You may view the code for educational purposes, but you may not use it to build your own website or redistribute it without my express written permission.
