# Praneet K — Interactive Pixel-Studio Portfolio

A multi-page personal portfolio for **Praneet K** (`praneet-44`), Full Stack Developer and B.Sc. Information Technology student in Coimbatore, built with semantic HTML, CSS, and vanilla JavaScript.

**Live Website:** [https://praneet-44.github.io/Praneet_portfolio/](https://praneet-44.github.io/Praneet_portfolio/)

---

## Features

- **Pre-Intro Curtain & Character Drop:** Animated `PRANEET K` wordmark reveal with resume highlights, a dropping/waving pixel sprite, a dark curtain transition, `Skip Intro` (`Esc`) control, and `prefers-reduced-motion` support.
- **Interactive Pixel Studio Room (`index.html`):**
  - Rendered on a `360×210` virtual pixel-art `<canvas>` grid with drifting sunset clouds, city skyline, blinking laptop UI, coffee steam, animated arcade cabinet, and a live IST (`Asia/Kolkata`) wall clock with an instant hover/focus time-and-date popup.
  - **Scroll & PC-Click Zoom-to-Window:** Scrolling down or clicking the desk laptop smoothly zooms into the studio window to reveal the **Selected Work** showcase.
  - **Interactive Room Hotspots:** Clicking the **Laptop** opens Selected Work, **Notepad** opens `skills.html`, **Photo Frame** opens `about.html`, and **Arcade Cabinet** opens `contact.html`.
- **2D Roaming Pixel Character:** Autonomous pixel-art character with blink, 4-frame walk, and wave animations, restricted to the left floor area on the home studio to stay clear of the desk, with contextual speech bubbles across pages.
- **Multi-Page Portfolio Sections:**
  - **Work (`work.html`):** Front-End Development Internship at Live Stream Technologies (`05/2026`) and 5 projects with screenshots, descriptions, and interactive tech-stack filters.
  - **Skills (`skills.html`):** Grouped chips for Programming Languages, Web Technologies, Databases, Testing, Tools & Platforms, Soft Skills, and Languages.
  - **About (`about.html`):** Polaroid-framed portraits (with pixel portrait fallback), objective statement, summary stats (`5` projects, `8` certifications & training, `1` research paper), education, certifications with scores, conference publication, and event participation.
  - **Contact (`contact.html`):** Direct email, phone, Coimbatore location, GitHub/LinkedIn links, downloadable `resume.pdf`, and a validated contact form with honeypot spam protection.
  - **Custom 404 (`404.html`):** Friendly not-found page linking back to the studio.
- **SEO & Accessibility:** Unique page titles and meta descriptions, canonical links, Open Graph and Twitter Card tags, `Person` + `WebSite` JSON-LD structured data, `robots.txt`, `sitemap.xml`, keyboard-accessible hotspots, and responsive mobile navigation (`< 760px`).

---

## Technology Stack

- **Markup & Styling:** HTML5, CSS3 (custom properties, responsive grid/flex layouts, glassmorphism)
- **Scripting & Graphics:** Vanilla JavaScript (ES6+), HTML5 `<canvas>` (`imageSmoothingEnabled = false` pixel rendering), inline crisp-edge SVG icons
- **Typography:** Google Fonts (`Plus Jakarta Sans`, `Space Grotesk`, `JetBrains Mono`, `Silkscreen`)
- **Hosting & SEO:** GitHub Pages / Vercel static hosting (`vercel.json`), `robots.txt`, `sitemap.xml`, Schema.org JSON-LD

---

## Project Structure

```text
pixel-portfolio/
├── index.html
├── work.html
├── skills.html
├── about.html
├── contact.html
├── 404.html
├── README.md
├── LICENSE
├── .gitignore
├── robots.txt
├── sitemap.xml
├── vercel.json
├── googlec8533266a9bff8ba.html
├── resume.pdf
├── css/
│   └── styles.css
├── js/
│   ├── content.js
│   ├── main.js
│   ├── intro.js
│   ├── room.js
│   └── character.js
└── assets/
    ├── icons/
    │   ├── favicon.svg
    │   └── pixel-portrait.svg
    └── images/
        ├── praneet-portrait.jpg
        ├── praneet-studio.jpg
        ├── ecom.png
        ├── bus.png
        └── projects/
            ├── attendance.png
            ├── wedding.png
            └── personal-portfolio.png
```

---

## Local Setup

This is a static website with zero build steps or package dependencies.

1. Clone the repository:
   ```bash
   git clone https://github.com/Praneet-44/Praneet_portfolio.git
   cd Praneet_portfolio
   ```
2. Serve the root folder with any static HTTP server (for example, VS Code Live Server, `npx serve .`, or `python -m http.server 8080`) and open `http://localhost:8080` in your browser.
3. To update portfolio projects, images, skills, or credentials without editing layout code, edit `js/content.js`.

---

## Deployment

- **GitHub Pages:** Deployed from the `main` branch (`/ (root)`) at `https://praneet-44.github.io/Praneet_portfolio/`.
- **Vercel:** Ready to import directly from GitHub with Framework Preset `Other` (no build command, root output `.`). `vercel.json` configures security headers and immutable caching under `/assets/`.

---

## License

Released under the [MIT License](LICENSE).
