# Batteries OS — landing page

Static one-page marketing site for **Batteries OS**, the battery intelligence
platform built on [mambarul-studio](https://github.com/dikshant1103-beep/mambarul-studio).
No build step, no npm install: GSAP (ScrollTrigger + ScrollToPlugin) loads from
the jsdelivr CDN and everything else is three hand-written files.

```
xdg-open index.html      # that's the whole toolchain
```

| File | |
|---|---|
| `index.html` | 9 sections, ~580 lines |
| `styles.css` | ~930 lines, dark mode (navy + cyan + emerald) |
| `main.js` | ~180 lines of GSAP scroll choreography |

**Nine sections:** hero → problem (over-provisioning / warranty / second-life)
→ three-layer solution (RUL → internal state → fleet) → five product mockups →
Phase C results → features → pricing → animated stats → contact.

The five product screenshots are **pure HTML/CSS mockups**, not images — Home,
Fleet View, Pack Predict, MambaRUL Studio Phase C, and Thermal Coupling. Drop
real PNGs into `assets/` and swap the matching `.show-card` div when you want
the genuine article.

Responsive at 1100 px (mockups stack, layers go vertical) and 720 px (single
column). `README.txt` holds the longer per-section build notes.
