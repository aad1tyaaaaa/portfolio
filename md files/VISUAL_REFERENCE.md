# Visual Reference Guide – Aaditya's Portfolio

## Color System at a Glance

```
Background
┌─────────────────────────────────┐
│ Primary: #000000 (Pure Black)   │
│ Secondary: #0a0a0a (Subtle)    │
└─────────────────────────────────┘

Text
┌─────────────────────────────────┐
│ Primary: #ffffff (Full White)   │ 21:1 on black ✓
│ Secondary: #999999 (Gray)       │ 7.5:1 on black ✓
│ Muted: #666666 (Dark Gray)      │ 4.5:1 on black ✓
└─────────────────────────────────┘

Accents
┌─────────────────────────────────┐
│ Tech: #00ff00 (Bright Green)    │ 15.4:1 ✓ Active states
│ Work: #0099ff (Bright Blue)     │ 11.2:1 ✓ Links, hover
│ Warning: #ffaa00 (Amber)        │ 9.8:1 ✓ Alerts
│ Success: #00cc88 (Teal)         │ 8.2:1 ✓ Positive actions
└─────────────────────────────────┘
```

## Typography Scale

```
Hero Headline
  ███████████████████████████████████████
  Type.3xl: 120px @ 900 weight (mobile: 56px)
  Use: Main page headline, hero section
  Line-height: 1.1

Featured Title
  ███████████████████████████
  Type.2xl: 96px @ 900 weight (mobile: 48px)
  Use: Project title, large heading
  Line-height: 1.1

Large Heading
  █████████████████
  Type.xl: 64px @ 900 weight
  Use: Hero subheadline, section intro
  Line-height: 1.2

Section Heading
  ████████████
  Type.lg: 42px @ 800 weight
  Use: Page section, subsection header
  Line-height: 1.3

Subheading
  ███████
  Type.md: 32px @ 700 weight
  Use: Card title, subsection
  Line-height: 1.4

Small Text
  ███
  Type.sm: 20px @ 600 weight
  Use: Secondary heading, metadata
  Line-height: 1.5

Body Text
  ██
  Type.xs: 16px @ 400 weight
  Use: Paragraphs, descriptions, body
  Line-height: 1.6 (recommended for readability)
```

## Spacing System

```
Tight       │ ████ │ 8px   (space.xs)     – Component internal spacing
Small       │ ██████████ │ 16px (space.sm)  – Component padding
Medium      │ ███████████████ │ 24px (space.md)   – Section spacing
Large       │ ██████████████████████████ │ 48px (space.lg)   – Major gaps
XL          │ ████████████████████████████████ │ 64px (space.xl)   – Hero spacing
2XL         │ ██████████████████████████████████████████ │ 96px (space.2xl)  – Page gaps
```

## Motion / Animation

```
Instant     │ ▓░░░░░░░░ │ 150ms – Micro-interactions (clicks)
Fast        │ ▓▓░░░░░░░░ │ 300ms – Element transitions
Standard    │ ▓▓▓░░░░░░░░ │ 400ms – Navigation, reveals
Slow        │ ▓▓▓▓░░░░░░░ │ 600ms – Hero animations, page transitions

Easing: cubic-bezier(0.25, 0.46, 0.45, 0.94)
      ╱
    ╱
  ╱
```

## Component States

### Button State Flow
```
Default (unfocused)
├─ bg: transparent
├─ border: 1px color.text.secondary
├─ color: color.text.primary
├─ cursor: pointer
└─ transition: all motion.fast

    ↓ (hover)

Hover
├─ bg: color.bg.secondary
├─ border: 1px color.accent.work
├─ color: color.accent.work
└─ transform: translateY(-2px)

    ↓ (focus-visible)

Focus Visible
├─ outline: 2px solid color.accent.tech
└─ outline-offset: 2px

    ↓ (active)

Active
├─ bg: color.accent.tech
├─ color: color.bg.primary
└─ transform: translateY(0)

    ↓ (disabled)

Disabled
├─ opacity: 0.5
└─ cursor: not-allowed
```

## Component Patterns

### Navigation Bar
```
┌──────────────────────────────────────────────────────────┐
│ [LOGO]  [Nav Link 1]  [Nav Link 2]  [Nav Link 3]  [CTA]  │
└──────────────────────────────────────────────────────────┘
  Height: 56px
  Sticky: top
  Backdrop: blur(10px)
  
On Mobile:
┌──────────────────────┐
│ [LOGO]  ☰ [CTA]      │
└──────────────────────┘
  Hamburger expands to drawer
```

### Hero Section
```
                    ┏━━━━━━━━━━━━━━┓
                    ┃   Avatar     ┃
                    ┃   (120x120)  ┃
                    ┗━━━━━━━━━━━━━━┛
                            ↑
                      float-in animation
                            
            Hi, I'm Aaditya
          (type.3xl, bold, centered)
          
Backend engineer building AI-powered
    health tech at Periscope Tech
      (type.lg, centered, secondary color)
      
              [Button 1]  [Button 2]
              
                  ↓ scroll ↓
              (indicator pulsing)

    ├─────────────────────────────────┤
         100vh height (desktop)
         50-70vh height (mobile)
    ├─────────────────────────────────┤
```

### Project Card
```
┌──────────────────────────────┐
│                              │
│  ┌──────────────────────┐   │
│  │   Project Image      │   │
│  │   (16:9 ratio)       │   │
│  └──────────────────────┘   │
│                              │
│  Project Title               │
│  (type.md, bold)             │
│                              │
│  Brief description that      │
│  wraps to 2 lines max...     │
│                              │
│  ┌──┐ ┌──┐ ┌──┐             │
│  │TS│ │DB│ │AI│             │
│  └──┘ └──┘ └──┘             │
│  (Tech badges)               │
│                              │
└──────────────────────────────┘
    ↑ hover: translateY(-4px)
    ↑ focus: 2px outline (tech color)
    ↑ active: translateY(-2px)
```

### Project Card Grid
```
Desktop (1024px+): 3 columns
┌──────┐  ┌──────┐  ┌──────┐
│ Proj │  │ Proj │  │ Proj │
│  1   │  │  2   │  │  3   │
└──────┘  └──────┘  └──────┘
   gap: 48px

Tablet (768-1024px): 2 columns
┌──────┐  ┌──────┐
│ Proj │  │ Proj │
│  1   │  │  2   │
└──────┘  └──────┘

Mobile (< 768px): 1 column
┌──────┐
│ Proj │
│  1   │
└──────┘
```

### Case Study Page
```
┌──────────────────────────────────┐
│   Full-width Hero Image          │
│   (aspect-ratio: 16/9)           │
└──────────────────────────────────┘

                 900px max-width
    ┌────────────────────────────┐
    │ Project Title              │
    │ (type.2xl, bold)           │
    │                            │
    │ Date | Role | Status | URL │
    │ ─── border-bottom          │
    │                            │
    │ ## The Problem             │
    │ Problem description...     │
    │ (max 65ch width)           │
    │                            │
    │ ## The Solution            │
    │ Solution description...    │
    │                            │
    │ ```code snippet```         │
    │ (code block styling)       │
    │                            │
    │ ## Results                 │
    │ ┌──────┐ ┌──────┐         │
    │ │ 99.2%│ │ 2.3s │         │
    │ │Metric│ │Metric│         │
    │ └──────┘ └──────┘         │
    │                            │
    └────────────────────────────┘
```

### Timeline
```
Desktop:
┌─────┐
│ ● ← dot (24px)              Year 2024
│ │                           
│ │ Role Title                Role Title
│ │ Company Name              Company Name
│ │ Description               Description
│ │                           
│ │ → Accomplishment          → Accomplishment
│ │ → Accomplishment          → Accomplishment
│ │                           
└─────┘

Mobile:
┌──────────────────┐  ┌──────────────────┐
│ 2024             │  │ 2023             │
│                  │  │                  │
│ Role Title       │  │ Role Title       │
│ Company          │  │ Company          │
│                  │  │                  │
│ Description text │  │ Description text │
│                  │  │                  │
│ → Achievement    │  │ → Achievement    │
│ → Achievement    │  │ → Achievement    │
└──────────────────┘  └──────────────────┘
```

### Skill Pills
```
Primary (Green)
┌─────────────────┐
│  Database Opt.  │  ← hover: bg becomes green
└─────────────────┘
  border: color.accent.tech
  color: color.accent.tech

Secondary (Blue)
┌─────────────────┐
│  Cloud Infra    │  ← hover: bg becomes blue
└─────────────────┘
  border: color.accent.work
  color: color.accent.work

Highlight (Teal)
┌─────────────────┐
│  Python         │  ← hover: bg becomes teal
└─────────────────┘
  border: color.accent.success
  color: color.accent.success
  bg: rgba(0, 204, 136, 0.05)
```

## Responsive Breakpoints

```
Mobile                Tablet                Desktop               Wide
< 480px           480px - 768px         768px - 1024px         1024px+

┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│              │  │              │  │              │  │              │
│   Hamburger  │  │    Hamburger │  │ Full Nav Bar │  │ Full Nav Bar │
│     Menu     │  │      Menu    │  │              │  │              │
│              │  │              │  │              │  │              │
│              │  │              │  │              │  │              │
│              │  │              │  │              │  │              │
│   1 Column   │  │  2 Columns   │  │  3 Columns   │  │  3+ Columns  │
│   Cards      │  │    Cards     │  │    Cards     │  │    Cards     │
│              │  │              │  │              │  │              │
│              │  │              │  │              │  │              │
│              │  │              │  │              │  │              │
│              │  │              │  │              │  │              │
│              │  │              │  │              │  │              │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘

Hero Typography:
Type.3xl       Type.2xl      Type.lg        Type.lg
56px           48px          28px           42px
```

## Accessibility Visual Guide

### Focus Indicators (Required)
```
✓ Visible 2px outline, offset 2px
┌──────────────────┐
│                  │  ← Bright, contrasting outline
│   Element        │     (color.accent.tech #00ff00)
│                  │
├──────────────────┤
│ Outline: 2px solid #00ff00
│ Outline-offset: 2px
└──────────────────┘

✗ Hidden or low-contrast focus
┌──────────────────┐
│ Element          │  ← Invisible or blends in
│                  │
└──────────────────┘
  NOT ALLOWED – WCAG violation
```

### Color Contrast Examples

```
✓ Good (7.5:1 ratio)
[████] White text on black    21:1 ✓✓
[███] Green accent on black   15.4:1 ✓✓
[██] Blue accent on black     11.2:1 ✓
[█] Gray text on black        7.5:1 ✓

✗ Bad (fails WCAG AA)
[░░] Light gray on black      2:1 ✗
[░] Yellow on white           1:1 ✗
```

### Link Identification

```
✓ Good (multiple cues)
[Link text] color: blue + underline
            ↑ color only  ↑ text decoration

✗ Bad (color only)
[Link text] color: blue only
            → Can't be distinguished by colorblind users

Always combine:
  • Color
  • Text decoration (underline)
  • Icon (optional, but helpful)
```

---

## Common Component Code Patterns

### Button – All States
```css
button {
  padding: 12px 20px;
  font-size: var(--type-xs);
  font-weight: 700;
  border-radius: 2px;
  border: none;
  cursor: pointer;
  transition: all var(--motion-fast);
  background: var(--color-accent-tech);
  color: var(--color-bg-primary);
}

button:hover {
  opacity: 0.85;
  transform: translateY(-2px);
}

button:focus-visible {
  outline: 2px solid var(--color-accent-work);
  outline-offset: 2px;
}

button:active {
  transform: translateY(0);
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
```

### Card – All States
```css
.card {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-text-muted);
  border-radius: 4px;
  padding: var(--space-md);
  transition: all var(--motion-fast);
  cursor: pointer;
}

.card:hover {
  border-color: var(--color-accent-work);
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 159, 255, 0.15);
}

.card:focus-visible {
  outline: 2px solid var(--color-accent-tech);
  outline-offset: 2px;
}

.card:active {
  transform: translateY(-2px);
}
```

### Responsive Typography
```css
/* Desktop */
h1 {
  font-size: var(--type-3xl);
  font-weight: 900;
}

/* Tablet */
@media (max-width: 1024px) {
  h1 {
    font-size: var(--type-2xl);
    font-weight: 900;
  }
}

/* Mobile */
@media (max-width: 768px) {
  h1 {
    font-size: var(--type-xl);
    font-weight: 800;
  }
}
```

---

## Quick Copy-Paste Templates

### Card Component
```html
<article class="card" role="link" tabindex="0">
  <img src="image.jpg" alt="Project screenshot" class="card-image">
  <h3 class="card-title">Project Title</h3>
  <p class="card-description">Brief description</p>
  <div class="tech-badges">
    <span class="badge">Python</span>
    <span class="badge secondary">FastAPI</span>
  </div>
</article>
```

### Navigation Bar
```html
<nav role="navigation">
  <a href="/" class="logo">aaditya</a>
  <ul class="nav-links">
    <li><a href="/projects" aria-current="page">Projects</a></li>
    <li><a href="/experience">Experience</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <button class="cta-button">Resume</button>
  
  <!-- Mobile hamburger -->
  <button class="hamburger" aria-label="Navigation Menu" aria-expanded="false">
    <span></span>
    <span></span>
    <span></span>
  </button>
</nav>
```

### Form Input
```html
<div class="form-group">
  <label for="email">Email</label>
  <input
    type="email"
    id="email"
    name="email"
    placeholder="your@email.com"
    required
    aria-label="Your email address"
  >
  <span class="error" role="alert" hidden>Please enter a valid email</span>
</div>
```

---

## Animation Examples

### Fade In
```css
@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

element {
  animation: fade-in var(--motion-slow) ease-out;
}
```

### Slide Up
```css
@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

element {
  animation: slide-up var(--motion-standard) ease-out;
}
```

### Pulse
```css
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

element {
  animation: pulse 2s infinite;
}
```

### Hover Float
```css
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-8px);
  }
}

element:hover {
  animation: float 3s ease-in-out infinite;
}
```

---

## Final Takeaways

✓ **Always use tokens** – No hardcoded colors or spacing  
✓ **Test keyboard navigation** – Every interactive element must be Tab-accessible  
✓ **Maintain contrast** – 4.5:1 minimum for normal text  
✓ **Respect prefers-reduced-motion** – Remove animations for users who request it  
✓ **Use semantic HTML** – `<h1>`, `<nav>`, `<main>`, `<article>`, `<footer>`  
✓ **Label images** – All images must have meaningful alt text  
✓ **Focus indicators visible** – 2px outline, color.accent.tech  
✓ **Responsive by default** – Mobile-first, then enhance for larger screens  

---

## Need Help?
Refer back to:
- **design.md** – Detailed component specifications
- **skill.md** – Design system skill definition
- **IMPLEMENTATION_GUIDE.md** – Step-by-step building instructions
- This file – Visual reference and quick patterns
