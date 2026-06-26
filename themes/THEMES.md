# Portfolio Theme Briefs

AI-readable generation briefs for every theme variant of Malek Abdelrahman's
portfolio. Each brief is **self-contained**: paste any single section into an AI
along with the *Shared structure* preamble below and it can regenerate that exact
look as a `themes/<name>/` folder.

The live site at the repository root currently uses the **Aurora** design
(documented last). Every folder under `themes/` is a complete, standalone
alternative built on the same HTML content.

---

## Shared structure (applies to every theme)

All themes render the **same HTML content** — only `css/styles.css`, the fonts,
and the `<body>` attributes change. A theme folder always contains:

```
themes/<name>/
  index.html        # baseline content; <head> fonts + <body> class differ per theme
  css/styles.css    # the only file that defines the look
  js/scripts.js     # universal script (a few themes ship a custom variant)
```

**Conventions**
- `<body class="theme-<name>">` plus one of:
  - `data-particle="r,g,b"` → enables the particle canvas in that RGB colour (dark themes).
  - `data-tilt="off"` → disables the 3D card-tilt effect (most light/flat themes).
- Shared profile image is referenced as `../../images/profile-photo.PNG`.
- Google Fonts + Font Awesome 6.5.1 loaded in `<head>`; no other dependencies.
- Pages keep Google Analytics + a `formsubmit.co` contact form action.

**Sections, in order:** Navbar → Hero (greeting, name, typing role, description,
CTAs, profile frame with orb + 3 floating chips) → About (`about-lead`, copy,
`about-highlights` grid, terminal window with `about.json`) → Vision
(`vision-lead`, two `vision-pillar`s "The Engineer" / "The Builder", a 3-step
`growth-strip` Learn → Apply → Build) → Experience (single `timeline-item`) →
Projects (one `.featured` graduation project, then a `subsection-title` and a
3×2 `projects-grid`; **first grid card combines both Voice-Over client sites**
salmahassanvoice.com + nohayounis.github.io via `.vo-links` / `.project-live-link`)
→ Skills (4 `skill-category` cards with animated `skill-fill` bars) → Education
(`edu-grid` of 4 cards + `courses-section` chips) → Activities (4
`activity-card-full`) → Contact (links + form) → Footer.

**Universal `js/scripts.js` behaviors:** feature-detected particle canvas (reads
`body[data-particle]`), cursor glow (if `#cursorGlow` present), navbar scroll +
scroll-progress bar + active-link spy, mobile nav overlay, rotating typing effect,
`IntersectionObserver` scroll-reveal, animated skill bars, smooth anchor scroll,
async contact-form handler, and 3D card tilt (unless `data-tilt="off"`).

**Required CSS class coverage (every theme styles all of these):**
`.container .section .scroll-progress .navbar .nav-logo .nav-link .nav-toggle
.nav-overlay .hero .hero-content .hero-greeting .hero-name .name-highlight
.typing-container .typing-cursor .btn .btn-primary .btn-outline .profile-frame
.profile-orb .profile-image-wrapper .float-chip .section-header .section-tag
.section-title .section-line .about-content .about-lead .about-highlights
.highlight-item .terminal-window .terminal-header .terminal-body .vision-lead
.vision-pillar .pillar-icon .growth-strip .growth-step .growth-num .timeline
.timeline-item .timeline-marker .timeline-content .timeline-date .detail-tag .tag
.project-card .project-glow .project-icon .project-badge .project-title
.project-label .project-tech .subsection-title .projects-grid .vo-links
.project-live-link .skills-grid .skill-category .skill-bar .skill-fill .edu-grid
.edu-card .courses-section .course-chip .activities-list .activity-card-full
.activity-icon .contact-content .contact-link-item .contact-form-wrapper
.form-group .footer .footer-logo .footer-socials .scroll-reveal .reveal-up`
plus responsive breakpoints at 992px, 768px, 480px.

**Brief schema:** Folder · Light/Dark · Personality · Mood/keywords · Palette ·
Typography · Layout & components · Signature effects · Generation prompt.

---

## 1. Classic — Premium Dark (Cyan + Violet)

- **Folder:** `themes/classic/` · **Dark** · `data-particle="0,212,255"`
- **Personality:** The recovered original portfolio look — sleek startup/dev dark mode.
- **Mood:** sleek, technical, glassy, confident, neon-edged.
- **Palette:** bg `#0a0a0f`, bg-2 `#0e0e17`, glass surfaces `rgba(255,255,255,.03–.05)`, text `#f2f4f8` / soft `#aab1c4`, **cyan `#00d4ff`**, **violet `#7c3aed`**; signature gradient `linear-gradient(135deg,#00d4ff,#7c3aed)`.
- **Typography:** Inter (display + body), JetBrains Mono (logo, tags, code).
- **Layout & components:** transparent navbar that turns to blur-glass on scroll; glass cards with `1px` light borders and `20px` radius; sticky `about.json` terminal; radial cyan/violet glows fixed behind content.
- **Signature effects:** mouse-reactive particle network + cursor glow; morphing profile orb; floating chips; project hover glow; glowing skill bars; pulse dot on timeline; 3D tilt enabled.
- **Generation prompt:** *Build a premium dark developer-portfolio theme on near-black `#0a0a0f` with glassmorphic cards (subtle white borders, 20px radius), a cyan `#00d4ff`→violet `#7c3aed` gradient for highlights/buttons/skill bars, Inter + JetBrains Mono type, a fixed mouse-reactive particle network and cursor glow, a morphing gradient orb behind the portrait with floating glass chips, and smooth hover lifts with a soft cyan glow.*

## 2. Code Editor — IDE / VS Code "Light+"

- **Folder:** `themes/ide/` · **Light** · `data-tilt="off"`
- **Personality:** A working programmer's IDE rendered as a portfolio.
- **Mood:** clean, literal, syntax-highlighted, IDE chrome, monospace.
- **Palette:** bg `#ffffff`, chrome `#f8f8f8`, lines `#e5e5e5`/`#d4d4d4`, ink `#1e1e1e`; VS Code Light+ tokens — keyword `#af00db`, function `#795e26`, string `#a31515`, number `#098658`, type `#267f99`, variable `#0070c1`, comment `#008000`, accent blue `#007acc`.
- **Typography:** JetBrains Mono (display/UI), Inter (body fallback).
- **Layout & components:** menu-bar navbar with `#`-prefixed tab links and an active underline; hero rendered as a code panel with a gutter line-number column, `// comment` greeting, `const role = "…"` typing line; profile shown as a `profile.png` editor tab; section titles read `function Title()`; cards are flat white with thin borders and left accent bars.
- **Signature effects:** blinking caret, build-bar/tab highlights, syntax-colored hero, hover border-glow; no tilt, no particles.
- **Generation prompt:** *Build a light VS Code "Light+" IDE portfolio theme: white editor surfaces, thin grey borders, JetBrains Mono everywhere, and authentic syntax-token colors (keyword purple `#af00db`, string red `#a31515`, type teal `#267f99`, accent blue `#007acc`). Style the navbar as an editor tab/menu bar with `#` links, the hero as a code panel with a line-number gutter and a `const role = "…"` blinking-caret typing effect, section titles as `function Name()`, and the portrait as a `profile.png` file tab.*

## 3. Matrix — Code Rain

- **Folder:** `themes/matrix/` · **Dark** · `data-tilt="off"` (custom rain canvas)
- **Personality:** Phosphor terminal swallowed by falling green glyphs.
- **Mood:** hacker, cyber, kinetic, CRT, glitchy.
- **Palette:** bg `#000600`, surfaces `rgba(0,255,102,.04–.07)`, text `#c8ffd4`/soft `#6fdc8c`, **green `#00ff66`**, teal `#00e5c0`, amber `#aaff00`.
- **Typography:** Share Tech Mono (display), JetBrains Mono (body).
- **Layout & components:** flat bordered cards with green hairline borders and tiny radius; terminal-style prompts (`$`, `>`); portrait tinted/hue-shifted green with a luminosity blend that clears on hover.
- **Signature effects:** **custom `scripts.js`** draws a Matrix "code rain" of falling katakana/hex glyphs on `#particleCanvas` (replaces the particle network); CRT scanline overlay; glitch animation on hero/section titles on hover; neon green glows. Respects `prefers-reduced-motion`.
- **Generation prompt:** *Build a dark "Matrix code rain" portfolio theme on `#000600` with phosphor green `#00ff66` (teal `#00e5c0` + amber `#aaff00` accents), Share Tech Mono + JetBrains Mono. Write a custom canvas script that animates columns of falling katakana/hex glyphs with bright leading characters, add a CRT scanline overlay, terminal `$`/`>` prompt prefixes, neon text-glow, and a glitch hover on headings. Gate motion behind prefers-reduced-motion.*

## 4. Liquid — Flowing Gradient

- **Folder:** `themes/liquid/` · **Light** · `data-tilt="off"` (custom magnetic-button script)
- **Personality:** Soft, alive, fluid pastel gradient product page.
- **Mood:** vibrant, playful, organic, glassy, modern.
- **Palette:** bg `#f6f4ff`, glass surfaces `rgba(255,255,255,.65–.85)`; **violet `#7c5cff`**, **pink `#ff5c97`**, teal `#2dd4bf`, amber `#ffb443`; gradient `linear-gradient(120deg,#7c5cff,#ff5c97,#ffb443)`.
- **Typography:** Sora (display), Inter (body).
- **Layout & components:** floating pill navbar; frosted blur cards with large `28px` radius; gradient-text name; gradient icon tiles.
- **Signature effects:** animated multi-blob **mesh-gradient background** (`body::before` keyframes); morphing liquid **blob** behind the portrait; animated gradient text + gradient scroll/skill bars; **magnetic buttons** (custom JS attracts `.btn` toward the cursor). Reduced-motion safe.
- **Generation prompt:** *Build a light "liquid gradient" portfolio theme on `#f6f4ff` with frosted-glass cards (28px radius, blur) and a violet→pink→amber gradient (`#7c5cff`,`#ff5c97`,`#ffb443`), Sora + Inter. Animate a flowing multi-radial mesh-gradient background, a morphing organic blob behind the portrait, gradient/animated text, and add magnetic buttons that lean toward the cursor via a small script. Honor prefers-reduced-motion.*

## 5. Blueprint — Engineering Schematic

- **Folder:** `themes/blueprint/` · **Light** · `data-tilt="off"`
- **Personality:** Drafting-paper technical blueprint of an engineer.
- **Mood:** precise, technical, measured, architectural.
- **Palette:** paper bg `#eef3f8`/`#f7fafc`, blue grid lines `rgba(31,78,140,.10–.18)`, ink `#11243d`; **blueprint blue `#1f4e8c`**, cyan `#0aa2c0`, annotation red `#c0392b`.
- **Typography:** Inter (display/body), JetBrains Mono (technical labels).
- **Layout & components:** fixed **fine+coarse grid** background (24px + 120px); thin `1.5px` blue-bordered cards, small radius; portrait framed like a drawing with `FIG. 1 — M. ABDELRAHMAN` caption, dashed inner frame, dimension-tick greeting line; section underlines have end-ticks; list bullets are rotated squares.
- **Signature effects:** draw-in (`scaleX`) section lines, dimension/tick marks, blueprint grid; flat, no particles/tilt.
- **Generation prompt:** *Build a light "engineering blueprint" portfolio theme on drafting-paper `#eef3f8` with a fixed fine+coarse blue grid, navy ink `#11243d`, blueprint blue `#1f4e8c`, cyan `#0aa2c0`, and red `#c0392b` annotations; Inter + JetBrains Mono labels. Use thin 1.5px blue-bordered cards, dimension/tick-marked section lines that draw in, a portrait framed like a titled drawing (`FIG. 1`), and monospace technical captions. No particles or tilt.*

## 6. Holographic — Iridescent Foil

- **Folder:** `themes/holo/` · **Dark** · `data-particle="180,140,255"` (tilt ON for glare)
- **Personality:** Holographic trading-card foil that shifts as you move.
- **Mood:** futuristic, iridescent, premium, shimmering.
- **Palette:** bg `#0a0612`/`#100a1e`, glass surfaces; holo stops pink `#ff6ec7`, violet `#8a5cff`, cyan `#4ad9ff`, mint `#66ffc2`; accent `#b48cff`; conic/linear holo gradient across all four.
- **Typography:** Space Grotesk (display), Inter (body), JetBrains Mono (labels).
- **Layout & components:** glass cards `20px` radius with gradient-foil portrait border and holo logo/section accents.
- **Signature effects:** slowly **spinning conic iridescent backdrop** (`body::before`); animated holographic gradient text/skill bars/scroll bar; **foil glare sweep** on cards combined with the universal 3D tilt; particle network in lilac; cursor glow. Reduced-motion safe.
- **Generation prompt:** *Build a dark "holographic foil" portfolio theme on `#0a0612` with glassmorphic cards and a four-stop iridescent gradient (pink `#ff6ec7`, violet `#8a5cff`, cyan `#4ad9ff`, mint `#66ffc2`); Space Grotesk + Inter. Add a slowly spinning conic iridescent background, animated holographic gradient text and bars, a gradient-foil border around the portrait, and a moving glare highlight on cards layered over 3D tilt. Keep a lilac particle field and honor prefers-reduced-motion.*

---

## 7. Editorial — Luxury Magazine

- **Folder:** `themes/editorial/` · **Light** · `data-tilt="off"`
- **Personality:** High-end print magazine / fashion editorial.
- **Mood:** elegant, serif, airy, refined, timeless.
- **Palette:** ivory `#f7f3ec`/`#f1ebe0`, surface `#fffdf8`, ink `#1b1b1b`/soft `#4a463f`, rule lines `#ddd5c6`; **burgundy `#7b2d3b`**, **gold `#b8860b`**.
- **Typography:** Playfair Display (display serif), Inter (body), JetBrains Mono (small labels).
- **Layout & components:** generous whitespace, thin rules, drop-cap-ish leads, restrained bordered cards; no particles/cursor/tilt.
- **Signature effects:** serif elegance, gold/burgundy hairline accents, gentle reveals.
- **Generation prompt:** *Build a light editorial-magazine portfolio theme on ivory `#f7f3ec` with Playfair Display headlines + Inter body, ink black text, and burgundy `#7b2d3b` + gold `#b8860b` accents. Favor whitespace, thin rule lines, refined bordered cards, and quiet fade reveals. No particles, glow, or tilt.*

## 8. Swiss — International Minimal

- **Folder:** `themes/swiss/` · **Light** · `data-tilt="off"`
- **Personality:** Swiss/International Typographic Style grid system.
- **Mood:** confident, structured, minimal, high-contrast.
- **Palette:** white `#ffffff`/`#f4f4f4`, ink `#0a0a0a`, hairline `#e2e2e2`, strong black rules; **cobalt `#0047ff`** accent.
- **Typography:** Archivo (heavy display), Inter (body), JetBrains Mono (labels).
- **Layout & components:** strict grid, big bold headings, black dividing rules, cobalt highlights, flat cards; wide `1280px` measure.
- **Signature effects:** grid-driven layout, oversized type, minimal motion.
- **Generation prompt:** *Build a light Swiss-minimal portfolio theme: pure white, black ink `#0a0a0f`, a single cobalt `#0047ff` accent, heavy Archivo headings + Inter body. Use a strict grid, large bold type, thin and bold black rules, flat bordered cards, and restrained motion. No particles or tilt.*

## 9. Brutalist — Neo-Brutalist

- **Folder:** `themes/brutalist/` · **Light** · `data-tilt="off"`
- **Personality:** Raw web-brutalism with hard offset shadows.
- **Mood:** loud, blocky, playful, high-energy.
- **Palette:** paper `#fafaf5`/`#f0eee4`, surface white, ink `#111`; **lime `#c5ff00`**, cobalt `#2b4cff`, pink `#ff5da2`, orange `#ff7a18`; hard shadows `6px 6px 0 #111`.
- **Typography:** Archivo / Space Grotesk (display), Space Grotesk (body), Space Mono (mono).
- **Layout & components:** thick `#111` borders, hard non-blurred drop shadows, chunky buttons, color-blocked badges; snappy `0.15s` transitions.
- **Signature effects:** offset hard shadows shift on hover; bold primary color blocks.
- **Generation prompt:** *Build a light neo-brutalist portfolio theme on paper `#fafaf5` with thick black `#111` borders, hard offset shadows (`6px 6px 0`), and bold accents lime `#c5ff00`, cobalt `#2b4cff`, pink `#ff5da2`, orange `#ff7a18`. Use Archivo/Space Grotesk + Space Mono, chunky buttons and badges, and snappy shadow-shift hovers. No blur, particles, or tilt.*

## 10. Clay — Soft Pastel Neumorphism

- **Folder:** `themes/clay/` · **Light** · `data-tilt="off"`
- **Personality:** Soft puffy clay / neumorphic UI.
- **Mood:** friendly, soft, pastel, tactile, rounded.
- **Palette:** lavender `#ede9f7`/`#f3e9ef`, surface `#f4f1fb`, ink `#3a3550`; **violet `#8b7cf6`**, mint `#4fd1c5`, peach `#ff9a8b`, pink `#f78fb3`.
- **Typography:** Quicksand (display), Poppins (body).
- **Layout & components:** dual-shadow neumorphism (raised `--shadow-out` + inset `--shadow-in`), large `26px` radius, pill navbar; bouncy `cubic-bezier(.34,1.56,.64,1)` transitions.
- **Signature effects:** soft extrude/inset shadows, springy hover lifts.
- **Generation prompt:** *Build a light neumorphic "soft clay" portfolio theme on pastel lavender `#ede9f7` with violet `#8b7cf6`, mint `#4fd1c5`, peach `#ff9a8b`, pink `#f78fb3`; Quicksand + Poppins. Use dual raised/inset soft shadows, 26px radii, a floating pill navbar, and springy bouncing hovers. No particles or tilt.*

## 11. Terminal — Retro CRT

- **Folder:** `themes/terminal/` · **Dark** · `data-particle="57,255,20"`
- **Personality:** Retro green-phosphor command line.
- **Mood:** nostalgic, cyber, monospaced, glowing.
- **Palette:** near-black `#0b0f0b`, text `#c8ffc0`; **phosphor green `#39ff14`** (+ dim `#1f8a12`), amber accents.
- **Typography:** JetBrains Mono + Share Tech Mono (everything monospace).
- **Layout & components:** sharp (near-zero radius) bordered cards with left accent bars; prompts everywhere (`> `, `$ `, `# `, `~/`, `0x`); grid + scanline background.
- **Signature effects:** green glow text-shadow, CRT scanline overlay, green particle field, blinking cursor.
- **Generation prompt:** *Build a dark retro-terminal portfolio theme on `#0b0f0b` with phosphor green `#39ff14` text/glow (dim `#1f8a12`, amber accents), all-monospace JetBrains Mono + Share Tech Mono. Add prompt prefixes (`$`,`>`,`#`,`~/`), sharp bordered cards with green glow, a faint grid + CRT scanline background, and a green particle field.*

## 12. Sunset — Warm Espresso Glow

- **Folder:** `themes/sunset/` · **Dark** · `data-particle="255,122,89"`
- **Personality:** Warm dusk gradient over dark espresso glass.
- **Mood:** warm, cozy, glowing, premium.
- **Palette:** espresso `#1a1210`/`#211714`, glass surfaces, text `#f6e9e2`; **coral `#ff6b5e`**, **amber `#ffa630`**, rose `#ff5e8a`; gradients across coral→amber and rose→coral→amber.
- **Typography:** Space Grotesk (display), Inter (body), JetBrains Mono (labels).
- **Layout & components:** glassy blurred warm cards, large radius, warm hairline borders; coral/amber gradient buttons and bars.
- **Signature effects:** warm coral particle field, soft glows, gradient text, 3D tilt.
- **Generation prompt:** *Build a dark warm "sunset" portfolio theme on espresso `#1a1210` with glassmorphic warm cards and coral `#ff6b5e`/amber `#ffa630`/rose `#ff5e8a` gradients; Space Grotesk + Inter. Add a warm coral particle field, soft glows, gradient text and skill bars, and gentle 3D tilt.*

## 13. Frost — Arctic Glassmorphism

- **Folder:** `themes/frost/` · **Light** · `data-tilt="off"`
- **Personality:** Cool, airy frosted-glass interface.
- **Mood:** crisp, calm, glassy, cool-toned.
- **Palette:** icy `#eef4fb`/`#e6f1f4`, translucent white surfaces, ink `#15324a`; **sky `#2b8fd6`**, **teal `#16b8a6`**, indigo `#5b6ee8`; sky→teal gradient.
- **Typography:** Sora (display), Inter (body), JetBrains Mono (labels).
- **Layout & components:** heavy `blur(16px)` frosted cards, `20px` radius, soft cool shadows, floating navbar.
- **Signature effects:** frosted translucency, cool mesh tint, gentle lifts; no particles/tilt.
- **Generation prompt:** *Build a light arctic-glassmorphism portfolio theme on icy `#eef4fb` with heavily frosted translucent white cards (blur 16px, 20px radius), ink `#15324a`, and sky `#2b8fd6`/teal `#16b8a6` accents; Sora + Inter. Add a soft cool mesh tint and gentle hover lifts. No particles or tilt.*

## 14. Synthwave — Midnight 80s Neon

- **Folder:** `themes/synthwave/` · **Dark** · `data-particle="255,42,189"`
- **Personality:** 1980s retro-futuristic neon grid horizon.
- **Mood:** retro, neon, electric, nostalgic-future.
- **Palette:** deep indigo `#0d0221`/`#160a33`, text `#eae0ff`; **neon pink `#ff2abd`**, **cyan `#05d9e8`**, purple `#b14aed`, yellow `#f9f871`; pink→purple→cyan gradient.
- **Typography:** Orbitron (display), Inter (body), JetBrains Mono (labels).
- **Typography note:** wide-tracked Orbitron headers for the retro-tech feel.
- **Layout & components:** neon-bordered glass cards, glowing pink/cyan accents, perspective grid-horizon motif.
- **Signature effects:** dual pink/cyan neon glows, glowing gradient text/bars, pink particle field, tilt.
- **Generation prompt:** *Build a dark 80s synthwave portfolio theme on indigo `#0d0221` with neon pink `#ff2abd` + cyan `#05d9e8` (purple `#b14aed`, yellow `#f9f871`) and a perspective grid-horizon motif; Orbitron headers + Inter body. Add dual neon glows, glowing gradient text/bars, and a pink particle field with 3D tilt.*

## 15. Bauhaus — Geometric Primaries

- **Folder:** `themes/bauhaus/` · **Light** · `data-tilt="off"`
- **Personality:** Bauhaus/Memphis geometric poster.
- **Mood:** bold, primary, geometric, art-school.
- **Palette:** warm paper `#f5f1e6`/`#efe9d8`, surface white, ink `#1a1a1a`; **red `#e63946`**, **blue `#1d4ed8`**, **yellow `#f4c20d`**, teal `#0f9d8f`; black rules.
- **Typography:** Archivo (display), Space Grotesk (body).
- **Layout & components:** bold black borders, primary color blocks, circles/triangles/quarter-arcs as decoration, flat cards.
- **Signature effects:** geometric shape accents, primary color blocking; minimal motion.
- **Generation prompt:** *Build a light Bauhaus/Memphis portfolio theme on warm paper `#f5f1e6` with black `#1a1a1a` rules and primary red `#e63946`, blue `#1d4ed8`, yellow `#f4c20d` (+ teal `#0f9d8f`); Archivo + Space Grotesk. Decorate with circles, triangles, and quarter-arcs, use bold black-bordered flat cards and color blocking. No particles or tilt.*

## 16. Botanical — Organic Earthy

- **Folder:** `themes/botanical/` · **Light** · `data-tilt="off"`
- **Personality:** Calm earthy botanical / herbarium.
- **Mood:** natural, organic, warm, grounded.
- **Palette:** cream `#f3eee1`, ink `#2b3326`; **forest `#3f6b4c`**, gold `#c9a14a`, plus terracotta/olive accents.
- **Typography:** Fraunces (display serif, optical), Inter (body).
- **Layout & components:** rounded cards with top/left forest accents, leaf iconography (`\f06c` leaf glyphs as bullets, watermark, section ornaments), pill tags.
- **Signature effects:** leaf motifs, italic serif highlight, organic rounded forms; gentle reveals.
- **Generation prompt:** *Build a light botanical portfolio theme on cream `#f3eee1` with forest green `#3f6b4c` and gold `#c9a14a` (terracotta/olive accents); Fraunces serif + Inter. Use leaf glyph bullets and ornaments, a faint leaf watermark in the hero, rounded cards with forest accent borders, pill tags, and an italic serif name highlight. No particles or tilt.*

## 17. Noir — Mono Monochrome

- **Folder:** `themes/noir/` · **Light** · `data-tilt="off"`
- **Personality:** Pure black-and-white editorial minimalism.
- **Mood:** stark, sophisticated, high-contrast, typographic.
- **Palette:** white `#ffffff`, ink/accent black `#0a0a0a`, greys for soft text/lines — strictly monochrome.
- **Typography:** Archivo (heavy display), Inter (body), JetBrains Mono (labels).
- **Layout & components:** black-on-white, heavy display weights, thin grey rules, flat bordered cards; accents are black, not colored.
- **Signature effects:** typographic contrast, underline/marker hovers; no color, particles, or tilt.
- **Generation prompt:** *Build a strictly monochrome "noir" portfolio theme: white background, black `#0a0a0f` ink and accents, grey hairlines, heavy Archivo display + Inter body. Rely on typographic scale and contrast, thin rules, and flat bordered cards with black underline/marker hovers. No color, particles, or tilt.*

## 18. Luxe — Royal Gold

- **Folder:** `themes/luxe/` · **Dark** · `data-particle="212,175,55"`
- **Personality:** Black-tie luxury with gold leaf.
- **Mood:** opulent, refined, dramatic, premium.
- **Palette:** deep black `#0c0c0d`/`#131214`, surfaces, text `#f3ecde`; **gold `#d4af37`** (bright `#f0d77b`, deep `#9a7b25`); gold-on-black gradient.
- **Typography:** Cormorant Garamond (display serif), Inter (body), JetBrains Mono (labels).
- **Layout & components:** gold hairline borders, serif display, gold gradient text/dividers, generous spacing; slow `0.45s` luxe transitions.
- **Signature effects:** gold particle field, shimmering gold gradients, elegant slow reveals, 3D tilt.
- **Generation prompt:** *Build a dark "royal luxe" portfolio theme on black `#0c0c0d` with gold `#d4af37` (bright `#f0d77b`, deep `#9a7b25`) accents and Cormorant Garamond serif + Inter. Use gold hairline borders, shimmering gold gradient text and dividers, generous spacing, a gold particle field, slow elegant reveals, and subtle 3D tilt.*

## 19. Code Studio — Dynamic IDE (evolves "ide")

- **Folder:** `themes/studio/` · **Light** · `data-tilt="off"`
- **Personality:** A polished, *animated* take on the IDE theme with a fixed, correct editor-window portrait.
- **Mood:** clean, kinetic, syntax-highlighted, modern dev-tool.
- **Palette:** bg `#fbfbfd`/`#f3f5f9`, chrome `#f6f8fb`, lines `#e6e9f0`/`#d3d8e4`, ink `#1b1f2a`; tokens keyword `#9b2bd6`, function `#b0750a`, string `#c0392b`, number `#0a9e6e`, type `#1d8aa6`, variable `#2563eb`, comment `#16a34a`; accent `#2563eb`; tri-stop gradient `linear-gradient(120deg,#2563eb,#06b6d4,#9b2bd6)`.
- **Typography:** JetBrains Mono (display/UI), Inter (body).
- **Layout & components:** tab-bar navbar with `#` links + sliding gradient underline; hero is a code panel with a line-number gutter and `const role = "…"` typing line; **portrait is a clean editor window** — a fixed title bar (`profile.png` + three traffic-light dots drawn via `radial-gradient`) sits *above* the image (padding-top, never overlapping the photo); section titles read `function Title()`.
- **Signature effects:** continuously animated tri-color gradient (name, section lines, skill bars, scroll bar via `slideGrad`), spinning blurred orb behind the window, floating chips, blinking caret, hover scale-in accent bars; no tilt/particles.
- **Generation prompt:** *Build a light, dynamic VS Code-style IDE portfolio on `#fbfbfd` with JetBrains Mono + Inter and real syntax-token colors, but make it animated: a continuously shifting blue→cyan→violet gradient on the name, section underlines, skill bars and scroll progress; a tab-bar navbar with `#` links and a sliding underline; a code-panel hero with a line-number gutter and `const role="…"` blinking-caret typing. Render the portrait as a proper editor window where the `profile.png` title bar (three colored dots) sits ABOVE the image via padding-top so text never overlaps the photo. No tilt or particles.*

## 20. Glacier — Dynamic Frost (evolves "frost")

- **Folder:** `themes/glacier/` · **Light** · `data-tilt="off"`
- **Personality:** The frost glassmorphism look, made alive with drifting light and shifting gradients.
- **Mood:** cool, airy, luminous, fluid, premium.
- **Palette:** bg `#eaf3fb`/`#e3f0f5`, frosted glass `rgba(255,255,255,.55)`; **sky `#2b8fd6`**, **teal `#16b8a6`**, indigo `#5b6ee8`; four-stop animated gradient across sky/teal/indigo.
- **Typography:** Sora (display), Inter (body), JetBrains Mono (labels).
- **Layout & components:** floating pill navbar; heavy `blur(16px)` frosted cards with `20px` radius; `about.json` glass terminal.
- **Signature effects:** three **drifting aurora blobs** (`drift1/2/3` translate+scale), an **animated frosted mesh overlay** (`body::before` meshShift), a **conic orb that spins** behind a gently **floating portrait frame**, animated floating chips, and shifting gradient text/section-lines/skill-bars (`slideGrad`). Reduced-motion friendly.
- **Generation prompt:** *Take a cool light glassmorphism portfolio (sky `#2b8fd6`, teal `#16b8a6`, indigo `#5b6ee8`, Sora + Inter, frosted blur cards, floating pill nav) and make it dynamic: three blurred aurora blobs slowly drifting and scaling, an animated multi-radial frosted mesh overlay, a spinning conic gradient orb behind a softly floating portrait frame, floating chips, and a continuously animated gradient on the name, section lines and skill bars.*

## 21. Schematic — Live Blueprint (evolves "blueprint")

- **Folder:** `themes/schematic/` · **Light** · `data-tilt="off"`
- **Personality:** The engineering blueprint, but the drawing is *alive* — the grid pans and a scanner sweeps it.
- **Mood:** precise, technical, kinetic, instrument-like.
- **Palette:** paper `#eef3f8`/`#f7fafc`, blue grid `rgba(31,78,140,.10–.18)`, ink `#11243d`; **blueprint blue `#1f4e8c`**, cyan `#0aa2c0`, annotation red `#c0392b`.
- **Typography:** Space Grotesk (display), Inter (body), JetBrains Mono (labels).
- **Layout & components:** fine+coarse grid background; thin `1.5px` blue-bordered cards; portrait framed as `FIG. 1 — M. ABDELRAHMAN` with dashed inner frame; tick-marked section underlines.
- **Signature effects:** **panning grid** (`gridPan` animates background-position), a **roaming cyan glow** (`body::before`, behind content at z-index −1), a **sweeping horizontal scan line** (`body::after`, glowing, travels top→bottom), a gently **floating titled portrait** with an animated dashed inner frame, and draw-in section lines.
- **Generation prompt:** *Build a light "engineering blueprint" portfolio (drafting-paper `#eef3f8`, fine+coarse blue grid, navy ink, blueprint blue `#1f4e8c`, cyan `#0aa2c0`, red annotations, Space Grotesk + JetBrains Mono, `FIG. 1` titled portrait, tick-marked section lines) and make the background dynamic: slowly pan the grid, add a roaming cyan radial glow behind content, and a glowing cyan scan line that sweeps vertically down the page on a loop, plus a softly floating portrait frame. No tilt or particles.*

## 22. Prism — Pro Holo + Synthwave (mixes "holo" + "synthwave")

- **Folder:** `themes/prism/` · **Dark** · `data-particle="120,200,255"`
- **Personality:** A professional, restrained blend of holographic iridescence and synthwave neon — refined, not loud.
- **Mood:** futuristic, premium, neon-night, controlled.
- **Palette:** deep indigo night bg `#070a18`/`#0c1126`, glass surfaces, soft blue-violet borders `rgba(140,160,255,.16)`; synth pink `#ff5fa2`, indigo violet `#8a7bff`, cyan `#38e0ff`, mint `#8affd9`; accent `#7c8cff`; tri-stop holo gradient pink→violet→cyan.
- **Typography:** Space Grotesk (display), Orbitron (accent), Inter (body).
- **Layout & components:** glass `20px` cards; gradient-foil portrait border; holo gradient logo/section accents; cyan particle field.
- **Signature effects:** a **low-opacity (0.14) spinning conic iridescence** (`body::before`) for subtlety, plus a **synthwave neon perspective grid horizon** at the bottom (`body::after`, `perspective` + `rotateX`, masked to fade upward, scrolling via `gridRun`); animated holo gradient text/bars; cyan particles + cursor glow. Reduced-motion safe.
- **Generation prompt:** *Build a professional dark theme that blends holographic iridescence with synthwave on deep indigo `#070a18`: glassmorphic cards, a restrained slowly-spinning conic iridescent backdrop at ~0.14 opacity, and a neon perspective grid "horizon" anchored to the bottom (CSS `perspective(420px) rotateX(64deg)`, masked to fade upward, scrolling on a loop) in cyan `#38e0ff` + pink `#ff5fa2`. Use a pink→violet→cyan gradient for the name/bars, Space Grotesk + Orbitron + Inter, a cyan particle field and cursor glow. Keep it tasteful and honor prefers-reduced-motion.*

## 23. Aqua — Liquid + Frost (mixes "liquid" + "frost")

- **Folder:** `themes/aqua/` · **Light** · `data-tilt="off"` (custom magnetic-button script)
- **Personality:** Liquid's flowing motion fused with frost's frosted glass, in a cool aqua palette.
- **Mood:** fresh, fluid, glassy, calming, modern.
- **Palette:** bg `#eef6fb`/`#e9f6f4`, frosted glass `rgba(255,255,255,.55–.8)`; **aqua-teal `#1aa3c4`**, **sky blue `#3c7be0`**, mint `#19c6a6`, soft cyan `#6ad8ff`; gradient `linear-gradient(120deg,#1aa3c4,#3c7be0,#19c6a6)`.
- **Typography:** Sora (display), Inter (body), JetBrains Mono (labels).
- **Layout & components:** floating pill navbar; large `28px` radius cards with **heavy `blur(18px)` frost applied to every surface**; morphing liquid blob behind the portrait; gradient name/icons.
- **Signature effects:** animated cool **mesh-gradient background** (`meshFlow`), **morphing organic blob** behind the portrait (`blobMorph`), animated gradient text, and **magnetic buttons** (custom JS leans `.btn` toward the cursor). Reduced-motion safe.
- **Generation prompt:** *Blend a flowing liquid-gradient portfolio with frosted glass into a cool aqua theme on `#eef6fb`: an animated multi-radial mesh background and a morphing organic blob behind the portrait (from "liquid"), but apply heavy `blur(18px)` frosted glass to every card, the navbar and chips (from "frost"). Use aqua-teal `#1aa3c4`, sky `#3c7be0`, mint `#19c6a6`, soft cyan `#6ad8ff`, Sora + Inter, animated gradient text, and magnetic buttons via a small script. Honor prefers-reduced-motion.*

## 24. Cipher — Light Code Rain (evolves "matrix", non-green)

- **Folder:** `themes/cipher/` · **Light** · `data-tilt="off"` (custom rain canvas)
- **Personality:** The Matrix "code rain" vibe reimagined on a bright background with indigo/blue glyphs instead of green.
- **Mood:** hacker-lite, kinetic, technical, clean.
- **Palette:** paper bg `#f4f6fc`/`#eaeefb`, surfaces `rgba(79,70,229,.045–.08)`, lines `rgba(49,46,129,.16)`/`rgba(79,70,229,.4)`, ink `#1a1b3a`/soft `#46487a`; **indigo `#4f46e5`**, blue `#2563eb`, violet `#7c3aed`.
- **Typography:** Share Tech Mono (display), JetBrains Mono (body).
- **Layout & components:** flat bordered cards with indigo hairlines and tiny radius; terminal `$`/`>` prompts; light-paper portrait card (no green tint/blend); white frosted chips.
- **Signature effects:** **custom `scripts.js`** draws falling katakana/hex glyphs on `#particleCanvas` with a **light trail fade** (`rgba(244,246,252,0.10)`) and **indigo/blue glyphs** with occasional **violet leading characters** (non-green); soft (low-opacity) scanline overlay; subtle indigo drop-glows on headings; terminal prompt prefixes. Respects `prefers-reduced-motion`.
- **Generation prompt:** *Reimagine a "Matrix code rain" portfolio as a LIGHT theme that is NOT green: paper background `#f4f6fc`, indigo `#4f46e5` + blue `#2563eb` + violet `#7c3aed`, Share Tech Mono + JetBrains Mono. Write a custom canvas script that rains katakana/hex glyphs with a light translucent trail fade and indigo/blue characters (violet bright leaders). Add a soft low-opacity scanline overlay, terminal `$`/`>` prompts, flat indigo-hairline cards, and gentle indigo drop-shadows on headings instead of heavy neon glow. Honor prefers-reduced-motion.*

---

## 0. Aurora — Cosmic (current live root site)

- **Location:** repository root (`index.html`, `css/styles.css`, `js/scripts.js`) — not a `themes/` folder.
- **Light/Dark:** **Dark** · particle canvas + cursor glow active.
- **Personality:** Cosmic aurora — deep space with drifting colored light blobs.
- **Mood:** spacious, futuristic, glassy, luminous.
- **Palette:** deep navy/near-black background; aurora blobs in violet/cyan/magenta; glass surfaces with light borders; bright off-white text.
- **Typography:** Inter + Space Grotesk (display) + JetBrains Mono (labels).
- **Layout & components:** three animated `.aurora-blob`s drifting behind glass cards; morphing profile orb; floating chips; sticky `about.json` terminal; full feature set.
- **Signature effects:** animated aurora blobs, particle network, cursor glow, scroll progress, typing effect, scroll reveal, animated skill bars, 3D tilt.
- **Generation prompt:** *Build a dark "cosmic aurora" portfolio theme: deep space background with three large, softly animated aurora light-blobs (violet/cyan/magenta) drifting behind glassmorphic cards; Inter + Space Grotesk + JetBrains Mono. Include a mouse-reactive particle network, cursor glow, morphing portrait orb with floating chips, an `about.json` terminal, gradient text/skill bars, and 3D card tilt.*

---

### Regenerating a theme from a brief

1. Copy the root `index.html` into `themes/<name>/index.html`.
2. Swap the `<head>` Google Fonts link to the theme's fonts and set
   `src="../../images/profile-photo.PNG"`.
3. Set `<body class="theme-<name>" …>` with `data-particle="r,g,b"` (dark) or
   `data-tilt="off"` (flat/light).
4. Copy the universal `js/scripts.js` (or write a custom one — see Matrix/Liquid).
5. Author `css/styles.css` from the brief, covering every class in
   *Shared structure → Required CSS class coverage* plus the three responsive
   breakpoints.
