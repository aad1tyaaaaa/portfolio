'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Code2, Link2, Menu, X } from 'lucide-react'
import { FloatingDock } from '@/components/floating-dock'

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

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollPercentage, setScrollPercentage] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0
      setScrollPercentage(scrollPercent)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="portfolio-shell">
      <nav className="site-nav-new" aria-label="Main navigation">
        <a href="#works" className="nav-link-new">works</a>
        <a href="#top" className="nav-brand-new" aria-label="Aaditya Jaiswar home">
          <img src="/logo/logo.png" alt="Aaditya Jaiswar logo" />
          Aaditya Jaiswar
        </a>
        <a href="#contact" className="nav-link-new">contact</a>
      </nav>

      <section className="hero-new" id="top" aria-labelledby="hero-title">
        <div className="hero-new-container">
          <div className="hero-new-left">
            <h1 id="hero-title">Hey,<br />I'm <span className="highlight-green">Aaditya</span></h1>
          </div>
          
          <div className="hero-new-center">
            <div className="hero-image-wrapper">
              <img src="/assets/profile-image.jpg" alt="Aaditya Jaiswar" className="hero-profile-image" onError={(e) => e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 400%22%3E%3Crect fill=%22%23252a27%22 width=%22400%22 height=%22400%22/%3E%3C/svg%3E'} />
            </div>
          </div>
          
          <div className="hero-new-right">
            <div className="hero-badge">
              <svg className="badge-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3"/>
                <path d="M30 50 Q40 30 50 20 Q60 30 70 50 Q60 70 50 80 Q40 70 30 50" fill="currentColor" opacity="0.8"/>
                <circle cx="50" cy="50" r="8" fill="currentColor"/>
              </svg>
            </div>
            <h2 className="hero-subtitle">Director &amp; Creative Lead, Founder of <span className="studio-name">ZHEESHEE studio</span></h2>
            <p className="hero-description">I mix live action with CG — building worlds, inventing characters, making things that shouldn't exist look real. Or unreal. As long as you can't stop looking at it</p>
          </div>
        </div>
        
        <div className="hero-scroll-indicator">
          <span>{scrollPercentage} scroll</span>
        </div>
      </section>

      <section className="work-section section-wrap" id="works" aria-labelledby="work-title">
        <div className="section-meta"><span>(01)</span><span>Selected work</span><span>2023—2024</span></div>
        <div className="work-heading"><h2 id="work-title">Things I&apos;ve<br /><i>helped make</i></h2><p>Small, focused systems with a bias toward clarity. From the first API call to the last production log.</p></div>
        <div className="project-list">{projects.map((project) => <article className="project-card" key={project.number}><div className={`project-visual visual-${project.visual}`} aria-hidden="true"><div className="visual-noise" /><span className="visual-index">{project.number} / 03</span>{project.visual === 'health' && <div className="health-lines"><i /><i /><i /><i /></div>}{project.visual === 'database' && <div className="db-stack"><b /><b /><b /></div>}{project.visual === 'cloud' && <div className="cloud-path"><span /><span /><span /></div>}</div><div className="project-info"><div className="project-topline"><span>{project.number} — {project.type}</span><span>{project.year}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href="#contact" className="project-link" aria-label={`Discuss ${project.title}`}>View case study <ArrowUpRight size={17} /></a></div></article>)}</div>
      </section>

      <section className="about-section section-wrap" id="about" aria-labelledby="about-title"><div className="section-meta"><span>(02)</span><span>About / capabilities</span><span>Always learning</span></div><div className="about-grid"><h2 id="about-title">Useful<br /><i>over flashy.</i></h2><div className="about-copy"><p className="large-copy">I&apos;m a backend-focused engineer at Periscope Tech, where I work across APIs, data, cloud, and AI to turn fuzzy ideas into dependable software.</p><p>Good engineering is invisible when it works. I care about the decisions underneath: the shape of the data, the failure mode no one thought about, and the small details that make a system easier to live with.</p><div className="skills-grid">{skills.map((skill) => <span key={skill}><Check size={14} />{skill}</span>)}</div></div></div><div className="experience"><div className="experience-label">Experience</div><div className="experience-row"><div><span className="experience-date">2023 — now</span><h3>Backend Engineer</h3></div><p>Periscope Tech <span>/</span> Mumbai, India</p><span className="experience-arrow">↗</span></div><div className="experience-row"><div><span className="experience-date">Always</span><h3>Independent builder</h3></div><p>Side projects, experiments, and good questions</p><span className="experience-arrow">↗</span></div></div></section>

      <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title"><div className="section-meta"><span>(03)</span><span>Get in touch</span><span>Open to good problems</span></div><div className="contact-content"><p className="hero-kicker">Have a system to untangle?</p><h2 id="contact-title">Let&apos;s build<br /><i>something reliable.</i></h2><a className="email-link" href="mailto:aadi.jaiswar@gmail.com">aadi.jaiswar@gmail.com <ArrowUpRight size={25} /></a></div><footer><span>© 2024 Aaditya Jaiswar</span><div><a href="https://github.com" target="_blank" rel="noreferrer" aria-label="Aaditya on GitHub"><Code2 size={17} /></a><a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="Aaditya on LinkedIn"><Link2 size={17} /></a></div><span>Designed &amp; built with intent</span></footer></section>

      <FloatingDock />
    </main>
  )
}
