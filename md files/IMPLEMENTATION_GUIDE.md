# Aaditya Jaiswar – Portfolio Implementation Guide

## Quick Start

### Repository Structure
```
aaditya-portfolio/
├── public/
│   ├── images/
│   │   ├── hero-avatar.png (120x120px, circular)
│   │   ├── og-image.png (1200x630px)
│   │   └── projects/
│   │       ├── vivotal-ai.jpg (1920x1080px)
│   │       ├── db-optimization.jpg
│   │       └── cloud-migration.jpg
│   ├── gifs/ (optional animated elements)
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── Timeline.tsx
│   │   ├── ContactCTA.tsx
│   │   └── common/ (buttons, links, etc.)
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ProjectsPage.tsx
│   │   ├── ProjectDetail.tsx
│   │   ├── ExperiencePage.tsx
│   │   └── ContactPage.tsx
│   ├── styles/
│   │   ├── tokens.css (design tokens)
│   │   ├── global.css (resets, base styles)
│   │   ├── components.css
│   │   └── responsive.css
│   ├── data/
│   │   ├── projects.json
│   │   ├── experience.json
│   │   └── skills.json
│   └── App.tsx
├── design.md (this file)
├── skill.md (skill definition)
└── package.json
```

---

## Phase 1: Project Data Structure

### 1. Projects Data (`src/data/projects.json`)
```json
{
  "projects": [
    {
      "id": "vivotal-ai-health-summary",
      "title": "Vivotal AI Health Summary",
      "description": "Built response contract system for consistent AI-generated health summaries",
      "image": "/images/projects/vivotal-ai.jpg",
      "imageAlt": "Vivotal AI Dashboard showing health summary feature",
      "date": "2024",
      "role": "Backend Engineer",
      "status": "In Production",
      "tech": ["Python", "FastAPI", "Anthropic API", "SQLAlchemy", "PostgreSQL"],
      "highlights": [
        "Designed response contract system prompt enforcing formatting rules",
        "Implemented graceful data fallback for missing health metrics",
        "Achieved 99.2% consistency across repeated API calls",
        "Reduced response latency by 40% through prompt optimization"
      ],
      "metrics": [
        { "value": "99.2%", "label": "Response Consistency" },
        { "value": "2.3s", "label": "Avg Response Time" },
        { "value": "10M+", "label": "Health Data Points" }
      ],
      "problem": "Health summaries were inconsistent in formatting, causing poor UX and requiring post-processing.",
      "solution": "Created a structured system prompt that enforces formatting rules and handles missing data gracefully.",
      "techStack": {
        "languages": ["Python"],
        "frameworks": ["FastAPI", "SQLAlchemy"],
        "ai": ["Anthropic API (Claude)"],
        "databases": ["PostgreSQL"],
        "infrastructure": ["Azure App Service"]
      },
      "codeSnippet": "// Example system prompt structure\n{\n  \"role\": \"system\",\n  \"content\": \"You generate health summaries in JSON format with exact fields...\"\n}",
      "relatedProjects": ["database-connection-pooling", "cloud-migration-azure-to-gcp"],
      "link": "/projects/vivotal-ai-health-summary",
      "externalLink": null
    },
    {
      "id": "database-connection-pooling",
      "title": "Database Connection Exhaustion Debug",
      "description": "Resolved connection pool issues in FastAPI+Azure Postgres under load",
      "image": "/images/projects/db-optimization.jpg",
      "imageAlt": "Database connection pool monitoring dashboard",
      "date": "2024",
      "role": "Backend Engineer",
      "status": "Completed",
      "tech": ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Azure"],
      "highlights": [
        "Debugged connection exhaustion in production Azure Postgres",
        "Identified 3 root causes: reload flag, missing pool config, tier limits",
        "Implemented optimized pool settings (pool_size, max_overflow, pool_recycle)",
        "Reduced connection errors by 100%"
      ],
      "metrics": [
        { "value": "100%", "label": "Error Reduction" },
        { "value": "8h", "label": "MTTR (Mean Time To Resolve)" },
        { "value": "500", "label": "Concurrent Connections" }
      ],
      "problem": "Production Postgres connections exhausted under moderate load, causing 502 errors and app crashes.",
      "solution": "Systematically analyzed pg_stat_activity, fixed Uvicorn reload flag, implemented proper SQLAlchemy pool configuration.",
      "techStack": {
        "languages": ["Python", "SQL"],
        "frameworks": ["FastAPI", "SQLAlchemy"],
        "databases": ["PostgreSQL"],
        "infrastructure": ["Azure Postgres", "Uvicorn"],
        "tools": ["pgAdmin", "Azure Monitor"]
      },
      "codeSnippet": "from sqlalchemy import create_engine\n\nengine = create_engine(\n  DATABASE_URL,\n  pool_size=20,\n  max_overflow=10,\n  pool_timeout=30,\n  pool_recycle=3600,\n  pool_pre_ping=True\n)",
      "relatedProjects": ["vivotal-ai-health-summary"],
      "link": "/projects/database-connection-pooling",
      "externalLink": null
    },
    {
      "id": "cloud-migration-azure-to-gcp",
      "title": "Google Cloud Migration & Vertex AI Setup",
      "description": "Migrated from Azure to Google Cloud with VPC Service Controls and BAA compliance",
      "image": "/images/projects/cloud-migration.jpg",
      "imageAlt": "Google Cloud Platform architecture diagram",
      "date": "2024",
      "role": "Backend Engineer",
      "status": "In Progress",
      "tech": ["Terraform", "Google Cloud", "Vertex AI", "Service Accounts", "VPC Service Controls"],
      "highlights": [
        "Set up GCP organizational account with proper IAM hierarchy",
        "Implemented VPC Service Controls for AI data governance",
        "Signed Business Associate Agreement (BAA) for HIPAA compliance",
        "Migrated from Express Mode to full Vertex AI setup"
      ],
      "metrics": [
        { "value": "HIPAA", "label": "Compliance Status" },
        { "value": "99.9%", "label": "SLA Target" },
        { "value": "0", "label": "Data Breaches" }
      ],
      "problem": "Express Mode Vertex AI insufficient for production health data; needed full infrastructure with compliance controls.",
      "solution": "Established GCP org account, implemented VPC controls, service account-based auth, and signed BAA.",
      "techStack": {
        "infrastructure": ["Google Cloud Platform", "Vertex AI", "VPC Service Controls"],
        "iac": ["Terraform"],
        "auth": ["Service Accounts", "IAM"],
        "compliance": ["HIPAA", "BAA"],
        "languages": ["HCL"]
      },
      "codeSnippet": "terraform {\n  required_providers {\n    google = {\n      source  = \"hashicorp/google\"\n      version = \"~> 5.0\"\n    }\n  }\n}",
      "relatedProjects": ["vivotal-ai-health-summary"],
      "link": "/projects/cloud-migration-azure-to-gcp",
      "externalLink": null
    }
  ]
}
```

### 2. Experience Timeline (`src/data/experience.json`)
```json
{
  "experience": [
    {
      "id": "periscope-tech",
      "company": "Periscope Tech",
      "position": "Backend Engineer, AI Features",
      "location": "Remote",
      "startDate": "2024-01",
      "endDate": null,
      "description": "Building AI-powered health tech platform. Responsible for backend infrastructure, database optimization, cloud migrations, and AI feature implementation.",
      "highlights": [
        "Designed and implemented Vivotal AI health summary feature with response contract system",
        "Debugged and resolved database connection exhaustion in production",
        "Led Google Cloud Platform migration with HIPAA compliance setup",
        "Optimized health data ingestion pipeline (steps, heart rate variability, SpO2, resting heart rate)"
      ],
      "skills": [
        "Python/FastAPI",
        "Database Optimization",
        "Cloud Infrastructure",
        "AI/LLM Integration",
        "PostgreSQL",
        "Azure/GCP",
        "System Design"
      ]
    },
    {
      "id": "previous-role",
      "company": "Previous Company/Project",
      "position": "Role Title",
      "location": "Location",
      "startDate": "20XX-XX",
      "endDate": "20XX-XX",
      "description": "Description of role and responsibilities.",
      "highlights": [
        "Achievement 1",
        "Achievement 2",
        "Achievement 3"
      ],
      "skills": ["Skill1", "Skill2", "Skill3"]
    }
  ]
}
```

### 3. Skills Data (`src/data/skills.json`)
```json
{
  "skills": {
    "infrastructure": {
      "label": "Infrastructure & Cloud",
      "items": [
        { "name": "Kubernetes", "level": "intermediate" },
        { "name": "Docker", "level": "advanced" },
        { "name": "Terraform", "level": "intermediate" },
        { "name": "Azure", "level": "advanced" },
        { "name": "Google Cloud Platform", "level": "intermediate" },
        { "name": "PostgreSQL", "level": "advanced" },
        { "name": "PgBouncer", "level": "intermediate" },
        { "name": "Nginx", "level": "intermediate" }
      ]
    },
    "languages": {
      "label": "Languages",
      "items": [
        { "name": "Python", "level": "expert" },
        { "name": "TypeScript", "level": "advanced" },
        { "name": "JavaScript", "level": "advanced" },
        { "name": "SQL", "level": "expert" },
        { "name": "Go", "level": "intermediate" }
      ]
    },
    "frameworks": {
      "label": "Frameworks & Libraries",
      "items": [
        { "name": "FastAPI", "level": "expert" },
        { "name": "SQLAlchemy", "level": "advanced" },
        { "name": "React", "level": "advanced" },
        { "name": "Node.js", "level": "advanced" },
        { "name": "Anthropic API", "level": "advanced" }
      ]
    },
    "specialties": {
      "label": "Specialties",
      "items": [
        { "name": "Database Optimization", "level": "expert" },
        { "name": "Microservices Architecture", "level": "advanced" },
        { "name": "AI/LLM Integration", "level": "advanced" },
        { "name": "Health Tech", "level": "intermediate" },
        { "name": "Cloud Migrations", "level": "advanced" },
        { "name": "Performance Tuning", "level": "advanced" },
        { "name": "Connection Pool Management", "level": "expert" }
      ]
    }
  }
}
```

---

## Phase 2: Page Content Templates

### Homepage

**Hero Section**:
```
Headline: "Hi, I'm Aaditya"
Subheadline: "Backend engineer building AI-powered health tech at Periscope Tech. 
I optimize databases, design cloud infrastructure, and integrate LLMs into production systems."
Avatar: /images/hero-avatar.png
CTA Buttons: 
  - "View My Work" (links to #projects)
  - "Contact Me" (links to #contact or /contact)
```

**Featured Projects Section**:
- Display 3 most impactful projects (Vivotal AI, DB Optimization, Cloud Migration)
- Use project cards from `design.md` → **Component 3: Project Card**
- Include tech badges and quick description
- Link to full projects page

**Skills Preview Section**:
- Display top skills from infrastructure, languages, and specialties categories
- Use skill pills from `design.md` → **Component 5: Skill Section**
- Group by category (Infrastructure, Languages, Frameworks)

**Contact CTA**:
- Use CTA section from `design.md` → **Component 7: Contact CTA**
- Include email, LinkedIn, GitHub links
- Optional: contact form

### Projects Page (`/projects` or `/work`)

**Layout**:
- Page title: "My Work"
- Brief intro paragraph
- Project grid using project cards
- 3 columns on desktop, 2 on tablet, 1 on mobile
- Filter/sort options (optional: by tech, by date)

**Grid Content**:
- All projects from `projects.json`
- Each card clickable → links to project detail page

### Project Detail Page (`/projects/[project-id]`)

**Template Structure**:
1. Hero image (full-width)
2. Title + meta (date, role, status)
3. Problem statement section
4. Solution overview
5. Technical approach (optional code snippet)
6. Results/metrics grid
7. Key learnings or decisions
8. Related projects (links to other projects)
9. Call-to-action (Contact, View Other Work)

**Example: Vivotal AI Health Summary**

```markdown
# Vivotal AI Health Summary – Building Consistent AI Responses

## Overview
**Date**: 2024
**Role**: Backend Engineer
**Status**: In Production
**GitHub**: [Link if public]
**Live**: [Link if applicable]

## The Problem
Health summary responses were inconsistent in formatting and structure, causing:
- Poor user experience (unpredictable output format)
- Downstream processing failures (parsing expected fields)
- Customer support overhead (explaining variations)

## The Solution
Designed a "Response Contract" system prompt that enforces consistent JSON formatting, graceful fallback for missing health data, and validation before response.

### Technical Approach

**Stack**:
- FastAPI (Python backend)
- SQLAlchemy ORM
- PostgreSQL (health data storage)
- Anthropic API (Claude for summaries)
- Azure App Service (hosting)

**Key Implementation**:
```python
# System prompt enforces structure
SYSTEM_PROMPT = """
You are a health summary assistant. Generate health summaries ONLY in this exact JSON format:
{
  "summary": "2-3 sentence overview",
  "heart_health": { "status": "healthy|at-risk|concerning", "insight": "..." },
  "activity_level": { "status": "low|moderate|high", "insight": "..." },
  "sleep_quality": { "status": "poor|fair|good", "insight": "..." },
  "recommendations": ["recommendation1", "recommendation2"]
}

If any metric is missing, use placeholder: "data_not_available"
Never deviate from this format.
"""
```

**Response Validation**:
1. Generate response from Claude
2. Validate JSON structure
3. Check required fields
4. Apply defaults for missing metrics
5. Return consistent format to user

## Results & Impact
- **99.2% Consistency**: 1,000+ consecutive API calls with zero format deviations
- **2.3s Average Response**: From user request to formatted summary
- **10M+ Health Data Points**: Successfully processed
- **Zero Post-Processing**: Eliminated need for response reformatting

## Key Learnings
1. **System Prompt as Contract**: Treating prompts as contracts (input → guaranteed output format) dramatically improves reliability
2. **Graceful Degradation**: Handling missing data upfront prevents downstream errors
3. **Validation is Essential**: Client-side validation alone isn't enough; validate at source

## What I'd Do Differently
- Would implement version control for prompts (track prompt iterations and performance)
- Could add A/B testing framework for prompt variants
- Consider fine-tuning a smaller model for 10x latency improvement

## Related Projects
- [Database Connection Pool Optimization](./database-connection-pooling)
- [Google Cloud Migration](./cloud-migration-azure-to-gcp)
```

### Experience Page (`/experience` or `/about`)

**Layout**:
1. Brief intro: Who are you, what do you build?
2. Timeline section (vertical desktop, cards mobile)
3. Skills section (grouped by category)
4. Call-to-action (Contact, Resume)

**Content**:
- Fill timeline with data from `experience.json`
- Display skills using skill pills from `skills.json`

### Contact Page (`/contact`)

**Sections**:
1. Headline: "Let's Work Together"
2. Contact form:
   - Name (required)
   - Email (required)
   - Subject (required)
   - Message (required, min 10 characters)
   - Submit button
3. Social links (GitHub, LinkedIn, Twitter, etc.)
4. Direct email link: aaditya@example.com

---

## Phase 3: Content Checklist

### Homepage
- [ ] Hero headline finalized
- [ ] Hero subheadline finalized
- [ ] Hero avatar image (120x120px, circular, high quality)
- [ ] 3 featured projects selected
- [ ] Project images (1920x1080px, WebP format)
- [ ] Skills grouped and curated
- [ ] Contact CTA copy finalized
- [ ] Meta tags (og:title, og:description, og:image)

### Projects Page
- [ ] Page headline
- [ ] Page description
- [ ] All projects data filled in `projects.json`
- [ ] All project images uploaded
- [ ] Sort/filter functionality decided

### Project Detail Pages (at minimum for 3 main projects)
- [ ] Problem statement written
- [ ] Solution approach detailed
- [ ] Technical details/code snippets
- [ ] Metrics and results
- [ ] Key learnings documented
- [ ] Hero image (1920x1080px or full-height)

### Experience Page
- [ ] All experiences filled in `experience.json`
- [ ] All skills categorized in `skills.json`
- [ ] Timeline formatted correctly

### Contact Page
- [ ] Form setup (client-side validation)
- [ ] Email backend (Formspree, SendGrid, Nodemailer, or similar)
- [ ] Social links URLs correct
- [ ] Confirmation message on submission

---

## Phase 4: Visual Assets Checklist

### Images to Create/Collect
```
public/images/
├── hero-avatar.png (120x120px, circular profile photo)
├── og-image.png (1200x630px, open graph image for social sharing)
├── projects/
│   ├── vivotal-ai.jpg (1920x1080px screenshot or illustration)
│   ├── db-optimization.jpg (1920x1080px screenshot or diagram)
│   └── cloud-migration.jpg (1920x1080px screenshot or architecture diagram)
└── social/
    ├── github.svg (icon)
    ├── linkedin.svg (icon)
    └── twitter.svg (icon)
```

### Image Optimization
- All JPG images: Convert to WebP, max 500KB
- All PNG images: Compress with TinyPNG or similar
- Use `<picture>` element for WebP with JPG fallback
- Lazy-load project images on grid pages
- Responsive images: Use `srcset` for different screen sizes

---

## Phase 5: SEO & Meta Tags

### Homepage Meta Tags
```html
<title>Aaditya Jaiswar – Backend Engineer | AI & Health Tech</title>
<meta name="description" content="Backend engineer building AI-powered health tech at Periscope Tech. Database optimization, cloud infrastructure, LLM integration.">
<meta name="keywords" content="backend engineer, python, fastapi, database optimization, cloud, ai, health tech">
<meta property="og:title" content="Aaditya Jaiswar – Backend Engineer | AI & Health Tech">
<meta property="og:description" content="Building scalable, reliable infrastructure for health tech.">
<meta property="og:image" content="https://aaditya-jaiswar.dev/og-image.png">
<meta property="og:url" content="https://aaditya-jaiswar.dev">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Aaditya Jaiswar – Backend Engineer">
<meta name="twitter:description" content="Backend engineer building AI-powered health tech.">
<meta name="twitter:image" content="https://aaditya-jaiswar.dev/og-image.png">
```

### Sitemap
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://aaditya-jaiswar.dev/</loc>
    <lastmod>2024-01-XX</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://aaditya-jaiswar.dev/projects</loc>
    <lastmod>2024-01-XX</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://aaditya-jaiswar.dev/projects/vivotal-ai-health-summary</loc>
    <lastmod>2024-01-XX</lastmod>
    <priority>0.8</priority>
  </url>
  <!-- ... more URLs ... -->
</urlset>
```

### robots.txt
```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /private
Sitemap: https://aaditya-jaiswar.dev/sitemap.xml
```

---

## Phase 6: Performance Optimization

### Lighthouse Targets
- **Performance**: > 90
- **Accessibility**: 100 (per design.md)
- **Best Practices**: > 95
- **SEO**: 100

### Optimization Checklist
- [ ] Images optimized (WebP, lazy-loaded)
- [ ] CSS minified and critical path loaded first
- [ ] JavaScript split and code-split per route
- [ ] No unused CSS (PurgeCSS or Tailwind)
- [ ] Fonts preloaded or self-hosted (no Google Fonts slowdown)
- [ ] Caching headers set (Cache-Control, ETag)
- [ ] Gzip/Brotli compression enabled
- [ ] Third-party scripts deferred (analytics, etc.)
- [ ] No render-blocking resources
- [ ] Core Web Vitals optimized (LCP, FID, CLS)

---

## Phase 7: Deployment & Hosting

### Recommended Platforms
1. **Vercel** (Best for React/Next.js)
   - Free tier includes analytics
   - Automatic deployments from GitHub
   - Built-in performance optimization

2. **Netlify** (Alternative)
   - Similar features to Vercel
   - Good for static or serverless sites

3. **GitHub Pages** (Free option)
   - Limited to static sites
   - No backend required

### Deployment Steps
1. Push repo to GitHub
2. Connect to Vercel/Netlify
3. Set up custom domain
4. Enable HTTPS (automatic)
5. Configure environment variables (if any)
6. Deploy!

### Domain Setup
- Register domain (Namecheap, GoDaddy, Google Domains)
- Point nameservers to Vercel/Netlify
- Wait 24–48 hours for DNS propagation

---

## Phase 8: Maintenance & Updates

### Monthly Tasks
- [ ] Update project list with new work
- [ ] Review and fix any broken links
- [ ] Check Lighthouse scores
- [ ] Review analytics

### Quarterly Tasks
- [ ] Refresh project case studies
- [ ] Update skills and technologies
- [ ] Refresh imagery/screenshots
- [ ] Update resume/CV

### Annual Tasks
- [ ] Design refresh (optional)
- [ ] Update about section
- [ ] Archive old projects
- [ ] Full accessibility audit

---

## File Template Examples

### CSS Variables Template (`styles/tokens.css`)
```css
:root {
  /* Colors */
  --color-bg-primary: #000000;
  --color-bg-secondary: #0a0a0a;
  --color-text-primary: #ffffff;
  --color-text-secondary: #999999;
  --color-text-muted: #666666;
  --color-accent-tech: #00ff00;
  --color-accent-work: #0099ff;
  --color-accent-warning: #ffaa00;
  --color-accent-success: #00cc88;

  /* Typography */
  --type-xs: 16px;
  --type-sm: 20px;
  --type-md: 32px;
  --type-lg: 42px;
  --type-xl: 64px;
  --type-2xl: 96px;
  --type-3xl: 120px;

  /* Spacing */
  --space-xs: 8px;
  --space-sm: 16px;
  --space-md: 24px;
  --space-lg: 48px;
  --space-xl: 64px;
  --space-2xl: 96px;

  /* Motion */
  --motion-instant: 150ms;
  --motion-fast: 300ms;
  --motion-standard: 400ms;
  --motion-slow: 600ms;
  --motion-ease: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

/* Responsive overrides */
@media (max-width: 768px) {
  :root {
    --type-3xl: 56px;
    --type-2xl: 48px;
    --type-xl: 36px;
    --type-lg: 28px;
  }
}
```

---

## Troubleshooting & Q&A

### Q: How do I update project images?
**A**: Replace files in `public/images/projects/`. Optimize to WebP format. Update image paths in `projects.json`.

### Q: How do I add a new project?
**A**: 
1. Add entry to `projects.json`
2. Add project images to `public/images/projects/`
3. Create project detail page at `/projects/[project-id]`
4. Add case study content

### Q: How do I change colors?
**A**: Update CSS variables in `styles/tokens.css`. All components will automatically update.

### Q: How do I make it dark mode?
**A**: Your portfolio is already dark mode! To add light mode toggle, add a second `:root` theme under `prefers-color-scheme: light`.

### Q: Where do I add my resume?
**A**: Place resume PDF at `public/resume.pdf`. Link from navigation or hero section.

---

## Final Checklist Before Launch

### Code Quality
- [ ] No console errors or warnings
- [ ] No accessibility violations (axe DevTools)
- [ ] No broken links (checked with tool)
- [ ] All images load correctly
- [ ] Mobile responsive tested on real devices

### Content
- [ ] All text proofread (no typos)
- [ ] All dates accurate
- [ ] All links point to correct URLs
- [ ] Social links work correctly
- [ ] Contact form works end-to-end

### Performance
- [ ] Lighthouse > 90 for all metrics
- [ ] Page load time < 3 seconds
- [ ] No 404 errors

### SEO
- [ ] Meta tags populated
- [ ] Sitemap generated and submitted to Google Search Console
- [ ] robots.txt configured
- [ ] Open Graph images display correctly

### Analytics & Monitoring
- [ ] Google Analytics configured (or Plausible/Fathom)
- [ ] Error monitoring set up (Sentry or similar)
- [ ] Performance monitoring configured (Vercel Analytics)

---

## Success Metrics

**Track these KPIs**:
- Average session duration
- Bounce rate
- Top traffic sources
- Most viewed projects
- Contact form submissions
- Resume downloads

**Monthly Goals**:
- 100+ unique visitors
- 0% bounce rate on projects page
- 2+ contact form submissions

---

## Resources
- Design System: `design.md` (this repo)
- Skill Definition: `skill.md` (this repo)
- Figma Template: [Link if created]
- Component Library: [Link if created]

Good luck with your portfolio! 🚀
