'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Code2, Link2, Menu, X } from 'lucide-react'

const projects = [
  {
    number: '01',
    year: '2024',
    title: 'Vivotal AI Health Summary',
    type: 'AI / HEALTH TECH',
    description: 'Built a privacy-conscious summarization layer that turns complex health data into useful, human-readable signals.',
    tags: ['Python', 'LLM orchestration', 'APIs'],
    visual: 'health',
  },
  {
    number: '02',
    year: '2023',
    title: 'Database Connection Optimization',
    type: 'INFRASTRUCTURE',
    description: 'Reworked connection patterns for high-throughput services, reducing contention and making backend performance predictable.',
    tags: ['PostgreSQL', 'Node.js', 'Observability'],
    visual: 'database',
  },
  {
    number: '03',
    year: '2023',
    title: 'Azure → Google Cloud Migration',
    type: 'CLOUD SYSTEMS',
    description: 'Planned and shipped a resilient cloud migration with cleaner deployment paths, cost visibility, and room to scale.',
    tags: ['GCP', 'Azure', 'CI/CD'],
    visual: 'cloud',
  },
]

const skills = ['Backend architecture', 'Python & TypeScript', 'Cloud infrastructure', 'AI integrations', 'Databases & APIs', 'Observability']
const cursorImages = [
  '/random-moving-svgs/cursor01.png',
  '/random-moving-svgs/cursor02.png',
  '/random-moving-svgs/cursor03.png',
  '/random-moving-svgs/cursor04.png',
  '/random-moving-svgs/cursor05.png',
  '/random-moving-svgs/cursor06.png',
]

type CursorTrailItem = {
  id: number
  x: number
  y: number
  image: string
  rotation: number
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cursorTrail, setCursorTrail] = useState<CursorTrailItem[]>([])
  const heroRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLSpanElement>(null)
  const lastCursorPosition = useRef({ x: 0, y: 0 })
  const cursorImageIndex = useRef(0)
  const trailTimers = useRef<Set<number>>(new Set())
  // decoupled scroll target vs smoothed display progress
  const targetProgressRef = useRef(0)
  const displayProgressRef = useRef(0)
  const lastFrameTimeRef = useRef(0)
  const holdStartRef = useRef<number | null>(null) // timestamp when full-size hold began

  useEffect(() => {
    let rafId = 0

    const applyProgress = (p: number) => {
      const expandP = Math.min(p / 0.40, 1)
      const shrinkP = p >= 0.40 ? Math.min((p - 0.40) / 0.40, 1) : 0
      const vanishP = p >= 0.80 ? (p - 0.80) / 0.20 : 0
      const sizeP = expandP - shrinkP

      if (mediaRef.current) {
        const m = mediaRef.current
        m.style.width = `${13 + 87 * sizeP}vw`
        m.style.height = `${42 + 58 * sizeP}vh`
        m.style.borderRadius = `${64 * (1 - sizeP)}px`
        m.style.opacity = String(1 - vanishP)
      }

      if (copyRef.current) {
        const copyP = Math.min(p / 0.20, 1)
        copyRef.current.style.opacity = String(1 - copyP)
        copyRef.current.style.transform = `translateY(-${48 * copyP}px)`
      }
    }

    const HOLD_AT = 0.40        // progress value where video is full size
    const HOLD_DURATION = 2500  // ms to hold at full size
    const POST_HOLD_DURATION = 1400 // ms for the full shrink+vanish after hold

    const animate = (timestamp: number) => {
      const dt = lastFrameTimeRef.current ? timestamp - lastFrameTimeRef.current : 16.67
      lastFrameTimeRef.current = timestamp

      const target = targetProgressRef.current
      let p = displayProgressRef.current
      const alpha = 1 - Math.pow(0.88, dt / 16.67)

      if (target > HOLD_AT) {
        const rawNext = p + (target - p) * alpha
        if (rawNext >= HOLD_AT) {
          if (holdStartRef.current === null) holdStartRef.current = timestamp
          const holdElapsed = timestamp - holdStartRef.current
          if (holdElapsed < HOLD_DURATION) {
            p = HOLD_AT
          } else {
            // ease-in-out so the shrink starts and ends gently
            const t = Math.min((holdElapsed - HOLD_DURATION) / POST_HOLD_DURATION, 1)
            const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
            p = HOLD_AT + (1 - HOLD_AT) * eased
            if (t >= 1) holdStartRef.current = null
          }
        } else {
          p = rawNext
        }
      } else {
        holdStartRef.current = null
        p = Math.abs(target - p) < 0.0003 ? target : p + (target - p) * alpha
      }

      displayProgressRef.current = p
      applyProgress(p)
      rafId = requestAnimationFrame(animate)
    }

    const handleScroll = () => {
      const hero = heroRef.current
      if (!hero) return
      const scrollDistance = hero.offsetHeight - window.innerHeight
      const heroScrollPos = -hero.getBoundingClientRect().top
      targetProgressRef.current = scrollDistance > 0
        ? Math.min(1, Math.max(0, heroScrollPos / scrollDistance))
        : 0

      if (scrollIndicatorRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        const pct = docHeight > 0 ? Math.round((window.scrollY / docHeight) * 100) : 0
        scrollIndicatorRef.current.textContent = `${pct} scroll`
      }
    }

    handleScroll()
    rafId = requestAnimationFrame(animate)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    const handlePointerMove = (event: PointerEvent) => {
      const distance = Math.hypot(event.clientX - lastCursorPosition.current.x, event.clientY - lastCursorPosition.current.y)
      if (distance < 72) return

      const id = Date.now() + cursorImageIndex.current
      const item = {
        id,
        x: event.clientX,
        y: event.clientY,
        image: cursorImages[cursorImageIndex.current % cursorImages.length],
        rotation: Math.round(Math.random() * 24 - 12),
      }

      lastCursorPosition.current = { x: event.clientX, y: event.clientY }
      cursorImageIndex.current += 1
      setCursorTrail((trail) => [...trail.slice(-12), item])

      const timer = window.setTimeout(() => {
        setCursorTrail((trail) => trail.filter((trailItem) => trailItem.id !== id))
        trailTimers.current.delete(timer)
      }, 900)
      trailTimers.current.add(timer)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      trailTimers.current.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="portfolio-shell">
      <div className="cursor-trail" aria-hidden="true">
        {cursorTrail.map((item) => (
          <img
            className="cursor-trail-image"
            key={item.id}
            src={item.image}
            alt=""
            style={{ left: item.x, top: item.y, rotate: `${item.rotation}deg` }}
          />
        ))}
      </div>
      <nav className="site-nav-new" aria-label="Main navigation">
        <a href="#works" className="nav-link-new">works</a>
        <a href="#top" className="nav-brand-new" aria-label="Aaditya Jaiswar home">
          <img src="/logo/logo.png" alt="Aaditya Jaiswar logo" />
          Aaditya Jaiswar
        </a>
        <a href="#contact" className="nav-link-new">contact</a>
      </nav>

      <section className="hero-new" id="top" aria-labelledby="hero-title" ref={heroRef}>
        <div className="hero-new-sticky">
          <div
            className="hero-media-frame"
            ref={mediaRef}
            style={{ width: '13vw', height: '42vh', borderRadius: '64px', opacity: 1 }}
          >
            <video
              className="hero-profile-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Aaditya Jaiswar showreel"
            >
              <source src="/assets/scrolled-down.mp4" type="video/mp4" />
            </video>
          </div>

          <div className="hero-new-container" ref={copyRef}>
          <div className="hero-new-left">
            <h1 id="hero-title">
              <span className="hero-name-group">
                <span className="hey-label">Hey</span>
                I'm <span className="highlight-green">Aaditya</span>
              </span>
            </h1>
          </div>

          <div className="hero-new-right">
            <div className="hero-badge">
              <svg className="badge-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3"/>
                <path d="M30 50 Q40 30 50 20 Q60 30 70 50 Q60 70 50 80 Q40 70 30 50" fill="currentColor" opacity="0.8"/>
                <circle cx="50" cy="50" r="8" fill="currentColor"/>
              </svg>
            </div>
            <h2 className="hero-subtitle">Backend Engineer &amp; AI Builder</h2>
            <p className="hero-description">I build useful systems across APIs, cloud infrastructure, and AI - turning ambitious ideas into software people can rely on.</p>
          </div>
          </div>

          <div className="hero-scroll-indicator">
          <span ref={scrollIndicatorRef}>0 scroll</span>
          </div>
        </div>
      </section>

      <section className="work-section section-wrap" id="works" aria-labelledby="work-title">
        <div className="section-meta"><span>(01)</span><span>Selected work</span><span>2023—2024</span></div>
        <div className="work-heading"><h2 id="work-title">Things I&apos;ve<br /><i>helped make</i></h2><p>Small, focused systems with a bias toward clarity. From the first API call to the last production log.</p></div>
        <div className="project-list">{projects.map((project) => <article className="project-card" key={project.number}><div className={`project-visual visual-${project.visual}`} aria-hidden="true"><div className="visual-noise" /><span className="visual-index">{project.number} / 03</span>{project.visual === 'health' && <div className="health-lines"><i /><i /><i /><i /></div>}{project.visual === 'database' && <div className="db-stack"><b /><b /><b /></div>}{project.visual === 'cloud' && <div className="cloud-path"><span /><span /><span /></div>}</div><div className="project-info"><div className="project-topline"><span>{project.number} — {project.type}</span><span>{project.year}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href="#contact" className="project-link" aria-label={`Discuss ${project.title}`}>View case study <ArrowUpRight size={17} /></a></div></article>)}</div>
      </section>

      <section className="about-section section-wrap" id="about" aria-labelledby="about-title"><div className="section-meta"><span>(02)</span><span>About / capabilities</span><span>Always learning</span></div><div className="about-grid"><h2 id="about-title">Useful<br /><i>over flashy.</i></h2><div className="about-copy"><p className="large-copy">I&apos;m a backend-focused engineer at Periscope Tech, where I work across APIs, data, cloud, and AI to turn fuzzy ideas into dependable software.</p><p>Good engineering is invisible when it works. I care about the decisions underneath: the shape of the data, the failure mode no one thought about, and the small details that make a system easier to live with.</p><div className="skills-grid">{skills.map((skill) => <span key={skill}><Check size={14} />{skill}</span>)}</div></div></div><div className="experience"><div className="experience-label">Experience</div><div className="experience-row"><div><span className="experience-date">2023 — now</span><h3>Backend Engineer</h3></div><p>Periscope Tech <span>/</span> Mumbai, India</p><span className="experience-arrow">↗</span></div><div className="experience-row"><div><span className="experience-date">Always</span><h3>Independent builder</h3></div><p>Side projects, experiments, and good questions</p><span className="experience-arrow">↗</span></div></div></section>

      <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title"><div className="section-meta"><span>(03)</span><span>Get in touch</span><span>Open to good problems</span></div><div className="contact-content"><p className="hero-kicker">Have a system to untangle?</p><h2 id="contact-title">Let&apos;s build<br /><i>something reliable.</i></h2><a className="email-link" href="mailto:aadi.jaiswar@gmail.com">aadi.jaiswar@gmail.com <ArrowUpRight size={25} /></a></div><footer><span>© 2024 Aaditya Jaiswar</span><div><a href="https://github.com" target="_blank" rel="noreferrer" aria-label="Aaditya on GitHub"><Code2 size={17} /></a><a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="Aaditya on LinkedIn"><Link2 size={17} /></a></div><span>Designed &amp; built with intent</span></footer></section>

    </main>
  )
}
