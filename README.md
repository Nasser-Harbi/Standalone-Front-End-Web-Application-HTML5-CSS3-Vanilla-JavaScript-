# Discover Jeddah — Interactive Multimedia Tourism Website

A responsive, multi-page static website showcasing **Jeddah, Saudi Arabia** — featuring Historic Al-Balad, the Jeddah Corniche, and the Red Sea coastline. Built with pure **HTML5**, **CSS3**, and **vanilla JavaScript**, with zero external frameworks or backend dependencies.

---

## Features

- **5 Interconnected Semantic Pages:** Consistent `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` structure with active-page navigation and Back-to-Top links.
- **Responsive Design:** Shared external stylesheet (`style.css`) using Flexbox, CSS Grid, and a mobile breakpoint (`@media (max-width: 768px)`) that stacks layouts vertically and enables horizontal scrolling for data tables.
- **Embedded Local Multimedia:** Local JPEG landmark photography with descriptive `alt` text, plus native HTML5 `<audio>` and `<video>` players with playback controls.
- **4 Client-Side JavaScript Interactions:**
  1. **Travel Tip Switcher (`index.html`):** Cycles through local Jeddah travel tips on button click without reloading the page.
  2. **Section Hover Highlight (`about.html`):** Dynamically highlights the "Why Visit Jeddah?" section on mouse hover (`mouseenter` / `mouseleave`).
  3. **Show / Hide Tour Schedule (`services.html`):** Toggles the daily departure schedule visibility and updates the button label.
  4. **Booking Form Validation & Confirmation (`contact.html`):** Combines HTML5 form validation with custom JavaScript checks, browser alert confirmation, on-page status output, and automatic form reset.

---

## Tech Stack

- **HTML5** — Semantic structure, tables, lists, forms, and native audio/video elements
- **CSS3** — External stylesheet, Box Model, Flexbox, CSS Grid, and responsive media queries
- **JavaScript (ES6)** — DOM manipulation (`getElementById`) and event listeners (`click`, `mouseenter`, `mouseleave`, `submit`)

---

## Project Structure

```text
discover-jeddah/
├── index.html          # Home page: overview, travel tip switcher, top places, planning steps
├── about.html          # About page: site overview, hover-highlight list, UNESCO quote & link
├── services.html       # Tours page: pricing table, show/hide schedule, 2x2 inclusions grid
├── gallery.html        # Gallery page: 3-column photo gallery, MP3 audio & MP4 video players
├── contact.html        # Contact page: validated booking form and office contact details
├── style.css           # Shared external stylesheet for all pages
├── script.js           # Shared external JavaScript handling all 4 interactive features
├── imagesalbalad.jpg   # Historic Al-Balad landmark photo
├── imagescorniche.jpg  # Jeddah Corniche waterfront photo
├── imagesredsea.jpg    # Red Sea coastline photo
├── jeddah-audio.mp3    # Local audio clip
└── jeddah-video.mp4    # Local video clip
```

---

## Getting Started

No build tools, package managers, or server setup are required.

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Nasser-Harbi/discover-jeddah.git](https://github.com/Nasser-Harbi/discover-jeddah.git)
   ```
2. **Navigate into the folder:**
   ```bash
   cd discover-jeddah
   ```
3. **Open the site:**
   Double-click `index.html` to launch it directly in any modern web browser (Chrome, Edge, Firefox, or Safari).

---

## Testing & Validation

- **Cross-Browser & Responsive Testing:** Verified across multiple desktop browsers and mobile viewports (`<= 768px`) — all navigation links, layouts, media players, form checks, and JavaScript interactions **Pass**.
- **W3C Code Validation:** All 5 HTML files checked via the [W3C Markup Validation Service](https://validator.w3.org/) and `style.css` checked via the [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/) — **0 Errors / Pass**.

---

## Future Improvements

- Compress the local MP4 video file for faster cloning and web loading.
- Add an Arabic / English language toggle for bilingual visitors.
- Add client-side filtering and price sorting on the Tours comparison table.
- Connect the booking form to a backend service to store inquiries and send confirmation emails.
