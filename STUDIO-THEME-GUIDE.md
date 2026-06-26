# Code Studio — Theme & Animation Guide

This is the design system for the **main site** (`index.html` + `css/styles.css` +
`js/scripts.js`). Use this document to build new, visually consistent pages such as
your **Learning Process**, **Book Summaries**, and **Course Summaries** sections.

The theme is a **light, dynamic IDE / code-editor** aesthetic: white "editor"
surfaces, thin grey borders, monospace UI type, real syntax-highlight colors, and a
continuously shifting blue → cyan → violet gradient used for accents.

> The stylesheet uses **global (unscoped) selectors**, so any page that links
> `css/styles.css` automatically inherits the look. New page-specific components
> below are written with the same design tokens so they slot in seamlessly.

---

## 1. Design tokens (the single source of truth)

Every color, font, radius, and timing comes from these CSS variables (defined in
`css/styles.css` under `:root`). Reuse them — never hard-code a hex value.

```css
:root {
    /* surfaces */
    --bg: #fbfbfd;          /* page background */
    --bg-2: #f3f5f9;        /* subtle panel / inset background */
    --chrome: #f6f8fb;      /* nav bar, window title bars, footer */
    --surface: #ffffff;     /* cards */
    --line: #e6e9f0;        /* default hairline border */
    --line-strong: #d3d8e4; /* stronger border (inputs, windows) */

    /* text */
    --ink: #1b1f2a;         /* primary text */
    --ink-soft: #515a6b;    /* body / secondary text */
    --ink-faint: #8b93a4;   /* labels, captions, line numbers */

    /* syntax tokens (use sparingly for accents / code) */
    --kw: #9b2bd6;          /* keyword purple */
    --fn: #b0750a;          /* function gold */
    --str: #c0392b;         /* string red */
    --num: #0a9e6e;         /* number green */
    --type: #1d8aa6;        /* type teal */
    --var: #2563eb;         /* variable blue */
    --comment: #16a34a;     /* comment green */

    /* brand */
    --accent: #2563eb;
    --accent-rgb: 37, 99, 235;
    --grad: linear-gradient(120deg, #2563eb, #06b6d4 50%, #9b2bd6);

    /* type */
    --font-display: 'JetBrains Mono', monospace;  /* headings, UI, code */
    --font-body: 'Inter', -apple-system, sans-serif; /* paragraphs */
    --font-mono: 'JetBrains Mono', monospace;

    /* metrics */
    --nav-height: 70px;
    --maxw: 1180px;
    --radius: 12px;
    --radius-sm: 8px;
    --transition: 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}
```

### Color usage rules
- **Backgrounds:** page = `--bg`; cards = `--surface`; inset/secondary = `--bg-2`; bars/chrome = `--chrome`.
- **Borders:** `--line` for cards, `--line-strong` for inputs and "window" frames.
- **Text:** headings/important = `--ink`; paragraphs = `--ink-soft`; meta/labels = `--ink-faint`.
- **Accent:** single brand blue `--accent`; the moving multi-color `--grad` is reserved for the **name, section underlines, skill bars, scroll-progress, and card top-accents**. Don't flood the page with it.
- **Syntax tokens** are for code samples and small categorical accents (e.g., a course-status pill), not body text.

---

## 2. Typography

| Role | Font | Notes |
|------|------|-------|
| Headings, nav, labels, code, buttons | **JetBrains Mono** (`--font-display`) | Monospace gives the "editor" feel. |
| Paragraphs / long reading | **Inter** (`--font-body`) | Use for book/course summary prose for readability. |

Load both in every page `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
```

**Signature heading patterns** (purely decorative, via CSS `::before`/`::after`):
- Section titles render as `function Title()` — `function ` prefix in purple, `()` suffix in faint grey.
- Greetings/lead lines use a `// ` comment prefix in green.
- The typing role reads `const role = "…";` with colored tokens.

---

## 3. Animations (every `@keyframes` in the theme)

All animations are GPU-friendly (`transform`/`opacity`/`background-position`) and
subtle. Reuse these names directly — they're already defined in `css/styles.css`.

### 3.1 `slideGrad` — the signature moving gradient
Drives the "alive" feel. Applied to any element using `--grad` as a `background`
with `background-size: 200% auto` (or larger).

```css
@keyframes slideGrad { to { background-position: 200% center; } }

/* usage pattern */
.my-accent {
    background: var(--grad);
    background-size: 200% auto;
    animation: slideGrad 5s linear infinite;
}
/* for gradient TEXT add: */
.my-gradient-text {
    background: var(--grad); background-size: 200% auto;
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: slideGrad 6s linear infinite;
}
```
Used by: `.name-highlight`, `.section-line`, `.skill-fill`, `.scroll-progress`,
`.growth-num`, and all card top-accent bars.

### 3.2 `blink` — terminal caret
```css
@keyframes blink { 50% { opacity: 0; } }
.typing-cursor { animation: blink 1s step-end infinite; }
```

### 3.3 `floatChip` — gentle floating
```css
@keyframes floatChip { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
.float-chip { animation: floatChip 5s ease-in-out infinite; }
/* stagger multiples with animation-delay: 1.4s / 2.6s */
```

### 3.4 `pulse` — radiating marker (timeline dots)
```css
@keyframes pulse { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(2.6); opacity: 0; } }
```

### 3.5 `revealUp` + scroll-reveal (entrance animations)
Two mechanisms:

**Immediate (on load):**
```css
@keyframes revealUp { to { opacity: 1; transform: translateY(0); } }
.reveal-up { opacity: 0; transform: translateY(20px); animation: revealUp 0.7s forwards; }
```

**On scroll (preferred for long pages)** — add the class `scroll-reveal` to any
element; `js/scripts.js` adds `.revealed` when it enters the viewport, with an
automatic stagger for siblings:
```css
.scroll-reveal { opacity: 0; transform: translateY(22px); transition: opacity 0.6s ease, transform 0.6s ease; }
.scroll-reveal.revealed { opacity: 1; transform: translateY(0); }
```
> **For new pages: just add `class="scroll-reveal"` to cards/sections** and the
> shared script animates them in automatically. No JS needed.

### 3.6 Hover micro-interactions (not keyframes, but part of the language)
- **Cards lift:** `transform: translateY(-3px/-4px)` + border turns `--accent` + soft shadow.
- **Top accent bar:** a `::before` bar (`height: 3px; background: var(--grad)`) that
  scales in on hover via `transform: scaleX(0) → scaleX(1)`.
- **Buttons:** primary lifts `-2px` and deepens its blue shadow.

Standard hover-lift card recipe:
```css
.card {
    position: relative; background: var(--surface);
    border: 1px solid var(--line); border-radius: var(--radius);
    padding: 28px; overflow: hidden; transition: var(--transition);
}
.card::before {
    content: ''; position: absolute; inset: 0 0 auto 0; height: 3px;
    background: var(--grad); background-size: 200% auto;
    transform: scaleX(0); transform-origin: left; transition: transform var(--transition);
}
.card:hover { transform: translateY(-4px); border-color: var(--accent); box-shadow: 0 14px 34px rgba(20,30,60,0.09); }
.card:hover::before { transform: scaleX(1); }
```

### 3.7 Reduced motion
Respect users who disable motion. Add to new stylesheets:
```css
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
}
```

---

## 4. Reusable components (already in the theme)

These classes exist in `css/styles.css`. Reuse their markup on any page.

- **Navbar:** `.navbar > .nav-container > (.nav-logo, .nav-links > .nav-link, .nav-toggle)`. Links get a `#` prefix and a sliding gradient underline; `.active` highlights the current section.
- **Buttons:** `.btn.btn-primary` (solid blue) and `.btn.btn-outline` (white, border).
- **Section header:** `.section-header > (.section-tag, .section-title, .section-line)`.
- **Skill bar:** `.skill-bar > .skill-fill[data-width="NN"]` — animates width in on scroll.
- **Terminal window:** `.terminal-window > (.terminal-header > .terminal-dots > .dot.red/.yellow/.green, .terminal-title), .terminal-body`.
- **Tags / badges:** `.tag`, `.project-badge`.
- **Footer:** `.footer > .footer-content > (.footer-logo, .footer-socials, .footer-copy)`.

---

## 5. Building a NEW page (Learning / Books / Courses)

### 5.1 Recommended file layout
```
/learning/index.html          → links ../css/styles.css + ../css/learning.css
/books/index.html
/courses/index.html
css/learning.css              → the new components in Section 6 (shared by all sub-pages)
```
Keep one shared `css/learning.css` for the new components so all knowledge pages match.

### 5.2 Page skeleton (copy-paste starter)
Paths assume the page lives one folder deep (e.g. `/books/index.html`). Adjust `../`
to `./` if you put the page at the repo root.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Book Summaries | Malek Abdelrahman</title>
    <meta name="description" content="Summaries and notes from books I read.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link rel="stylesheet" href="../css/styles.css">
    <link rel="stylesheet" href="../css/learning.css">
</head>
<body class="theme-studio" data-tilt="off">

    <!-- progress bar (animated by shared script) -->
    <div class="scroll-progress" id="scrollProgress"></div>

    <!-- NAVBAR (reused from theme) -->
    <nav class="navbar" id="navbar">
        <div class="nav-container">
            <a href="../index.html" class="nav-logo"><span class="logo-bracket">&lt;</span>Malek<span class="logo-dot">.</span></a>
            <div class="nav-links" id="navLinks">
                <a href="../index.html" class="nav-link">home</a>
                <a href="../learning/" class="nav-link">learning</a>
                <a href="../books/" class="nav-link">books</a>
                <a href="../courses/" class="nav-link">courses</a>
            </div>
            <button class="nav-toggle" id="navToggle"><span></span><span></span><span></span></button>
        </div>
    </nav>
    <div class="nav-overlay" id="navOverlay"></div>

    <!-- COMPACT PAGE HERO -->
    <header class="page-hero">
        <div class="container">
            <p class="page-kicker">// my reading log</p>
            <h1 class="page-title">Book <span class="name-highlight">Summaries</span></h1>
            <p class="page-sub">Key ideas, notes, and takeaways from books I've read.</p>
        </div>
    </header>

    <!-- CONTENT -->
    <main class="section">
        <div class="container">
            <div class="knowledge-grid">
                <!-- repeat .book-card / .course-card / .note-card here -->
            </div>
        </div>
    </main>

    <!-- FOOTER (reused) -->
    <footer class="footer">
        <div class="container footer-content">
            <div class="footer-logo"><span class="logo-bracket">&lt;</span>Malek<span class="logo-dot">.</span></div>
            <p class="footer-copy">Built with curiosity.</p>
        </div>
    </footer>

    <script src="../js/scripts.js"></script>
</body>
</html>
```

What you get for free from the shared `js/scripts.js`: animated scroll-progress bar,
navbar blur-on-scroll, mobile hamburger + overlay, `scroll-reveal` entrance
animations, animated `.skill-fill` bars, and smooth anchor scrolling.

---

## 6. New components for knowledge pages (`css/learning.css`)

Drop this whole block into a new file `css/learning.css`. Everything uses the theme
tokens, so it matches automatically and stays in sync if tokens change.

```css
/* ============ COMPACT PAGE HERO ============ */
.page-hero { padding: calc(var(--nav-height) + 64px) 0 40px; background:
    radial-gradient(circle at 12% 0%, rgba(37,99,235,0.06), transparent 40%); }
.page-kicker { font-family: var(--font-mono); color: var(--comment); margin-bottom: 10px; }
.page-kicker::before { content: ''; }
.page-title { font-family: var(--font-display); font-weight: 800; font-size: clamp(2.2rem, 6vw, 3.6rem); letter-spacing: -1px; color: var(--ink); }
.page-sub { color: var(--ink-soft); max-width: 620px; margin-top: 14px; }

/* ============ KNOWLEDGE GRID ============ */
.knowledge-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 22px; }

/* ============ CARD (book / course / note) ============ */
.k-card { position: relative; background: var(--surface); border: 1px solid var(--line);
    border-radius: var(--radius); padding: 26px; overflow: hidden; transition: var(--transition); }
.k-card::before { content: ''; position: absolute; inset: 0 0 auto 0; height: 3px;
    background: var(--grad); background-size: 200% auto; transform: scaleX(0);
    transform-origin: left; transition: transform var(--transition); animation: slideGrad 5s linear infinite; }
.k-card:hover { transform: translateY(-4px); border-color: var(--accent); box-shadow: 0 14px 34px rgba(20,30,60,0.09); }
.k-card:hover::before { transform: scaleX(1); }

/* card head: icon + status */
.k-head { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; }
.k-icon { width: 46px; height: 46px; display: grid; place-items: center; background: var(--bg-2);
    border: 1px solid var(--line); border-radius: var(--radius-sm); color: var(--accent); font-size: 1.15rem; }

/* status pill — color via syntax tokens */
.k-status { font-family: var(--font-mono); font-size: 0.64rem; text-transform: uppercase; letter-spacing: 0.04em;
    font-weight: 700; padding: 5px 11px; border-radius: 999px; border: 1px solid var(--line); background: var(--bg-2); color: var(--ink-soft); }
.k-status.done       { color: var(--num);  border-color: rgba(10,158,110,0.3);  background: rgba(10,158,110,0.08); }
.k-status.reading,
.k-status.in-progress{ color: var(--var);  border-color: rgba(37,99,235,0.3);   background: rgba(37,99,235,0.08); }
.k-status.planned    { color: var(--kw);   border-color: rgba(155,43,214,0.3);  background: rgba(155,43,214,0.08); }

.k-title { font-family: var(--font-display); font-weight: 700; font-size: 1.2rem; line-height: 1.3; color: var(--ink); margin-bottom: 4px; }
.k-meta { font-family: var(--font-mono); font-size: 0.74rem; color: var(--ink-faint); margin-bottom: 14px; }
.k-meta i { margin-right: 5px; color: var(--accent); }
.k-desc { color: var(--ink-soft); font-size: 0.92rem; }

/* takeaways list */
.k-takeaways { list-style: none; margin: 14px 0 0; padding: 0; }
.k-takeaways li { position: relative; padding-left: 22px; margin-bottom: 8px; color: var(--ink-soft); font-size: 0.9rem; }
.k-takeaways li::before { content: '\f0da'; font-family: 'Font Awesome 6 Free'; font-weight: 900;
    position: absolute; left: 0; top: 2px; color: var(--accent); font-size: 0.72rem; }

/* tag row */
.k-tags { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 16px; }
.k-tag { font-family: var(--font-mono); font-size: 0.68rem; padding: 4px 10px; background: var(--bg-2);
    color: var(--type); border: 1px solid var(--line); border-radius: 4px; }

/* star rating */
.k-rating { color: var(--fn); font-size: 0.85rem; letter-spacing: 2px; }
.k-rating .empty { color: var(--line-strong); }

/* progress bar (e.g., course % complete) */
.k-progress { height: 8px; background: var(--bg-2); border: 1px solid var(--line); border-radius: 4px; overflow: hidden; margin-top: 14px; }
.k-progress > span { display: block; height: 100%; background: var(--grad); background-size: 200% auto; animation: slideGrad 5s linear infinite; border-radius: 4px; }

/* ============ TIMELINE (learning journey) ============ */
.journey { max-width: 820px; margin: 0 auto; position: relative; padding-left: 30px; }
.journey::before { content: ''; position: absolute; left: 6px; top: 6px; bottom: 6px; width: 2px; background: var(--line); }
.journey-item { position: relative; padding-bottom: 30px; }
.journey-item::before { content: ''; position: absolute; left: -27px; top: 6px; width: 12px; height: 12px;
    border-radius: 4px; background: var(--accent); box-shadow: 0 0 0 4px rgba(var(--accent-rgb),0.12); }
.journey-date { font-family: var(--font-mono); font-size: 0.72rem; color: var(--ink-faint); }
.journey-title { font-family: var(--font-display); font-weight: 700; font-size: 1.15rem; color: var(--ink); margin: 4px 0 6px; }
.journey-text { color: var(--ink-soft); font-size: 0.92rem; }

/* ============ PROSE (long summaries / notes) ============ */
.prose { max-width: 760px; margin: 0 auto; font-family: var(--font-body); color: var(--ink-soft); line-height: 1.8; }
.prose h2 { font-family: var(--font-display); color: var(--ink); font-size: 1.6rem; margin: 38px 0 14px; }
.prose h2::before { content: 'function '; color: var(--kw); font-weight: 500; font-size: 0.7em; }
.prose h2::after { content: '()'; color: var(--ink-faint); font-weight: 500; }
.prose h3 { font-family: var(--font-display); color: var(--ink); font-size: 1.2rem; margin: 26px 0 10px; }
.prose p { margin-bottom: 16px; }
.prose strong { color: var(--var); font-weight: 600; }
.prose a { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
.prose blockquote { border-left: 3px solid var(--accent); background: var(--bg-2); padding: 14px 18px;
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0; margin: 18px 0; color: var(--ink); font-style: italic; }
.prose code { font-family: var(--font-mono); font-size: 0.88em; background: var(--bg-2); border: 1px solid var(--line); padding: 2px 6px; border-radius: 4px; color: var(--str); }
.prose ul, .prose ol { margin: 0 0 16px 22px; }
.prose li { margin-bottom: 8px; }

/* ============ RESPONSIVE ============ */
@media (max-width: 768px) {
    .knowledge-grid { grid-template-columns: 1fr; }
    .page-hero { padding-top: calc(var(--nav-height) + 40px); }
}
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
}
```

### 6.1 Example: a Book card
```html
<article class="k-card scroll-reveal">
    <div class="k-head">
        <div class="k-icon"><i class="fas fa-book"></i></div>
        <span class="k-status done">Finished</span>
    </div>
    <h3 class="k-title">Atomic Habits</h3>
    <p class="k-meta"><i class="fas fa-user"></i>James Clear &nbsp;·&nbsp; <i class="fas fa-calendar"></i>2026</p>
    <div class="k-rating">★★★★<span class="empty">★</span></div>
    <p class="k-desc">How tiny 1% changes compound into remarkable results.</p>
    <ul class="k-takeaways">
        <li>Systems beat goals — design the environment.</li>
        <li>Make good habits obvious, easy, and satisfying.</li>
        <li>Identity-based habits stick longest.</li>
    </ul>
    <div class="k-tags"><span class="k-tag">productivity</span><span class="k-tag">psychology</span></div>
</article>
```

### 6.2 Example: a Course card (with progress)
```html
<article class="k-card scroll-reveal">
    <div class="k-head">
        <div class="k-icon"><i class="fas fa-graduation-cap"></i></div>
        <span class="k-status in-progress">In Progress</span>
    </div>
    <h3 class="k-title">Embedded Systems with C</h3>
    <p class="k-meta"><i class="fas fa-building"></i>Coursera &nbsp;·&nbsp; <i class="fas fa-clock"></i>40h</p>
    <p class="k-desc">Bare-metal programming, peripherals, and RTOS basics.</p>
    <div class="k-progress"><span style="width:65%"></span></div>
    <div class="k-tags"><span class="k-tag">C</span><span class="k-tag">embedded</span><span class="k-tag">RTOS</span></div>
</article>
```

### 6.3 Example: Learning-journey timeline
```html
<div class="journey">
    <div class="journey-item scroll-reveal">
        <p class="journey-date">2026 · Q2</p>
        <h3 class="journey-title">Dove into autonomous-vehicle SW testing</h3>
        <p class="journey-text">Built test cases and learned ISTQB foundations on the job.</p>
    </div>
    <div class="journey-item scroll-reveal">
        <p class="journey-date">2026 · Q1</p>
        <h3 class="journey-title">Shipped client web experiences</h3>
        <p class="journey-text">Delivered two live VO portfolio sites as a freelancer.</p>
    </div>
</div>
```

---

## 7. Quick checklist for a new page
- [ ] `<meta name="viewport" content="width=device-width, initial-scale=1.0">` present.
- [ ] Fonts + Font Awesome + `css/styles.css` (+ `css/learning.css`) linked with correct `../` depth.
- [ ] `<body class="theme-studio" data-tilt="off">`.
- [ ] Include `.scroll-progress`, `.navbar` (+ `#navToggle`, `#navLinks`, `#navOverlay`), and `<script src="../js/scripts.js">`.
- [ ] Add `class="scroll-reveal"` to cards/sections for entrance animation.
- [ ] Use design tokens (`var(--…)`) — no raw hex.
- [ ] Test at 768px and 480px widths.

---

*Theme: Code Studio · light dynamic IDE. The full implementation lives in
`css/styles.css`; this guide documents tokens, animations, and the reusable
patterns for extending the site.*
