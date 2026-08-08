---
name: design-system-aaditya-jaiswar
description: Creates implementation-ready design-system guidance for Aaditya Jaiswar's technical portfolio with tokens, component behavior, and accessibility standards. Use when creating, updating, or refining UI rules, component specifications, design tokens, or comprehensive design-system documentation for the portfolio website.
tags: [portfolio, design-system, accessibility, tech, personal-brand]
---

<!-- TYPEUI_SH_MANAGED_START -->
# aaditya jaiswar – Design System Skill

## Mission
Deliver implementation-ready design-system guidance for Aaditya Jaiswar's portfolio that ensures consistency, accessibility, and fast delivery across a minimalist, technical showcase website.

## Brand Context
- **Product/Brand**: aaditya jaiswar
- **URL**: aaditya-jaiswar.dev (or equivalent domain)
- **Audience**: Hiring managers, technical leads, collaborators, technical communities, open-source contributors
- **Product Surface**: Portfolio website + technical showcase dashboard
- **Core Narrative**: Backend infrastructure engineer building AI-powered health tech at Periscope Tech; expert in database optimization, cloud migrations, and AI feature implementation

## Style Foundations
- **Visual Style**: minimal, utility-first, accessibility-prioritized, code-forward
- **Tone**: technically confident, implementation-focused, transparent about trade-offs and learnings
- **Primary Font Family**: EaseDouble (900 weight), fallback to system sans-serif
- **Typography Approach**: Large, bold headline hierarchy; compact, readable body text

## Key Design Principles
1. **Hierarchy-First**: Typography conveys importance; no decorative elements unless they add context
2. **Accessibility-Mandatory**: WCAG 2.2 AA is non-negotiable; every component must be keyboard and screen-reader accessible
3. **Code-Readable**: Monospace fonts for technical content; use proper syntax highlighting for code blocks
4. **Motion-Purposeful**: Animations are fast, brief, and respectful of `prefers-reduced-motion`
5. **Content-Driven**: Design serves content, not vice versa
6. **Token-Based**: All styling decisions derive from semantic tokens; no one-off hex values or pixel measurements

---

## Design Tokens

### Color Tokens
```css
--color-bg-primary: #000000;
--color-bg-secondary: #0a0a0a;
--color-text-primary: #ffffff;
--color-text-secondary: #999999;
--color-text-muted: #666666;
--color-accent-tech: #00ff00;        /* Highlights, active states */
--color-accent-work: #0099ff;        /* Links, project highlights */
--color-accent-warning: #ffaa00;     /* Warnings, important notes */
--color-accent-success: #00cc88;     /* Deployment, success states */
```

**Contrast Ratios (WCAG AA)**:
- text.primary on bg.primary: 21:1 ✓
- text.secondary on bg.primary: 7.5:1 ✓
- text.muted on bg.primary: 4.5:1 ✓
- accent.tech on bg.primary: 15.4:1 ✓
- accent.work on bg.primary: 11.2:1 ✓

### Typography Tokens
| Token | Size | Weight | Line-Height | Usage |
|-------|------|--------|-------------|-------|
| `type.xs` | 16px | 400 | 1.6 | Body, captions, small labels |
| `type.sm` | 20px | 600 | 1.5 | Secondary headings, metadata |
| `type.md` | 32px | 700 | 1.4 | Section subheadings, card titles |
| `type.lg` | 42px | 800 | 1.3 | Page section headings |
| `type.xl` | 64px | 900 | 1.2 | Hero subheading, large headings |
| `type.2xl` | 96px | 900 | 1.1 | Featured project title |
| `type.3xl` | 120px | 900 | 1.1 | Hero main headline |

**Responsive Scaling**:
- **Mobile (< 768px)**: Reduce all sizes by 30–50% (e.g., `type.3xl` → 56px)
- **Tablet (768px–1024px)**: Reduce by 15–25%
- **Desktop (1024px+)**: Use base tokens

### Spacing Tokens
| Token | Value | Usage |
|-------|-------|-------|
| `space.xs` | 8px | Tight component spacing, between badges |
| `space.sm` | 16px | Component internal padding, list gaps |
| `space.md` | 24px | Section spacing, card padding |
| `space.lg` | 48px | Major section gaps |
| `space.xl` | 64px | Hero spacing, page margins |
| `space.2xl` | 96px | Full-width gaps, hero bottom spacing |

### Motion Tokens
| Token | Value | Usage |
|-------|-------|-------|
| `motion.instant` | 150ms | Micro-interactions (button presses) |
| `motion.fast` | 300ms | Element transitions, state changes |
| `motion.standard` | 400ms | Navigation, section reveals |
| `motion.slow` | 600ms | Hero animations, page transitions |
| `motion.ease` | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Standard easing function |

### Breakpoints
| Token | Value | Target |
|-------|-------|--------|
| `break.sm` | 480px | Mobile phones |
| `break.md` | 768px | Tablets, small laptops |
| `break.lg` | 1024px | Desktop monitors |
| `break.xl` | 1440px | Wide desktops |
| `break.2xl` | 1920px | Ultra-wide displays |

---

## Semantic Tokens (Do Not Use Raw Values)

### Text Styles
```css
--text-hero: {
  font-size: var(--type-3xl);
  font-weight: 900;
  color: var(--color-text-primary);
  line-height: 1.1;
}

--text-headline: {
  font-size: var(--type-2xl);
  font-weight: 900;
  color: var(--color-text-primary);
}

--text-subhead: {
  font-size: var(--type-lg);
  font-weight: 800;
  color: var(--color-text-primary);
}

--text-body: {
  font-size: var(--type-xs);
  font-weight: 400;
  color: var(--color-text-secondary);
  line-height: 1.6;
}

--text-meta: {
  font-size: var(--type-xs);
  font-weight: 600;
  color: var(--color-text-muted);
}

--text-code: {
  font-family: 'Courier New', 'Courier', monospace;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-accent-tech);
  background-color: var(--color-bg-secondary);
  padding: 2px 4px;
  border-radius: 2px;
}

--text-link: {
  color: var(--color-accent-work);
  text-decoration: underline;
  cursor: pointer;
  transition: color var(--motion-fast);
}

--text-link:hover: {
  color: var(--color-accent-tech);
}

--text-link:focus-visible: {
  outline: 2px solid var(--color-accent-tech);
  outline-offset: 2px;
}
```

### Interactive States
```css
--state-default: {
  bg: transparent;
  color: var(--color-text-primary);
  border: 1px solid var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--motion-fast);
}

--state-hover: {
  bg: var(--color-bg-secondary);
  color: var(--color-accent-work);
  border-color: var(--color-accent-work);
  transform: translateY(-2px);
}

--state-focus-visible: {
  outline: 2px solid var(--color-accent-tech);
  outline-offset: 2px;
}

--state-active: {
  bg: var(--color-accent-tech);
  color: var(--color-bg-primary);
  border-color: var(--color-accent-tech);
}

--state-disabled: {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

--state-loading: {
  opacity: 0.7;
  animation: pulse 1s ease-in-out infinite;
}

--state-error: {
  border-color: var(--color-accent-warning);
  box-shadow: inset 0 0 0 1px var(--color-accent-warning);
}
```

### Surface Styles
```css
--surface-card: {
  bg: var(--color-bg-secondary);
  border: 1px solid var(--color-text-muted);
  border-radius: 4px;
  padding: var(--space-md);
  transition: all var(--motion-fast);
}

--surface-code-block: {
  bg: #111111;
  border: 1px solid var(--color-accent-tech);
  border-radius: 2px;
  padding: var(--space-md);
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.6;
  overflow-x: auto;
  color: var(--color-accent-tech);
}

--surface-highlight: {
  bg: rgba(0, 255, 0, 0.05);
  border-left: 4px solid var(--color-accent-tech);
  padding-left: var(--space-sm);
  margin-left: 0;
}

--surface-alert: {
  bg: rgba(255, 170, 0, 0.05);
  border-left: 4px solid var(--color-accent-warning);
  padding: var(--space-sm) var(--space-md);
  border-radius: 2px;
}
```

---

## Component Specifications

### 1. Navigation Bar
**Purpose**: Persistent, accessible wayfinding with logo, nav links, and CTAs.

**Anatomy**:
- Left: Logo/name (clickable, links to homepage)
- Center: Navigation links (hidden on mobile, shown on tablet+)
- Right: Primary CTA button (Resume/GitHub/Contact)

**States & Implementation**:
```javascript
// Default state
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 56px;
  padding: 0 var(--space-lg);
  background: var(--color-bg-primary);
  border-bottom: 1px solid var(--color-text-muted);
  position: sticky;
  top: 0;
  z-index: 1000;
  backdrop-filter: blur(10px);
  background-color: rgba(0, 0, 0, 0.8);
}

// Logo
logo {
  font-size: var(--type-md);
  font-weight: 900;
  color: var(--color-text-primary);
  text-decoration: none;
  transition: color var(--motion-fast);
}

logo:hover {
  color: var(--color-accent-work);
}

logo:focus-visible {
  outline: 2px solid var(--color-accent-tech);
  outline-offset: 2px;
}

// Nav links (desktop)
@media (max-width: 768px) {
  nav-links {
    display: none;
  }
}

nav-links {
  display: flex;
  gap: var(--space-lg);
}

nav-link {
  font-size: var(--type-xs);
  font-weight: 600;
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--motion-fast);
  position: relative;
  padding-bottom: 4px;
}

nav-link:hover {
  color: var(--color-accent-work);
}

nav-link[aria-current="page"] {
  color: var(--color-accent-tech);
  border-bottom: 2px solid var(--color-accent-tech);
}

nav-link:focus-visible {
  outline: 2px solid var(--color-accent-tech);
  outline-offset: 2px;
}

// CTA Button
cta-button {
  display: inline-block;
  padding: 8px 16px;
  background: var(--color-accent-tech);
  color: var(--color-bg-primary);
  font-size: var(--type-xs);
  font-weight: 700;
  border: none;
  border-radius: 2px;
  cursor: pointer;
  transition: all var(--motion-fast);
  text-decoration: none;
}

cta-button:hover {
  opacity: 0.85;
  transform: translateY(-2px);
}

cta-button:focus-visible {
  outline: 2px solid var(--color-accent-work);
  outline-offset: 2px;
}

cta-button:active {
  transform: translateY(0);
}

// Hamburger menu (mobile)
@media (max-width: 768px) {
  hamburger {
    display: flex;
    flex-direction: column;
    gap: 4px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
  }

  hamburger span {
    width: 24px;
    height: 2px;
    background: var(--color-text-primary);
    border-radius: 1px;
    transition: all var(--motion-fast);
  }

  hamburger[aria-expanded="true"] span:nth-child(1) {
    transform: rotate(45deg) translateY(10px);
  }

  hamburger[aria-expanded="true"] span:nth-child(2) {
    opacity: 0;
  }

  hamburger[aria-expanded="true"] span:nth-child(3) {
    transform: rotate(-45deg) translateY(-10px);
  }

  hamburger:focus-visible {
    outline: 2px solid var(--color-accent-tech);
    outline-offset: 2px;
  }
}
```

**Keyboard & A11y**:
- Tab order: Logo → Nav links (if visible) → CTA button → Hamburger (mobile)
- All links must have visible focus indicators
- Hamburger button: `aria-label="Navigation Menu"`, `aria-expanded` toggles
- Current page link: `aria-current="page"`
- Skip-to-content link (hidden, visible on focus)

**Responsive**:
- **Desktop (1024px+)**: Full nav visible, links spaced, CTA visible
- **Tablet (768px–1023px)**: Nav links hidden, hamburger visible, logo + CTA visible
- **Mobile (< 768px)**: Logo + hamburger only, drawer nav on click

**Content Examples**:
- Logo: "aaditya" or "AJ"
- Nav Links: "Projects", "Experience", "Contact"
- CTA: "Resume", "GitHub", "Contact"

---

### 2. Hero Section
**Purpose**: Bold, immediate introduction with headline, role, optional animated avatar, and CTAs.

**Anatomy**:
- Headline (type.3xl)
- Subheadline with role (type.lg)
- Optional animated avatar or accent graphic (GIF, 120px circle)
- Call-to-action buttons or scroll indicator

**States & Implementation**:
```javascript
hero {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: var(--color-bg-primary);
  padding: var(--space-xl);
  animation: fade-in var(--motion-slow) ease-out;
  overflow: hidden;
}

@media (max-height: 600px) {
  hero {
    height: 80vh;
    padding: var(--space-lg);
  }
}

hero-headline {
  font-size: var(--type-3xl);
  font-weight: 900;
  color: var(--color-text-primary);
  margin: 0;
  margin-bottom: var(--space-md);
  line-height: 1.1;
  max-width: 90vw;
  word-break: break-word;
}

@media (max-width: 768px) {
  hero-headline {
    font-size: var(--type-xl);
  }
}

hero-subheadline {
  font-size: var(--type-lg);
  font-weight: 700;
  color: var(--color-text-secondary);
  max-width: 60ch;
  line-height: 1.4;
  margin: 0;
  margin-bottom: var(--space-lg);
}

@media (max-width: 768px) {
  hero-subheadline {
    font-size: var(--type-sm);
    max-width: 50ch;
  }
}

hero-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  margin-top: var(--space-lg);
  display: block;
  animation: float-in var(--motion-standard) cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 8px 32px rgba(0, 255, 0, 0.1);
}

@media (max-width: 768px) {
  hero-avatar {
    width: 80px;
    height: 80px;
  }
}

// Animations
@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes float-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

// Scroll indicator
scroll-indicator {
  position: absolute;
  bottom: var(--space-lg);
  font-size: var(--type-xs);
  color: var(--color-text-muted);
  animation: pulse 2s infinite;
}

@media (prefers-reduced-motion: reduce) {
  hero-avatar {
    animation: none;
  }
  scroll-indicator {
    animation: none;
  }
}
```

**Keyboard & A11y**:
- Headline must be semantic `<h1>`
- Subheadline should not be a heading (use `<p>`)
- Avatar must have meaningful alt text (e.g., `alt="Aaditya Jaiswar"`)
- CTA buttons are keyboard accessible
- Scroll indicator is text-based (not pure visual)

**Content Examples**:
- Headline: "Hi, I'm Aaditya"
- Subheadline: "Backend engineer building AI-powered health tech at Periscope Tech. Database optimization, cloud migrations, health tech."
- Avatar: Circular profile photo or animated GIF

---

### 3. Project Card
**Purpose**: Showcase individual projects in a scannable grid with image, title, description, and tech stack.

**Anatomy**:
- Thumbnail image (16:9 aspect ratio)
- Project title (type.md)
- Short description (2–3 lines)
- Tech stack badges
- Link/CTA

**States & Implementation**:
```javascript
project-card {
  display: block;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-text-muted);
  border-radius: 4px;
  padding: var(--space-md);
  transition: all var(--motion-fast);
  cursor: pointer;
  text-decoration: none;
  color: inherit;
}

project-card:hover {
  border-color: var(--color-accent-work);
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 159, 255, 0.15);
}

project-card:focus-visible {
  outline: 2px solid var(--color-accent-tech);
  outline-offset: 2px;
}

project-card:active {
  transform: translateY(-2px);
}

project-image {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 2px;
  margin-bottom: var(--space-sm);
  display: block;
}

project-title {
  font-size: var(--type-md);
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0;
  margin-bottom: var(--space-xs);
  line-height: 1.2;
}

project-description {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  line-height: 1.5;
  margin: 0;
  margin-bottom: var(--space-sm);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

tech-badge {
  display: inline-block;
  background: var(--color-accent-tech);
  color: var(--color-bg-primary);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 2px;
  margin-right: var(--space-xs);
  margin-bottom: var(--space-xs);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

tech-badge.secondary {
  background: var(--color-bg-secondary);
  color: var(--color-accent-work);
  border: 1px solid var(--color-accent-work);
}

tech-badge.success {
  background: var(--color-bg-secondary);
  color: var(--color-accent-success);
  border: 1px solid var(--color-accent-success);
}
```

**Grid Layout**:
```javascript
projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-lg);
  margin-bottom: var(--space-2xl);
}

@media (max-width: 1024px) {
  projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  projects-grid {
    grid-template-columns: 1fr;
  }
}
```

**Keyboard & A11y**:
- Entire card is focusable (use `<a>` or button with role)
- Tab to focus card
- Enter/Space to navigate to detail
- Image has meaningful alt text (e.g., "Vivotal AI Dashboard Screenshot")
- Card label: `aria-label="Project: Vivotal AI Health Summary Feature – Backend optimization"`

**Content Limits**:
- Title: ≤ 40 characters
- Description: ≤ 60 characters (fits 2-line clamp)
- Tech badges: 2–4 per card

---

### 4. Case Study / Project Detail Page
**Purpose**: Deep-dive into a single project with problem, solution, technical approach, and outcomes.

**Anatomy**:
- Hero image (full-width, 16:9 or full-height on mobile)
- Title (type.2xl)
- Meta info (date, role, status, links)
- Problem statement (type.md + body)
- Solution overview with sections
- Code snippet (optional)
- Metrics / results
- Related projects (links)

**States & Implementation**:
```javascript
article {
  max-width: 900px;
  margin: 0 auto;
  padding: var(--space-xl);
}

@media (max-width: 768px) {
  article {
    padding: var(--space-lg);
  }
}

project-hero {
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  margin-bottom: var(--space-xl);
  height: 50vh;
  object-fit: cover;
  display: block;
}

@media (max-width: 768px) {
  project-hero {
    height: 30vh;
  }
}

article-title {
  font-size: var(--type-2xl);
  font-weight: 900;
  color: var(--color-text-primary);
  line-height: 1.2;
  margin: 0;
  margin-bottom: var(--space-md);
}

meta-info {
  display: flex;
  gap: var(--space-md);
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  border-bottom: 1px solid var(--color-text-muted);
  padding-bottom: var(--space-md);
  margin-bottom: var(--space-lg);
  flex-wrap: wrap;
}

meta-item {
  display: flex;
  gap: var(--space-xs);
  align-items: center;
}

meta-label {
  color: var(--color-text-muted);
  font-weight: 600;
  text-transform: uppercase;
  font-size: 10px;
  letter-spacing: 0.5px;
}

section-heading {
  font-size: var(--type-lg);
  font-weight: 800;
  color: var(--color-text-primary);
  margin-top: var(--space-xl);
  margin-bottom: var(--space-md);
  border-left: 4px solid var(--color-accent-tech);
  padding-left: var(--space-sm);
}

section-body {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  line-height: 1.8;
  margin-bottom: var(--space-lg);
  max-width: 65ch;
}

section-body a {
  color: var(--color-accent-work);
  text-decoration: underline;
  transition: color var(--motion-fast);
}

section-body a:hover {
  color: var(--color-accent-tech);
}

section-body a:focus-visible {
  outline: 2px solid var(--color-accent-tech);
  outline-offset: 2px;
}

code-block {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-accent-tech);
  border-radius: 2px;
  padding: var(--space-md);
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  line-height: 1.6;
  margin-bottom: var(--space-lg);
  color: var(--color-accent-tech);
}

code-block pre {
  margin: 0;
  white-space: pre;
}

metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
}

metric-card {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-accent-success);
  border-left: 4px solid var(--color-accent-success);
  padding: var(--space-md);
  border-radius: 2px;
}

metric-value {
  font-size: var(--type-lg);
  font-weight: 800;
  color: var(--color-accent-success);
}

metric-label {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  margin-top: var(--space-xs);
}

// Learn more button
learn-more-link {
  display: inline-block;
  margin-top: var(--space-md);
  padding: 12px 20px;
  background: var(--color-accent-work);
  color: var(--color-bg-primary);
  font-weight: 700;
  font-size: var(--type-xs);
  text-decoration: none;
  border-radius: 2px;
  transition: all var(--motion-fast);
}

learn-more-link:hover {
  opacity: 0.85;
  transform: translateY(-2px);
}

learn-more-link:focus-visible {
  outline: 2px solid var(--color-accent-tech);
  outline-offset: 2px;
}
```

**Keyboard & A11y**:
- Semantic HTML: `<article>`, `<h1>` (title), `<h2>` (sections)
- Links have descriptive text
- Code blocks are in `<pre><code>` with `lang` attribute
- Images have alt text
- Meta info uses `<time>` element with `datetime` attribute

---

### 5. Skill / Tech Stack Section
**Purpose**: Display technical competencies grouped by category.

**Anatomy**:
- Category label (Infrastructure, Languages, Specialties, etc.)
- Skill pills/badges
- Optional: proficiency level or years

**States & Implementation**:
```javascript
skills-section {
  margin-bottom: var(--space-lg);
}

skills-category-label {
  font-size: var(--type-sm);
  font-weight: 600;
  color: var(--color-text-secondary);
  margin-top: var(--space-md);
  margin-bottom: var(--space-sm);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

skills-container {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

skill-pill {
  display: inline-block;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-accent-tech);
  color: var(--color-accent-tech);
  padding: 8px 12px;
  border-radius: 20px;
  font-size: var(--type-xs);
  font-weight: 600;
  transition: all var(--motion-fast);
  cursor: default;
}

skill-pill:hover {
  background: var(--color-accent-tech);
  color: var(--color-bg-primary);
  border-color: var(--color-accent-tech);
}

skill-pill.secondary {
  border-color: var(--color-accent-work);
  color: var(--color-accent-work);
}

skill-pill.secondary:hover {
  background: var(--color-accent-work);
  color: var(--color-bg-primary);
}

skill-pill.highlight {
  border-color: var(--color-accent-success);
  color: var(--color-accent-success);
  background: rgba(0, 204, 136, 0.05);
}

skill-pill.highlight:hover {
  background: var(--color-accent-success);
  color: var(--color-bg-primary);
}
```

**Categories for Aaditya's Portfolio**:
- **Infrastructure**: Kubernetes, Docker, Terraform, Azure, Google Cloud, PostgreSQL, PgBouncer
- **Languages**: Python, TypeScript, JavaScript, SQL, Go (if applicable)
- **Frameworks & Libraries**: FastAPI, SQLAlchemy, React, Node.js, Anthropic API
- **Specialties**: Database Optimization, Microservices, AI Integration, Health Tech, Cloud Migrations, Performance Tuning, Connection Pool Management

---

### 6. Timeline / Experience Section
**Purpose**: Chronological view of career milestones and roles.

**Anatomy**:
- Vertical timeline (desktop) or horizontal cards (mobile)
- Year/date markers
- Company/role title
- Description
- Key accomplishments (bullet list)

**States & Implementation**:
```javascript
timeline-container {
  position: relative;
  padding-left: var(--space-lg);
}

timeline-line {
  position: absolute;
  left: 12px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--color-accent-tech);
  opacity: 0.3;
}

@media (max-width: 768px) {
  timeline-container {
    padding-left: 0;
  }

  timeline-line {
    display: none;
  }
}

timeline-item {
  position: relative;
  margin-bottom: var(--space-lg);
  padding-left: var(--space-lg);
}

@media (max-width: 768px) {
  timeline-item {
    padding-left: 0;
    background: var(--color-bg-secondary);
    border: 1px solid var(--color-text-muted);
    padding: var(--space-md);
    border-radius: 2px;
  }
}

timeline-dot {
  position: absolute;
  left: -6px;
  top: 6px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--color-bg-primary);
  border: 2px solid var(--color-accent-tech);
  box-shadow: 0 0 0 4px var(--color-bg-primary);
}

@media (max-width: 768px) {
  timeline-dot {
    display: none;
  }
}

timeline-date {
  font-size: var(--type-xs);
  color: var(--color-accent-tech);
  font-weight: 600;
  margin-bottom: 4px;
}

timeline-title {
  font-size: var(--type-md);
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0;
  margin-bottom: var(--space-xs);
}

timeline-company {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  margin: 0;
  margin-bottom: var(--space-xs);
}

timeline-description {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin: 0;
  margin-bottom: var(--space-sm);
}

timeline-accomplishments {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  list-style: none;
  padding: 0;
  margin: 0;
  border-left: 2px solid var(--color-accent-work);
  padding-left: var(--space-md);
}

accomplishment-item {
  margin-bottom: 6px;
  line-height: 1.5;
}

accomplishment-item::before {
  content: "→ ";
  color: var(--color-accent-work);
  font-weight: 600;
  margin-right: 4px;
}
```

**Content Examples for Aaditya**:
- **Periscope Tech** (Current)
  - Title: Backend Engineer, AI Features
  - Focus: Vivotal AI health summary feature, response contract system design, database optimization
  - Accomplishments: Debugged connection exhaustion issue, implemented pool configuration, designed graceful data fallback

---

### 7. Contact / CTA Section
**Purpose**: Clear, prominent call-to-action for reaching out.

**Anatomy**:
- Headline ("Let's Work Together", "Get In Touch", etc.)
- Contact methods (email, LinkedIn, GitHub, phone)
- Optional contact form
- Social links

**States & Implementation**:
```javascript
cta-container {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-text-muted);
  padding: var(--space-xl);
  border-radius: 4px;
  text-align: center;
  margin-top: var(--space-2xl);
}

@media (max-width: 768px) {
  cta-container {
    padding: var(--space-lg);
  }
}

cta-headline {
  font-size: var(--type-xl);
  font-weight: 900;
  color: var(--color-text-primary);
  margin: 0;
  margin-bottom: var(--space-lg);
}

contact-methods {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: var(--space-lg);
}

contact-method-link {
  display: inline-block;
  color: var(--color-accent-work);
  text-decoration: underline;
  font-size: var(--type-xs);
  font-weight: 600;
  transition: color var(--motion-fast);
  padding: 4px;
}

contact-method-link:hover {
  color: var(--color-accent-tech);
}

contact-method-link:focus-visible {
  outline: 2px solid var(--color-accent-tech);
  outline-offset: 2px;
}

// Social links
social-links {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
  margin-top: var(--space-lg);
}

social-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-text-muted);
  border-radius: 50%;
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: all var(--motion-fast);
  background: transparent;
}

social-icon:hover {
  border-color: var(--color-accent-work);
  color: var(--color-accent-work);
  transform: translateY(-4px);
}

social-icon:focus-visible {
  outline: 2px solid var(--color-accent-tech);
  outline-offset: 2px;
}

social-icon svg {
  width: 20px;
  height: 20px;
  fill: currentColor;
}
```

---

## Accessibility Checklist

### Contrast (WCAG 2.2 AA)
- [ ] Primary text (color.text.primary) on bg.primary: 21:1 ✓
- [ ] Secondary text (color.text.secondary) on bg.primary: 7.5:1 ✓
- [ ] All accent colors meet 4.5:1 minimum

### Keyboard Navigation
- [ ] All interactive elements are focusable (buttons, links, form inputs)
- [ ] Tab order follows logical reading order
- [ ] Focus indicators are visible on all elements
- [ ] Can close menus with Escape key
- [ ] No keyboard traps (elements that trap focus)

### Screen Reader
- [ ] Semantic HTML: `<nav>`, `<main>`, `<article>`, `<footer>`, `<h1>–<h6>`
- [ ] Images have meaningful alt text (not "image" or "photo")
- [ ] Decorative images use `alt=""`
- [ ] Form inputs have `<label>` elements
- [ ] Links have descriptive text (not "click here")
- [ ] ARIA used correctly (no `role` abuse, `aria-label` for icons)

### Motion
- [ ] All animations respect `prefers-reduced-motion: reduce`
- [ ] No auto-playing video or audio
- [ ] No blinking or flashing content (> 3 Hz)

### Responsive
- [ ] Mobile-first design (works on 320px screens)
- [ ] Touch targets are ≥ 48px (for mobile)
- [ ] No horizontal scroll
- [ ] Typography scales appropriately

---

## Anti-Patterns & Prohibited Implementations

### Typography
- ✗ Do not use custom sizes outside the defined scale
- ✗ Do not set font-weight < 400
- ✗ Do not exceed 65 characters per line
- ✗ Do not use animated text

### Layout
- ✗ Do not use tables for layout
- ✗ Do not hide content with `display: none` for responsive
- ✗ Do not create horizontal scroll on mobile
- ✗ Do not use fixed-width layouts

### Color & Contrast
- ✗ Do not use color alone to convey state
- ✗ Do not create low-contrast text
- ✗ Do not use more than 3 accent colors per page

### Forms
- ✗ Do not use placeholder as label
- ✗ Do not disable form validation
- ✗ Do not hide error messages

### Navigation
- ✗ Do not use ambiguous link text
- ✗ Do not open links in new tabs without warning
- ✗ Do not nest navigation > 2 levels deep

### Images
- ✗ Do not use text inside images
- ✗ Do not auto-play video/audio
- ✗ Do not use blinking content

---

## Implementation Workflow

### Phase 1: Setup (Week 1)
1. Create CSS custom properties file with all tokens
2. Set up responsive breakpoints
3. Create base reset and utilities
4. Test color contrast with WAVE or Axe
5. Create skip-to-content link

### Phase 2: Components (Week 2–3)
1. Navigation (desktop + mobile hamburger)
2. Hero section (headline + subheadline + avatar)
3. Project card (image + title + description + tech badges)
4. Timeline (desktop + mobile cards)
5. Contact CTA section

### Phase 3: Pages (Week 4–5)
1. Homepage (hero + featured projects + CTA)
2. Projects/work page (full grid)
3. Project detail page (case study template)
4. About/experience page (timeline + skills)
5. Contact page (form + social links)

### Phase 4: Polish & Testing (Week 6)
1. Keyboard navigation across all pages
2. Focus indicators on all interactive elements
3. Screen reader testing (NVDA, JAWS, VoiceOver)
4. Contrast validation (WCAG AA)
5. Performance optimization (Lighthouse)
6. Mobile testing (iOS Safari, Android Chrome)

---

## Tech Stack Recommendations

### Frontend
- **Framework**: React (TypeScript), Vue 3, or vanilla JS (keep it lightweight)
- **Styling**: CSS Modules, Tailwind CSS (with custom token map), or vanilla CSS with custom properties
- **State Management**: Context API or Zustand (minimal)
- **Build Tool**: Vite or Next.js

### Content Management
- **Option 1**: Static JSON files in `/data` folder (simplest)
- **Option 2**: Headless CMS (Contentful, Sanity, Strapi) for projects/case studies
- **Option 3**: GitHub-based (Markdown files with frontmatter)

### Hosting
- Vercel, Netlify, or GitHub Pages
- Custom domain via Namecheap, GoDaddy, or Google Domains

### Analytics
- Plausible or Fathom (privacy-respecting, no cookies)

### SEO & Performance
- Lighthouse CI integration
- Sitemaps and robots.txt
- Meta tags per page
- Open Graph images for social sharing

---

## Quality Gates

### Visual QA
- [ ] No hardcoded hex values, only CSS tokens
- [ ] No inline styles; all styling in CSS files
- [ ] All colors use semantic tokens
- [ ] All spacing uses semantic tokens
- [ ] Hover states are visually distinct
- [ ] Focus states have 2px outline with accent.tech
- [ ] Active states use accent.tech background

### Responsive QA
- [ ] Works on 320px, 480px, 768px, 1024px, 1440px viewports
- [ ] No horizontal scroll
- [ ] Images scale without distortion
- [ ] Typography scales per breakpoint
- [ ] Hero section appropriate height per device
- [ ] Navigation responsive and accessible on all sizes

### Accessibility QA
- [ ] All text meets 4.5:1 contrast
- [ ] All interactive elements keyboard accessible
- [ ] Tab order is logical
- [ ] Focus indicators visible on all elements
- [ ] Form inputs have labels
- [ ] All images have alt text
- [ ] Semantic HTML used throughout
- [ ] Animations respect prefers-reduced-motion

### Performance QA
- [ ] Lighthouse score > 90 (all metrics)
- [ ] Page load < 3 seconds on 4G
- [ ] Images optimized (WebP, lazy-loaded)
- [ ] No unused CSS or JavaScript
- [ ] Cumulative Layout Shift < 0.1

### Content QA
- [ ] No typos or grammatical errors
- [ ] All project titles < 40 characters
- [ ] All project descriptions < 60 characters
- [ ] All tech terms accurate
- [ ] All links have descriptive text
- [ ] All dates and achievements factual

---

## Resources & References
- WCAG 2.2 AA Guidelines: https://www.w3.org/WAI/WCAG22/quickref/
- Semantic HTML: https://html.spec.whatwg.org/
- Keyboard Accessibility: https://webaim.org/articles/keyboard/
- Screen Reader Testing: https://www.nvaccess.org/, JAWS, VoiceOver
- Design System Reference: AadityaAadityaAaditya.com (Aaditya Jaiswar's portfolio)

<!-- TYPEUI_SH_MANAGED_END -->
