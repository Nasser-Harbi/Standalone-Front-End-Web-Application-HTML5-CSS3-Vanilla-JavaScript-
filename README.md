Discover Jeddah

A lightweight, responsive, five-page interactive multimedia website highlighting Jeddah's cultural heritage, Red Sea waterfront, guided tour packages, and local visitor information. Built from scratch with pure HTML5, CSS3, and Vanilla JavaScript—no external frameworks, libraries, or back-end server required.

Features

5 Interconnected Semantic Pages: Clean HTML5 structure (<header>, <nav>, <main>, <section>, <footer>) with consistent navigation and active-page highlighting.

Responsive Desktop & Mobile Layout: Uses Flexbox, CSS Grid, horizontal table scrolling, and a mobile breakpoint (@media (max-width: 768px)) for smooth viewing across screen sizes.

Local Embedded Multimedia: Displays local landmark photography with descriptive alt text plus playable HTML5 <audio> and <video> clips.

4 Client-Side JavaScript Interactions:

Travel Tip Switcher (index.html): Cycles through curated local travel tips on button click without reloading.

Hover Highlight (about.html): Highlights the "Why Visit Jeddah?" section on mouse hover and resets on mouse leave.

Show / Hide Schedule (services.html): Toggles the daily tour departure schedule and updates the button label dynamically.

Booking Form Validation & Confirmation (contact.html): Combines HTML5 input validation with custom JavaScript checks, displays a confirmation alert and on-page summary, and resets the form.

Standards-Compliant Code: Validated with the W3C HTML and CSS Validators with zero errors.

Tech Stack

HTML5 — Semantic structure, tables, lists, forms, and native audio/video playback

CSS3 — Shared external stylesheet (style.css), Box Model, Flexbox, CSS Grid, and responsive media queries

JavaScript (ES6) — DOM manipulation (getElementById) and event handling (click, mouseenter, mouseleave, submit)

Project Structure

discover-jeddah/
├── index.html                          # Home page, highlights, planning steps, tip switcher
├── about.html                          # Background, hover-highlight benefits list, UNESCO quote
├── services.html                       # Tour packages comparison table, schedule toggle, 2x2 grid
├── gallery.html                        # 3-column photo gallery, HTML5 audio & video players
├── contact.html                        # Validated booking form & visitor office info
├── style.css                           # Shared external stylesheet for all pages
├── script.js                           # Shared client-side interactivity script
├── imagesalbalad.jpg                   # Local photo: Historic Al-Balad
├── imagescorniche.jpg                  # Local photo: Jeddah Corniche
├── imagesredsea.jpg                    # Local photo: Red Sea Coast
├── jeddah-audio.mp3                    # Local HTML5 audio clip
├── jeddah-video.mp4                    # Local HTML5 video clip
├── Discover_Jeddah_Project_Report.pdf  # Standalone technical project report
└── README.md                           # Project documentation


Pages Overview

Page

File

Highlights

Home

index.html

Introduction to Jeddah, Al-Balad photo, interactive travel tip switcher, 3-column Flexbox highlights, ordered trip-planning steps, and Visit Saudi link.

About

about.html

Website overview, Jeddah Corniche photo, interactive hover-highlight list, heritage blockquote, and UNESCO World Heritage link.

Tours

services.html

4-package tour comparison table (in SAR), interactive Show/Hide daily schedule box, and a 2x2 CSS Grid of included services.

Gallery

gallery.html

3-column Flexbox landmark gallery paired with local playable <audio controls> and <video controls> players.

Contact

contact.html

Tour booking and inquiry form with text, email, dropdown, radio buttons, textarea, HTML5/JS validation, and office contact details.

Getting Started

No installation or build tools are required.

Clone or download the repository:

git clone https://github.com/<your-username>/discover-jeddah.git
cd discover-jeddah


Open the site:
Double-click index.html to launch it directly in any modern web browser (Chrome, Edge, Firefox, or Safari), or serve it with the VS Code Live Server extension.

Testing & Validation

Cross-Browser Testing: Verified across two desktop browsers covering navigation, links, typography, images, tables, lists, form validation, audio/video playback, and all four JavaScript interactions — All Passed.

Responsive Testing: Verified at mobile screen widths (<= 768px) using browser Developer Tools — Passed.

Code Validation: All five HTML files and style.css passed the official W3C HTML Validator and W3C CSS Validator with 0 errors.

Roadmap / Future Improvements

Compress jeddah-video.mp4 into a smaller web-optimized clip for faster loading and lighter repository size.

Add an Arabic / English language toggle.

Add client-side filtering and price sorting on services.html.

Connect the booking form on contact.html to a back-end API for saving reservations.
