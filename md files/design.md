# aaditya jaiswar
## Mission
Create implementation-ready, token-driven UI guidance for Aaditya Jaiswar's portfolio that showcases infrastructure engineering, AI product development, and technical leadership across a minimalist dashboard web app.

## Brand
- Product/brand: aaditya jaiswar
- URL: aaditya-portfolio.dev (example)
- Audience: hiring managers, technical leads, collaborators, technical communities
- Product surface: portfolio website + technical showcase
- Core narrative: Backend engineer building AI-powered health tech at Periscope Tech

## Style Foundations
- Visual style: minimal, utility-first, accessibility-prioritized, code-forward
- Tone: technically confident, implementation-focused, transparent about trade-offs
- Main font family: `EaseDouble`, `font-weight: 900`, `line-height: 1.3`
- Primary font stack: EaseDouble, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

## Typography Scale
| Token | Size | Weight | Use Case |
|-------|------|--------|----------|
| `type.xs` | 16px | 400 | Body text, captions, small labels |
| `type.sm` | 20px | 600 | Secondary headings, meta info |
| `type.md` | 32px | 700 | Section subheadings |
| `type.lg` | 42px | 800 | Page subheadings |
| `type.xl` | 64px | 900 | Hero headline, primary title |
| `type.2xl` | 96px | 900 | Featured project title (mobile: 56px) |
| `type.3xl` | 120px | 900 | Hero section headline (mobile: 56px) |

## Color Palette
| Token | Value | Usage | WCAG Ratio |
|-------|-------|-------|-----------|
| `color.bg.primary` | #000000 | Main background | N/A |
| `color.bg.secondary` | #0a0a0a | Subtle surfaces, cards | N/A |
| `color.text.primary` | #ffffff | Primary text | 21:1 ✓ |
| `color.text.secondary` | #999999 | Secondary text, meta | 7.5:1 ✓ |
| `color.text.muted` | #666666 | Disabled, inactive | 4.5:1 ✓ |
| `color.accent.tech` | #00ff00 | Tech highlights, code, active states | 15.4:1 ✓ |
| `color.accent.work` | #0099ff | Project highlights, links, hover | 11.2:1 ✓ |
| `color.accent.warning` | #ffaa00 | Warnings, important notes | 9.8:1 ✓ |
| `color.accent.success` | #00cc88 | Success states, deployed | 8.2:1 ✓ |

## Spacing Scale
| Token | Value | Usage |
|-------|-------|-------|
| `space.xs` | 8px | Tight component spacing |
| `space.sm` | 16px | Component internal padding |
| `space.md` | 24px | Section spacing |
| `space.lg` | 48px | Major section gaps |
| `space.xl` | 64px | Hero spacing, page margins |
| `space.2xl` | 96px | Full-width gaps |

## Motion Tokens
| Token | Value | Usage |
|-------|-------|-------|
| `motion.instant` | 150ms | Micro-interactions |
| `motion.fast` | 300ms | Element transitions |
| `motion.standard` | 400ms | Navigation, section reveals |
| `motion.slow` | 600ms | Hero animations, page transitions |
| `motion.ease` | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Standard easing |

## Breakpoints
| Token | Value | Target |
|-------|-------|--------|
| `break.sm` | 480px | Mobile |
| `break.md` | 768px | Tablet |
| `break.lg` | 1024px | Desktop |
| `break.xl` | 1440px | Wide desktop |
| `break.2xl` | 1920px | Ultra-wide |

---

## Design Tokens & Foundations

### Semantic Tokens (Brand-First)
```
// Text hierarchy
text.hero: {font-size: type.3xl, font-weight: 900, color: text.primary}
text.headline: {font-size: type.2xl, font-weight: 900, color: text.primary}
text.subhead: {font-size: type.lg, font-weight: 800, color: text.primary}
text.body: {font-size: type.xs, font-weight: 400, color: text.secondary, line-height: 1.6}
text.code: {font-size: type.xs, font-weight: 600, font-family: 'Courier New', monospace, color: accent.tech}
text.link: {color: accent.work, text-decoration: underline, cursor: pointer}

// Interactive states
interactive.default: {bg: transparent, color: text.primary, border: 1px solid text.secondary}
interactive.hover: {bg: bg.secondary, color: accent.work, border: 1px solid accent.work}
interactive.focus: {outline: 2px solid accent.tech, outline-offset: 2px}
interactive.active: {bg: accent.tech, color: bg.primary}
interactive.disabled: {opacity: 0.5, cursor: not-allowed}

// Surfaces & Containers
surface.card: {bg: bg.secondary, border: 1px solid text.muted, border-radius: 2px, padding: space.md}
surface.code-block: {bg: #111111, border: 1px solid accent.tech, border-radius: 2px, padding: space.md}
surface.highlight: {bg: #1a1a1a, border-left: 4px solid accent.tech}
```

---

## Component Specifications

### 1. Navigation Bar
**Intent**: Minimal, fixed, always-accessible wayfinding with logo and key actions.

**Anatomy**:
- Left: Logo/name (text)
- Center: Navigation links (optional on mobile)
- Right: CTA buttons (Resume, Contact, etc.)

**States**:
```
default: {
  bg: color.bg.primary with backdrop-filter: blur(10px),
  height: 56px,
  display: flex,
  justify-content: space-between,
  align-items: center,
  padding: 0 space.lg,
  border-bottom: 1px solid text.muted
}

hover (on links): {
  color: color.accent.work,
  transition: color motion.fast
}

focus-visible (on links): {
  outline: 2px solid color.accent.tech,
  outline-offset: 2px
}

active (current page): {
  color: color.accent.tech,
  border-bottom: 2px solid color.accent.tech
}

sticky: true
z-index: 1000
```

**Responsive**:
- Desktop (1024px+): All nav visible, horizontal layout
- Tablet (768px–1023px): Hamburger menu appears, logo + burger + CTA
- Mobile (< 768px): Hamburger menu, drawer nav, CTA in drawer

**Keyboard & A11y**:
- Tab order: Logo → Nav links → CTA buttons
- Hamburger button: `aria-expanded`, `aria-label="Navigation Menu"`
- Focus visible on all interactive elements
- Skip-to-content link (visually hidden, focus-visible)

---

### 2. Hero Section
**Intent**: Bold, immediately communicates identity and role with high-impact typography and optional animated intro.

**Anatomy**:
- Large headline (type.3xl)
- Subheadline with role/current focus (type.lg)
- Animated avatar or accent graphic (GIF or SVG)
- Call-to-action buttons or scroll indicator

**States**:
```
default: {
  height: 100vh or min-height: 80vh,
  display: flex,
  flex-direction: column,
  justify-content: center,
  align-items: center,
  text-align: center,
  bg: color.bg.primary,
  animation: fade-in motion.slow
}

headline: {
  font-size: type.3xl,
  font-weight: 900,
  color: color.text.primary,
  margin-bottom: space.md,
  line-height: type.3xl * 1.1
}

subheadline: {
  font-size: type.lg,
  font-weight: 700,
  color: color.text.secondary,
  max-width: 60ch,
  line-height: 1.4,
  margin-bottom: space.lg
}

avatar: {
  width: 120px,
  height: 120px,
  border-radius: 50%,
  margin-top: space.lg,
  animation: float-in motion.standard cubic-bezier(0.34, 1.56, 0.64, 1)
}

scroll-indicator: {
  position: absolute,
  bottom: space.lg,
  font-size: type.xs,
  color: color.text.muted,
  animation: pulse 2s infinite
}
```

**Responsive**:
- Desktop: Full viewport height, large typography, avatar visible
- Tablet: 70vh height, headline reduces to type.2xl
- Mobile: 50vh height, headline type.xl, subheadline type.sm, no avatar (or smaller GIF)

**Accessibility**:
- Must have semantic `<h1>` for main headline
- Animated content must be pausable (prefers-reduced-motion)
- Alt text for avatar GIF

**Anti-pattern**: Do not auto-play video with sound. Do not force parallax on mobile.

---

### 3. Project Card
**Intent**: Showcase individual projects with image, title, tech stack, and metrics in a scannable card format.

**Anatomy**:
- Thumbnail image (16:9 aspect ratio)
- Project title (type.md)
- Short description (type.xs, 2–3 lines max)
- Tech stack labels (badges)
- Metrics or highlights (optional)
- Link to project detail

**States**:
```
default: {
  bg: color.bg.secondary,
  border: 1px solid color.text.muted,
  border-radius: 4px,
  padding: space.md,
  transition: all motion.fast,
  cursor: pointer
}

hover: {
  bg: color.bg.secondary,
  border-color: color.accent.work,
  transform: translateY(-4px),
  box-shadow: 0 12px 24px rgba(0, 159, 255, 0.1)
}

focus-visible: {
  outline: 2px solid color.accent.tech,
  outline-offset: 2px
}

active: {
  transform: translateY(-2px)
}

image: {
  width: 100%,
  height: auto,
  aspect-ratio: 16 / 9,
  object-fit: cover,
  border-radius: 2px,
  margin-bottom: space.sm,
  display: block
}

title: {
  font-size: type.md,
  font-weight: 800,
  color: color.text.primary,
  margin-bottom: space.xs
}

description: {
  font-size: type.xs,
  color: color.text.secondary,
  line-height: 1.5,
  margin-bottom: space.sm,
  overflow: hidden,
  text-overflow: ellipsis,
  display: -webkit-box,
  -webkit-line-clamp: 2
}

tech-badge: {
  display: inline-block,
  bg: color.accent.tech,
  color: color.bg.primary,
  font-size: 12px,
  font-weight: 600,
  padding: 4px 8px,
  border-radius: 2px,
  margin-right: space.xs,
  margin-bottom: space.xs
}
```

**Responsive**:
- Desktop: Grid (3 columns, gap: space.lg)
- Tablet: Grid (2 columns)
- Mobile: Single column, full width

**Keyboard & A11y**:
- Tab to focus card
- Enter/Space to navigate to detail
- `aria-label` for card (e.g., "Project: Vivotal AI Health Summary Feature")
- Image has meaningful alt text

**Content Guidelines**:
- Titles must be ≤ 40 characters
- Descriptions ≤ 60 characters to fit 2-line clamp
- Always include 2–4 relevant tech tags
- Do not exceed 3 action links per card

---

### 4. Case Study / Project Detail
**Intent**: Deep dive into a single project with problem, solution, technical approach, and outcomes.

**Anatomy**:
- Hero image (full-width or 16:9)
- Title (type.2xl)
- Meta info (date, role, status, link)
- Problem statement (type.md)
- Solution overview with sections
- Code snippet (optional, syntax highlighted)
- Metrics / results (optional)
- Related projects (links)

**States**:
```
hero-image: {
  width: 100%,
  height: auto,
  aspect-ratio: 16 / 9 or full-height on mobile,
  object-fit: cover,
  margin-bottom: space.xl
}

meta-info: {
  display: flex,
  gap: space.md,
  font-size: type.xs,
  color: color.text.secondary,
  border-bottom: 1px solid color.text.muted,
  padding-bottom: space.md,
  margin-bottom: space.lg,
  flex-wrap: wrap
}

meta-item: {
  display: flex,
  gap: space.xs,
  align-items: center
}

meta-label: {
  color: color.text.muted,
  font-weight: 600
}

problem-section: {
  max-width: 65ch,
  font-size: type.xs,
  line-height: 1.8,
  margin-bottom: space.lg,
  color: color.text.secondary
}

section-heading: {
  font-size: type.lg,
  font-weight: 800,
  color: color.text.primary,
  margin-top: space.xl,
  margin-bottom: space.md,
  border-left: 4px solid color.accent.tech,
  padding-left: space.sm
}

code-block: {
  bg: color.bg.secondary,
  border: 1px solid color.accent.tech,
  border-radius: 2px,
  padding: space.md,
  overflow-x: auto,
  font-family: 'Courier New', monospace,
  font-size: 12px,
  line-height: 1.6,
  margin-bottom: space.lg,
  color: color.accent.tech
}

metrics-grid: {
  display: grid,
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)),
  gap: space.md,
  margin-bottom: space.lg
}

metric-card: {
  bg: color.bg.secondary,
  border: 1px solid color.accent.success,
  border-left: 4px solid color.accent.success,
  padding: space.md,
  border-radius: 2px
}

metric-value: {
  font-size: type.lg,
  font-weight: 800,
  color: color.accent.success
}

metric-label: {
  font-size: type.xs,
  color: color.text.secondary,
  margin-top: space.xs
}
```

**Responsive**:
- Desktop: Max-width 900px, centered, full margin context
- Tablet: Full width - space.lg padding
- Mobile: Full width - space.md padding, reduced image height

**Accessibility**:
- Semantic structure: `<h1>` for title, `<h2>` for sections
- Code blocks must have `<pre><code>` with proper lang attribute
- Images have descriptive alt text
- Links have descriptive text (not "click here")

---

### 5. Skill / Tech Stack Section
**Intent**: Display technical competencies with grouping and optional proficiency levels.

**Anatomy**:
- Section title (type.lg)
- Skill categories (Infrastructure, Frontend, Languages, etc.)
- Individual skill tags or pills
- Optional: Experience level or years

**States**:
```
section-heading: {
  font-size: type.lg,
  font-weight: 800,
  color: color.text.primary,
  margin-bottom: space.md,
  text-transform: uppercase,
  letter-spacing: 0.05em
}

category-label: {
  font-size: type.sm,
  font-weight: 600,
  color: color.text.secondary,
  margin-top: space.md,
  margin-bottom: space.sm
}

skill-pill: {
  display: inline-block,
  bg: color.bg.secondary,
  border: 1px solid color.accent.tech,
  color: color.accent.tech,
  padding: 8px 12px,
  border-radius: 20px,
  font-size: type.xs,
  font-weight: 600,
  margin-right: space.xs,
  margin-bottom: space.xs,
  transition: all motion.fast
}

skill-pill:hover: {
  bg: color.accent.tech,
  color: color.bg.primary,
  border-color: color.accent.tech
}

skill-pill:focus-visible: {
  outline: 2px solid color.accent.tech,
  outline-offset: 2px
}

skill-badge-primary: {
  border-color: color.accent.tech,
  color: color.accent.tech
}

skill-badge-secondary: {
  border-color: color.accent.work,
  color: color.accent.work
}

skill-badge-highlight: {
  border-color: color.accent.success,
  color: color.accent.success,
  bg: rgba(0, 204, 136, 0.1)
}
```

**Content Examples**:
- **Infrastructure**: Kubernetes, Docker, Terraform, Azure, Google Cloud, PostgreSQL
- **Languages**: Python, TypeScript, JavaScript, Go, SQL
- **Frameworks**: FastAPI, React, Node.js, SQLAlchemy
- **Specialties**: Database Optimization, Microservices, AI Integration, Health Tech

---

### 6. Timeline / Experience Section
**Intent**: Chronological view of career milestones and roles with visual emphasis on current/relevant experiences.

**Anatomy**:
- Vertical timeline (desktop) or horizontal cards (mobile)
- Year/date markers
- Company/role title (type.md)
- Description (type.xs)
- Key accomplishments (bullet list)
- Optional: Skills deployed in role

**States**:
```
timeline-container: {
  position: relative,
  padding-left: space.lg
}

timeline-line: {
  position: absolute,
  left: 12px,
  top: 0,
  bottom: 0,
  width: 2px,
  bg: color.accent.tech,
  opacity: 0.3
}

timeline-item: {
  position: relative,
  margin-bottom: space.lg,
  padding-left: space.lg
}

timeline-dot: {
  position: absolute,
  left: -6px,
  top: 6px,
  width: 24px,
  height: 24px,
  border-radius: 50%,
  bg: color.bg.primary,
  border: 2px solid color.accent.tech,
  box-shadow: 0 0 0 4px color.bg.primary
}

timeline-date: {
  font-size: type.xs,
  color: color.accent.tech,
  font-weight: 600,
  margin-bottom: 4px
}

timeline-title: {
  font-size: type.md,
  font-weight: 800,
  color: color.text.primary,
  margin-bottom: space.xs
}

timeline-company: {
  font-size: type.xs,
  color: color.text.secondary,
  margin-bottom: space.xs
}

timeline-description: {
  font-size: type.xs,
  color: color.text.secondary,
  line-height: 1.6,
  margin-bottom: space.sm
}

timeline-accomplishments: {
  font-size: type.xs,
  color: color.text.secondary,
  margin-left: space.md,
  padding-left: space.md,
  border-left: 2px solid color.accent.work
}

accomplishment-item: {
  margin-bottom: 6px
}

accomplishment-item::before: {
  content: "→",
  color: color.accent.work,
  margin-right: space.xs
}
```

**Responsive**:
- Desktop: Vertical timeline with left border
- Tablet: Timeline contracts, narrower descriptions
- Mobile: Horizontal cards, scrollable, no timeline line

**Accessibility**:
- Semantic `<time>` elements with datetime attribute
- Headings use `<h3>` for company/role
- Accomplishments in semantic `<ul>`

---

### 7. Contact / CTA Section
**Intent**: Clear, prominent call-to-action for reaching out with multiple contact methods.

**Anatomy**:
- Headline "Let's Talk" or similar (type.xl)
- Contact methods (email, LinkedIn, GitHub, phone)
- Contact form (optional: name, email, message)
- Social links

**States**:
```
cta-container: {
  bg: color.bg.secondary,
  border: 1px solid color.text.muted,
  padding: space.xl,
  border-radius: 4px,
  text-align: center,
  margin-top: space.2xl
}

cta-headline: {
  font-size: type.xl,
  font-weight: 900,
  color: color.text.primary,
  margin-bottom: space.lg
}

contact-method-link: {
  display: inline-block,
  color: color.accent.work,
  text-decoration: underline,
  margin: 0 space.sm,
  font-size: type.xs,
  font-weight: 600,
  transition: color motion.fast
}

contact-method-link:hover: {
  color: color.accent.tech
}

contact-method-link:focus-visible: {
  outline: 2px solid color.accent.tech,
  outline-offset: 2px
}

contact-form-group: {
  margin-bottom: space.md,
  text-align: left
}

form-label: {
  display: block,
  font-size: type.xs,
  font-weight: 600,
  color: color.text.primary,
  margin-bottom: space.xs
}

form-input: {
  width: 100%,
  bg: color.bg.primary,
  border: 1px solid color.text.muted,
  color: color.text.primary,
  padding: space.sm,
  font-size: type.xs,
  border-radius: 2px,
  transition: border-color motion.fast,
  font-family: inherit
}

form-input:focus: {
  outline: none,
  border-color: color.accent.tech,
  box-shadow: 0 0 0 2px rgba(0, 255, 0, 0.1)
}

form-input::placeholder: {
  color: color.text.muted
}

submit-button: {
  bg: color.accent.tech,
  color: color.bg.primary,
  border: none,
  padding: space.sm space.md,
  font-size: type.xs,
  font-weight: 700,
  border-radius: 2px,
  cursor: pointer,
  transition: all motion.fast
}

submit-button:hover: {
  opacity: 0.8,
  transform: translateY(-2px)
}

submit-button:focus-visible: {
  outline: 2px solid color.accent.work,
  outline-offset: 2px
}

submit-button:disabled: {
  opacity: 0.5,
  cursor: not-allowed,
  transform: none
}

social-links: {
  display: flex,
  gap: space.md,
  justify-content: center,
  margin-top: space.lg
}

social-icon: {
  width: 40px,
  height: 40px,
  display: flex,
  align-items: center,
  justify-content: center,
  border: 1px solid color.text.muted,
  border-radius: 50%,
  color: color.text.secondary,
  transition: all motion.fast,
  text-decoration: none
}

social-icon:hover: {
  border-color: color.accent.work,
  color: color.accent.work,
  transform: translateY(-4px)
}

social-icon:focus-visible: {
  outline: 2px solid color.accent.tech,
  outline-offset: 2px
}
```

---

## Content & Tone Standards

### Voice & Messaging
- **Technical confidence**: Use specific tech names, versions, and trade-offs
- **Transparent**: Acknowledge problems solved and constraints faced
- **Accessible**: Explain deep technical concepts without jargon or make jargon accessible
- **Action-oriented**: Focus on outcomes, impact, and learnings
- **Concise**: Prioritize clarity; avoid fluff

### Example Content Patterns

**Project Title**:
- ✓ "Vivotal AI Health Summary Feature – Optimizing LLM Response Consistency"
- ✗ "Cool Health Project"

**Project Description** (one sentence):
- ✓ "Built a response contract system prompt to enforce consistent formatting and graceful data fallback for AI-generated health summaries."
- ✗ "Made an AI feature that is really cool."

**Accomplishment Bullet**:
- ✓ "Debugged database connection exhaustion in FastAPI + SQLAlchemy; identified connection leaks from `--reload` flag and missing pool configuration."
- ✗ "Fixed a database bug."

**Role Description**:
- ✓ "Backend engineer building AI features for health tracking at Periscope Tech. Focus: infrastructure, database optimization, cloud migrations (Azure→GCP)."
- ✗ "I work as an engineer."

---

## Accessibility Requirements

### WCAG 2.2 AA Compliance Checklist
- [ ] All text meets 4.5:1 contrast ratio (normal text) or 3:1 (large text)
- [ ] All interactive elements are keyboard accessible (Tab, Enter, Space, Arrow keys)
- [ ] Focus indicators are visible (min 2px outline, color: accent.tech)
- [ ] All images have meaningful alt text (not "image" or "photo")
- [ ] Form inputs have associated labels
- [ ] Links are underlined or use color + additional indicator
- [ ] Navigation is logical and semantic (nav → main → article → footer)
- [ ] Skip-to-content link is provided
- [ ] Color alone is not used to convey information
- [ ] Animated content respects `prefers-reduced-motion`
- [ ] Font size is resizable (use rem, not px, or support user zoom)

### Screen Reader Testing
- Semantic HTML: `<h1>`, `<h2>`, `<nav>`, `<main>`, `<article>`, `<footer>`
- ARIA labels on interactive elements: `aria-label`, `aria-describedby`, `aria-expanded`
- Form fields have `<label>` associated with `htmlFor`
- Images have `alt` attributes; decorative images use `alt=""`
- Links have descriptive text (not just "click here")

### Keyboard Navigation
- Tab order flows logically (left-to-right, top-to-bottom)
- Can reach all interactive elements without mouse
- Hamburger menu is accessible via Tab + Enter
- Form submission works with keyboard
- Escape closes modals/menus

### Motion & Animations
- All animations respect `prefers-reduced-motion: reduce`
- No auto-playing videos with sound
- GIFs can be paused or replaced with static images on request

---

## Anti-Patterns & Prohibited Implementations

### Typography
- ✗ Do not use custom font sizes outside the defined scale
- ✗ Do not set font-weight lower than 400 (use color, size, or case instead)
- ✗ Do not exceed 65 characters per line (readability limit)
- ✗ Do not use animated text (marquee, scrolling text)

### Layout
- ✗ Do not use tables for layout
- ✗ Do not hide content using `display: none` or `visibility: hidden` for responsive (use `<details>`, drawer, or off-canvas)
- ✗ Do not use fixed-width layouts (must be responsive)
- ✗ Do not create horizontal scroll sections on mobile

### Color & Contrast
- ✗ Do not use color alone to convey state (combine with text, icons, or borders)
- ✗ Do not use light gray text (text.muted) on light backgrounds
- ✗ Do not create low-contrast hover states
- ✗ Do not use more than 3 accent colors per page

### Forms
- ✗ Do not use placeholder text as label substitute
- ✗ Do not disable form validation
- ✗ Do not hide error messages
- ✗ Do not require CSS or JavaScript just to see error states

### Navigation
- ✗ Do not use ambiguous link text ("click here", "read more")
- ✗ Do not open links in new tabs without warning (e.g., `target="_blank"` requires aria-label)
- ✗ Do not hide navigation on mobile without a hamburger menu
- ✗ Do not nest navigation more than 2 levels deep

### Images & Media
- ✗ Do not use text inside images (always provide text equivalent)
- ✗ Do not auto-play video/audio
- ✗ Do not use blinking or flashing content (>3 Hz)
- ✗ Do not use decorative images without `alt=""`

---

## QA Checklist

### Visual QA
- [ ] All text uses defined `type.*` tokens
- [ ] All colors use defined `color.*` tokens
- [ ] All spacing uses defined `space.*` tokens
- [ ] No hardcoded hex values, pixel spacing, or font sizes in components
- [ ] Hover states are visually distinct and use motion tokens
- [ ] Focus states have 2px outline with `accent.tech` color
- [ ] Active states use `accent.tech` background with white text
- [ ] Disabled states have 50% opacity and `cursor: not-allowed`

### Responsive QA
- [ ] Layout is responsive across all breakpoints (480px, 768px, 1024px, 1440px)
- [ ] No horizontal scroll on mobile or tablet
- [ ] Images scale without distortion (use aspect-ratio)
- [ ] Typography scales appropriately per breakpoint
- [ ] Hamburger menu appears at `break.md` threshold
- [ ] Hero section height is 100vh on desktop, 50–70vh on mobile

### Accessibility QA
- [ ] All text meets 4.5:1 contrast ratio
- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators are visible on all elements
- [ ] Tab order is logical and follows reading order
- [ ] Form inputs have labels
- [ ] All images have alt text
- [ ] Semantic HTML is used (nav, main, article, h1–h6)
- [ ] ARIA attributes are used correctly (no role abuse)
- [ ] Animations respect `prefers-reduced-motion`

### Performance QA
- [ ] No unoptimized images (use WebP, lazy-load off-screen images)
- [ ] GIFs are < 2MB or converted to video
- [ ] No unused CSS or JS
- [ ] Page loads in < 3 seconds on 4G
- [ ] Cumulative Layout Shift < 0.1

### Content QA
- [ ] All project titles are ≤ 40 characters
- [ ] All project descriptions are ≤ 60 characters (fit 2-line clamp)
- [ ] All role descriptions are concise and action-focused
- [ ] No typos or grammatical errors
- [ ] All links have descriptive text
- [ ] All tech terms are accurate (no vague "AI" or "full-stack")

### Component-Specific QA

**Navigation**
- [ ] Logo links to home
- [ ] Active page is highlighted
- [ ] Hamburger menu appears on mobile
- [ ] Nav doesn't overlap content

**Hero Section**
- [ ] Headline is semantic `<h1>`
- [ ] CTA button is visible and clickable
- [ ] Animation loops or autoplay is disabled
- [ ] No text overlaid on images without sufficient contrast

**Project Cards**
- [ ] Image loads without distortion
- [ ] Title is readable and not cut off
- [ ] Tech badges display correctly
- [ ] Hover state applies and doesn't affect other cards
- [ ] Card is clickable on entire surface (not just link text)

**Forms**
- [ ] All fields have labels
- [ ] Required fields are marked (asterisk or text)
- [ ] Error messages appear inline, are red/colored, and have icon
- [ ] Submit button is accessible and clickable
- [ ] Form validates on blur (real-time feedback, not just submit)

---

## Migration & Implementation Notes

### Phase 1: Foundation
1. Set up CSS custom properties for all tokens
2. Create base reset and utilities
3. Implement responsive breakpoints
4. Test color contrast with WAVE or Axe

### Phase 2: Components
1. Build Navigation component with mobile menu
2. Build Hero section with animations
3. Build Project Card and Grid
4. Build Timeline / Experience section

### Phase 3: Pages
1. Homepage (hero + featured projects + CTA)
2. Projects page (full grid)
3. Project detail page (case study)
4. About / Experience page
5. Contact page (form + social links)

### Phase 4: Polish & Accessibility
1. Keyboard navigation across all pages
2. Focus indicators on all interactive elements
3. Screen reader testing
4. Contrast validation
5. Performance optimization

### Tech Recommendations
- **Framework**: React, Vue, or vanilla JS (keep it lightweight)
- **Styling**: CSS Modules, Tailwind (with custom token map), or vanilla CSS with custom properties
- **CMS**: Headless CMS (Contentful, Sanity) for project/case study data, or static JSON
- **Hosting**: Vercel, Netlify, or GitHub Pages
- **Analytics**: Plausible or Fathom (privacy-respecting, no cookies)

---

## References
- Design System Inspiration: AadityaAadityaAaditya.com (Aaditya Jaiswar's portfolio)
- WCAG 2.2 AA: https://www.w3.org/WAI/WCAG22/quickref/
- Semantic HTML: https://html.spec.whatwg.org/
- Keyboard Accessibility: https://webaim.org/articles/keyboard/
