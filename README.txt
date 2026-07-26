Batteries OS — Landing Page
============================

Static one-page site with GSAP animations. No build step required.

To view
-------
Just open index.html in any browser:

    xdg-open ~/Desktop/batteries-os-site/index.html
    # or drag-drop the file into Chrome / Firefox / Safari

Files
-----
index.html  ~33 KB · 580 lines · 9 sections
styles.css  ~33 KB · 933 lines · dark mode (navy + cyan + emerald)
main.js     ~8 KB  · 183 lines · GSAP + ScrollTrigger + ScrollToPlugin

GSAP loaded from CDN (jsdelivr). No npm install needed.

Sections
--------
1. Hero          — animated text + 3-mockup parallax stack
2. Problem       — 3 cards (over-provisioning / warranty / second-life)
3. Solution      — 3-layer architecture (RUL → internal state → fleet)
4. Screenshots   — 5 full-window mockups, all in pure HTML/CSS:
                     · Batteries OS Home (customer)
                     · Batteries OS Fleet View (customer)
                     · Batteries OS Pack Predict (customer)
                     · MambaRUL Studio Phase C Research (admin)
                     · Batteries OS Thermal Coupling (customer)
5. Phase C       — NMC marquee bars + LCO Run A → Run C turnaround table
6. Features      — 8 differentiators grid
7. Pricing       — 4 tiers (Starter / Fleet / Enterprise / Mfg add-on)
8. Stats         — animated counters (151 tests, 22 pages, etc.)
9. Contact       — CTA + email

Animations
----------
· Hero: staggered title reveal + 3-mockup fan-out + mouse parallax
· Sections: scroll-triggered fade-up
· Phase C: R² bars animate from 0% to final width on scroll
· Stats: numbers tween from 0 to target on scroll
· Background: navy grid + 3 colored orbs that drift on scroll
· Nav links: GSAP-smoothed scroll to section anchors

Responsive
----------
Breakpoint 1100px → mocks stack, layers collapse to vertical,
                     pricing/features go 2-col
Breakpoint  720px → all grids go 1-col, nav links hide on mobile

Customization
-------------
Brand name: search/replace "Batteries OS" in index.html (4 instances)
Palette:    edit CSS custom properties at top of styles.css
Add real screenshots: drop PNG/JPG into assets/, replace the relevant
                      .show-card div with <img src="…">

Generated 2026-05-31 by Claude as part of the Batteries OS pitch package.
