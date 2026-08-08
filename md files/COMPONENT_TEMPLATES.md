# Complete React Component Templates with Framer Motion
## Ready-to-Use Code for Aaditya's Portfolio

---

## Setup Files

### 1. Motion Context Setup
```typescript
// src/context/MotionContext.tsx
import React, { createContext, ReactNode, useEffect, useState } from 'react';

interface MotionContextType {
  instant: number;
  fast: number;
  standard: number;
  slow: number;
  easing: number[];
  prefersReducedMotion: boolean;
}

export const MotionContext = createContext<MotionContextType>({
  instant: 0.15,
  fast: 0.3,
  standard: 0.4,
  slow: 0.6,
  easing: [0.25, 0.46, 0.45, 0.94],
  prefersReducedMotion: false,
});

export const MotionProvider = ({ children }: { children: ReactNode }) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <MotionContext.Provider
      value={{
        instant: prefersReducedMotion ? 0 : 0.15,
        fast: prefersReducedMotion ? 0 : 0.3,
        standard: prefersReducedMotion ? 0 : 0.4,
        slow: prefersReducedMotion ? 0 : 0.6,
        easing: [0.25, 0.46, 0.45, 0.94],
        prefersReducedMotion,
      }}
    >
      {children}
    </MotionContext.Provider>
  );
};
```

### 2. App Layout with AnimatePresence
```typescript
// src/App.tsx
import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionProvider } from './context/MotionContext';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ExperiencePage from './pages/ExperiencePage';
import ContactPage from './pages/ContactPage';

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionProvider>
      <BrowserRouter>
        <Navigation />
        <AppRoutes />
      </BrowserRouter>
    </MotionProvider>
  );
}
```

---

## Component Templates

### Hero Section
```typescript
// src/components/Hero.tsx
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { MotionContext } from '../context/MotionContext';

interface HeroProps {
  headline: string;
  subheadline: string;
  avatarSrc: string;
  avatarAlt: string;
  ctaButtons?: Array<{
    label: string;
    href: string;
    primary?: boolean;
  }>;
}

export const HeroHeadline = ({ text }: { text: string }) => {
  const { standard, easing } = useContext(MotionContext);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: standard,
        ease: easing,
        delay: i * 0.02,
      },
    }),
  };

  return (
    <motion.h1
      className="hero-headline"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {text.split('').map((char, i) => (
        <motion.span key={i} custom={i} variants={letterVariants}>
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.h1>
  );
};

export const HeroAvatar = ({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) => {
  const { standard, easing } = useContext(MotionContext);

  const avatarVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: standard,
        ease: 'easeOut',
        delay: 0.3,
      },
    },
  };

  const hoverVariants = {
    hover: {
      y: -12,
      transition: {
        duration: 0.3,
        ease: easing,
      },
    },
  };

  return (
    <motion.img
      src={src}
      alt={alt}
      className="hero-avatar"
      variants={avatarVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      variants={hoverVariants}
    />
  );
};

export const ScrollIndicator = () => {
  const pulseVariants = {
    animate: {
      opacity: [1, 0.5, 1],
      y: [0, 8, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <motion.div
      className="scroll-indicator"
      variants={pulseVariants}
      initial="animate"
      animate="animate"
    >
      ↓ scroll
    </motion.div>
  );
};

export const Hero: React.FC<HeroProps> = ({
  headline,
  subheadline,
  avatarSrc,
  avatarAlt,
  ctaButtons = [],
}) => {
  const { standard, easing } = useContext(MotionContext);

  const subheadlineVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: standard,
        ease: easing,
        delay: 0.2,
      },
    },
  };

  const ctaContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.4,
      },
    },
  };

  const ctaButtonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section className="hero">
      <HeroHeadline text={headline} />

      <motion.p
        className="hero-subheadline"
        variants={subheadlineVariants}
        initial="hidden"
        animate="visible"
      >
        {subheadline}
      </motion.p>

      <HeroAvatar src={avatarSrc} alt={avatarAlt} />

      <motion.div
        className="hero-cta-buttons"
        variants={ctaContainerVariants}
        initial="hidden"
        animate="visible"
      >
        {ctaButtons.map((btn, idx) => (
          <motion.a
            key={idx}
            href={btn.href}
            className={`cta-button ${btn.primary ? 'primary' : 'secondary'}`}
            variants={ctaButtonVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {btn.label}
          </motion.a>
        ))}
      </motion.div>

      <ScrollIndicator />
    </section>
  );
};
```

### Project Card with Grid
```typescript
// src/components/ProjectCard.tsx
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useContext } from 'react';
import { MotionContext } from '../context/MotionContext';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tech: string[];
  link: string;
}

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index = 0,
}) => {
  const [isHovering, setIsHovering] = useState(false);
  const { fast, easing } = useContext(MotionContext);

  const cardVariants = {
    rest: {
      y: 0,
      boxShadow: '0 0px 0px rgba(0, 159, 255, 0)',
    },
    hover: {
      y: -16,
      boxShadow: '0 20px 40px rgba(0, 159, 255, 0.2)',
    },
  };

  const imageVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.08 },
  };

  const borderVariants = {
    rest: { borderColor: 'rgba(102, 102, 102, 1)' },
    hover: { borderColor: 'rgba(0, 153, 255, 1)' },
  };

  return (
    <motion.a
      href={project.link}
      className="project-card"
      variants={cardVariants}
      initial="rest"
      whileHover="hover"
      onHoverStart={() => setIsHovering(true)}
      onHoverEnd={() => setIsHovering(false)}
      transition={{ duration: fast, ease: easing }}
    >
      <motion.div
        className="card-image-wrapper"
        variants={imageVariants}
        transition={{ duration: fast }}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          className="card-image"
          loading="lazy"
        />
      </motion.div>

      <motion.div variants={borderVariants} transition={{ duration: fast }}>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-description">{project.description}</p>

        <div className="tech-badges">
          {project.tech.map((tech, idx) => (
            <motion.span
              key={tech}
              className="tech-badge"
              initial={{ opacity: 0.7 }}
              animate={{ opacity: isHovering ? 1 : 0.7 }}
              transition={{
                delay: idx * 0.05,
                duration: fast,
              }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.a>
  );
};

interface ProjectGridProps {
  projects: Project[];
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ projects }) => {
  const { standard, easing } = useContext(MotionContext);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: standard,
        ease: easing,
      },
    },
  };

  return (
    <motion.div
      className="projects-grid"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {projects.map((project, idx) => (
        <motion.div key={project.id} variants={itemVariants}>
          <ProjectCard project={project} index={idx} />
        </motion.div>
      ))}
    </motion.div>
  );
};
```

### Navigation Bar
```typescript
// src/components/Navigation.tsx
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useContext } from 'react';
import { MotionContext } from '../context/MotionContext';
import { AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '/projects', label: 'Projects' },
  { href: '/experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export const Navigation: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { instant, fast, standard, easing } = useContext(MotionContext);

  const mobileMenuVariants = {
    hidden: { x: -300, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: standard,
        ease: easing,
      },
    },
    exit: {
      x: -300,
      opacity: 0,
      transition: {
        duration: standard,
        ease: easing,
      },
    },
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const hamburgerLineVariants = {
    closed: { rotate: 0, y: 0 },
    open: (i: number) => ({
      rotate: i === 0 ? 45 : i === 1 ? -45 : 0,
      y: i === 0 ? 8 : i === 1 ? -8 : 0,
    }),
  };

  return (
    <motion.nav className="navigation">
      <a href="/" className="nav-logo">
        aaditya
      </a>

      {/* Desktop Navigation */}
      <div className="nav-links-desktop">
        {NAV_LINKS.map((link) => (
          <motion.a
            key={link.href}
            href={link.href}
            className="nav-link"
            whileHover={{ color: 'rgba(0, 153, 255, 1)' }}
            transition={{ duration: instant }}
          >
            {link.label}
          </motion.a>
        ))}
      </div>

      {/* Desktop CTA Button */}
      <motion.a
        href="#contact"
        className="cta-button-nav"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: instant }}
      >
        Contact
      </motion.a>

      {/* Mobile Hamburger */}
      <motion.button
        className="hamburger-button"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Navigation Menu"
        aria-expanded={isMobileMenuOpen}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            custom={i}
            variants={hamburgerLineVariants}
            initial="closed"
            animate={isMobileMenuOpen ? 'open' : 'closed'}
            transition={{ duration: instant }}
          />
        ))}
      </motion.button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="mobile-menu-backdrop"
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              className="mobile-menu"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: fast,
                    delay: idx * 0.05,
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                className="mobile-cta-button"
                onClick={() => setIsMobileMenuOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: fast,
                  delay: NAV_LINKS.length * 0.05,
                }}
              >
                Contact
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
```

### Timeline Section
```typescript
// src/components/Timeline.tsx
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { MotionContext } from '../context/MotionContext';

interface TimelineItem {
  id: string;
  date: string;
  title: string;
  company: string;
  description: string;
  highlights: string[];
}

interface TimelineProps {
  items: TimelineItem[];
}

export const Timeline: React.FC<TimelineProps> = ({ items }) => {
  const { standard, easing } = useContext(MotionContext);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: standard,
        ease: easing,
      },
    },
  };

  const dotVariants = {
    hidden: { scale: 0 },
    visible: {
      scale: 1,
      transition: {
        duration: standard,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      className="timeline"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {items.map((item, idx) => (
        <motion.div
          key={item.id}
          className="timeline-item"
          variants={itemVariants}
        >
          <motion.div
            className="timeline-dot"
            variants={dotVariants}
            transition={{ delay: 0.1 }}
          />

          <div className="timeline-content">
            <time className="timeline-date">{item.date}</time>
            <h3 className="timeline-title">{item.title}</h3>
            <p className="timeline-company">{item.company}</p>
            <p className="timeline-description">{item.description}</p>

            <ul className="timeline-highlights">
              {item.highlights.map((highlight, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{
                    delay: idx * 0.05,
                    duration: standard,
                  }}
                  viewport={{ once: true }}
                >
                  {highlight}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
```

### Skill Badges
```typescript
// src/components/SkillBadge.tsx
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { MotionContext } from '../context/MotionContext';

interface SkillBadgeProps {
  skill: string;
  variant?: 'primary' | 'secondary' | 'highlight';
  index?: number;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({
  skill,
  variant = 'primary',
  index = 0,
}) => {
  const { instant, easing } = useContext(MotionContext);

  const badgeVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: instant,
        delay: index * 0.05,
        ease: 'easeOut',
      },
    },
  };

  const hoverVariants = {
    hover: {
      scale: 1.15,
      backgroundColor: 'rgba(0, 255, 0, 1)',
      color: 'rgba(0, 0, 0, 1)',
      transition: {
        duration: instant,
        ease: easing,
      },
    },
  };

  return (
    <motion.span
      className={`skill-badge ${variant}`}
      variants={badgeVariants}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true }}
    >
      {skill}
    </motion.span>
  );
};

interface SkillGroupProps {
  category: string;
  skills: string[];
  variant?: 'primary' | 'secondary' | 'highlight';
}

export const SkillGroup: React.FC<SkillGroupProps> = ({
  category,
  skills,
  variant = 'primary',
}) => {
  return (
    <div className="skill-group">
      <h3 className="skill-group-label">{category}</h3>
      <div className="skill-badges-container">
        {skills.map((skill, idx) => (
          <SkillBadge
            key={skill}
            skill={skill}
            variant={variant}
            index={idx}
          />
        ))}
      </div>
    </div>
  );
};
```

### Contact Form
```typescript
// src/components/ContactForm.tsx
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useContext } from 'react';
import { MotionContext } from '../context/MotionContext';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const { fast, standard, easing } = useContext(MotionContext);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = 'Valid email is required';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Replace with your actual form submission endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitSuccess(false), 4000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formContainerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: standard,
        ease: easing,
        staggerChildren: 0.1,
      },
    },
  };

  const formGroupVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: standard,
        ease: easing,
      },
    },
  };

  const errorVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: fast,
      },
    },
  };

  const successVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: standard,
        ease: 'easeOut',
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: fast,
      },
    },
  };

  return (
    <motion.form
      className="contact-form"
      onSubmit={handleSubmit}
      variants={formContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {/* Name Field */}
      <motion.div className="form-group" variants={formGroupVariants}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <motion.span
            className="error-message"
            variants={errorVariants}
            initial="hidden"
            animate="visible"
          >
            {errors.name}
          </motion.span>
        )}
      </motion.div>

      {/* Email Field */}
      <motion.div className="form-group" variants={formGroupVariants}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <motion.span
            className="error-message"
            variants={errorVariants}
            initial="hidden"
            animate="visible"
          >
            {errors.email}
          </motion.span>
        )}
      </motion.div>

      {/* Subject Field */}
      <motion.div className="form-group" variants={formGroupVariants}>
        <label htmlFor="subject">Subject</label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          placeholder="What is this about?"
          aria-invalid={!!errors.subject}
        />
        {errors.subject && (
          <motion.span
            className="error-message"
            variants={errorVariants}
            initial="hidden"
            animate="visible"
          >
            {errors.subject}
          </motion.span>
        )}
      </motion.div>

      {/* Message Field */}
      <motion.div className="form-group" variants={formGroupVariants}>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Your message here..."
          rows={5}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <motion.span
            className="error-message"
            variants={errorVariants}
            initial="hidden"
            animate="visible"
          >
            {errors.message}
          </motion.span>
        )}
      </motion.div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        className="submit-button"
        disabled={isSubmitting}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        variants={formGroupVariants}
      >
        {isSubmitting ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            ⚙️
          </motion.span>
        ) : (
          'Send Message'
        )}
      </motion.button>

      {/* Success Message */}
      {submitSuccess && (
        <motion.div
          className="success-message"
          variants={successVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          ✓ Message sent! I'll get back to you soon.
        </motion.div>
      )}
    </motion.form>
  );
};
```

### Page Transition Wrapper
```typescript
// src/components/PageTransition.tsx
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { MotionContext } from '../context/MotionContext';

interface PageTransitionProps {
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const { standard, easing } = useContext(MotionContext);

  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: standard,
        ease: easing,
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: standard,
        ease: easing,
      },
    },
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
};
```

---

## CSS Styles

### Base Styles
```css
/* src/styles/base.css */
:root {
  --color-bg-primary: #000000;
  --color-bg-secondary: #0a0a0a;
  --color-text-primary: #ffffff;
  --color-text-secondary: #999999;
  --color-text-muted: #666666;
  --color-accent-tech: #00ff00;
  --color-accent-work: #0099ff;
  --color-accent-warning: #ffaa00;
  --color-accent-success: #00cc88;

  --type-xs: 16px;
  --type-sm: 20px;
  --type-md: 32px;
  --type-lg: 42px;
  --type-xl: 64px;
  --type-2xl: 96px;
  --type-3xl: 120px;

  --space-xs: 8px;
  --space-sm: 16px;
  --space-md: 24px;
  --space-lg: 48px;
  --space-xl: 64px;
  --space-2xl: 96px;

  --motion-instant: 0.15s;
  --motion-fast: 0.3s;
  --motion-standard: 0.4s;
  --motion-slow: 0.6s;
  --motion-ease: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'EaseDouble', system-ui, -apple-system, sans-serif;
  background: var(--color-bg-primary);
  color: var(--color-text-primary);
  line-height: 1.6;
}

html {
  scroll-behavior: smooth;
}

/* Mobile First */
@media (max-width: 768px) {
  :root {
    --type-3xl: 56px;
    --type-2xl: 48px;
    --type-xl: 36px;
    --type-lg: 28px;
    --space-xl: 48px;
    --space-2xl: 64px;
  }
}
```

### Component Styles
```css
/* src/styles/components.css */

/* Navigation */
.navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 56px;
  padding: 0 var(--space-lg);
  border-bottom: 1px solid var(--color-text-muted);
  position: sticky;
  top: 0;
  z-index: 1000;
  background: var(--color-bg-primary);
}

.nav-logo {
  font-size: var(--type-md);
  font-weight: 900;
  color: var(--color-text-primary);
  text-decoration: none;
}

.nav-links-desktop {
  display: flex;
  gap: var(--space-lg);
}

.nav-link {
  font-size: var(--type-xs);
  font-weight: 600;
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--motion-fast);
}

@media (max-width: 768px) {
  .nav-links-desktop {
    display: none;
  }
}

/* Hero */
.hero {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: var(--space-xl);
}

.hero-headline {
  font-size: var(--type-3xl);
  font-weight: 900;
  margin-bottom: var(--space-md);
  line-height: 1.1;
}

.hero-subheadline {
  font-size: var(--type-lg);
  color: var(--color-text-secondary);
  max-width: 60ch;
  margin-bottom: var(--space-lg);
}

.hero-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  margin-top: var(--space-lg);
  box-shadow: 0 8px 32px rgba(0, 255, 0, 0.1);
}

/* Project Card */
.project-card {
  display: block;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-text-muted);
  border-radius: 4px;
  padding: var(--space-md);
  text-decoration: none;
  color: inherit;
  cursor: pointer;
}

.card-image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 2px;
  margin-bottom: var(--space-sm);
  display: block;
}

.card-title {
  font-size: var(--type-md);
  font-weight: 800;
  margin-bottom: var(--space-xs);
}

.card-description {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-sm);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.tech-badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.tech-badge {
  display: inline-block;
  background: var(--color-accent-tech);
  color: var(--color-bg-primary);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 2px;
  text-transform: uppercase;
}

/* Timeline */
.timeline {
  position: relative;
  padding-left: var(--space-lg);
}

.timeline::before {
  content: '';
  position: absolute;
  left: 12px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--color-accent-tech);
  opacity: 0.3;
}

.timeline-item {
  position: relative;
  margin-bottom: var(--space-lg);
  padding-left: var(--space-lg);
}

.timeline-dot {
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

.timeline-date {
  font-size: var(--type-xs);
  color: var(--color-accent-tech);
  font-weight: 600;
}

.timeline-title {
  font-size: var(--type-md);
  font-weight: 800;
  margin-bottom: var(--space-xs);
}

.timeline-highlights {
  list-style: none;
  border-left: 2px solid var(--color-accent-work);
  padding-left: var(--space-md);
  margin-top: var(--space-sm);
}

.timeline-highlights li {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  margin-bottom: 6px;
}

.timeline-highlights li::before {
  content: '→ ';
  color: var(--color-accent-work);
  font-weight: 600;
  margin-right: 4px;
}

/* Forms */
.form-group {
  margin-bottom: var(--space-md);
}

.form-group label {
  display: block;
  font-size: var(--type-xs);
  font-weight: 600;
  margin-bottom: var(--space-xs);
  color: var(--color-text-primary);
}

.form-group input,
.form-group textarea {
  width: 100%;
  background: var(--color-bg-primary);
  border: 1px solid var(--color-text-muted);
  color: var(--color-text-primary);
  padding: var(--space-sm);
  font-size: var(--type-xs);
  border-radius: 2px;
  font-family: inherit;
  transition: border-color var(--motion-fast);
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--color-accent-tech);
  box-shadow: 0 0 0 2px rgba(0, 255, 0, 0.1);
}

.error-message {
  display: block;
  font-size: 12px;
  color: var(--color-accent-warning);
  margin-top: 4px;
}

/* Buttons */
.cta-button,
.submit-button {
  display: inline-block;
  padding: 12px 20px;
  background: var(--color-accent-tech);
  color: var(--color-bg-primary);
  border: none;
  border-radius: 2px;
  font-size: var(--type-xs);
  font-weight: 700;
  cursor: pointer;
  transition: all var(--motion-fast);
  text-decoration: none;
  font-family: inherit;
}

.cta-button:hover,
.submit-button:hover {
  opacity: 0.85;
}

.cta-button:disabled,
.submit-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Skill Badges */
.skill-badge {
  display: inline-block;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-accent-tech);
  color: var(--color-accent-tech);
  padding: 8px 12px;
  border-radius: 20px;
  font-size: var(--type-xs);
  font-weight: 600;
  margin-right: var(--space-xs);
  margin-bottom: var(--space-xs);
  transition: all var(--motion-fast);
}

.skill-badge.secondary {
  border-color: var(--color-accent-work);
  color: var(--color-accent-work);
}

.skill-badge.highlight {
  border-color: var(--color-accent-success);
  color: var(--color-accent-success);
  background: rgba(0, 204, 136, 0.05);
}

/* Responsive */
@media (max-width: 768px) {
  .hero {
    height: auto;
    min-height: 50vh;
    padding: var(--space-lg);
  }

  .timeline::before {
    display: none;
  }

  .timeline-dot {
    display: none;
  }

  .timeline-item {
    padding-left: 0;
    background: var(--color-bg-secondary);
    border: 1px solid var(--color-text-muted);
    padding: var(--space-md);
    border-radius: 2px;
    margin-bottom: var(--space-md);
  }
}
```

---

## Usage Example: Full Page Component

```typescript
// src/pages/HomePage.tsx
import { Hero } from '../components/Hero';
import { ProjectGrid } from '../components/ProjectCard';
import { SkillGroup } from '../components/SkillBadge';
import { ContactForm } from '../components/ContactForm';
import { PageTransition } from '../components/PageTransition';
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { MotionContext } from '../context/MotionContext';
import projects from '../data/projects.json';
import skills from '../data/skills.json';

export default function HomePage() {
  const { standard, easing } = useContext(MotionContext);

  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: standard,
        ease: easing,
      },
    },
  };

  return (
    <PageTransition>
      <main>
        {/* Hero */}
        <Hero
          headline="Hi, I'm Aaditya"
          subheadline="Backend engineer building AI-powered health tech at Periscope Tech. I optimize databases, design cloud infrastructure, and integrate LLMs into production systems."
          avatarSrc="/images/hero-avatar.png"
          avatarAlt="Aaditya Jaiswar"
          ctaButtons={[
            { label: 'View My Work', href: '#projects', primary: true },
            { label: 'Contact Me', href: '#contact' },
          ]}
        />

        {/* Featured Projects */}
        <motion.section
          className="section-featured-projects"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <h2>Featured Projects</h2>
          <ProjectGrid projects={projects.projects.slice(0, 3)} />
        </motion.section>

        {/* Skills */}
        <motion.section
          className="section-skills"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <h2>Technical Skills</h2>
          <div className="skills-grid">
            <SkillGroup
              category="Infrastructure"
              skills={skills.skills.infrastructure.items.map((s: any) => s.name)}
              variant="primary"
            />
            <SkillGroup
              category="Languages"
              skills={skills.skills.languages.items.map((s: any) => s.name)}
              variant="secondary"
            />
            <SkillGroup
              category="Specialties"
              skills={skills.skills.specialties.items.map((s: any) => s.name)}
              variant="highlight"
            />
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section
          id="contact"
          className="section-contact"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <h2>Let's Work Together</h2>
          <ContactForm />
        </motion.section>
      </main>
    </PageTransition>
  );
}
```

---

## Quick Integration Checklist

- [ ] Install Framer Motion: `npm install framer-motion`
- [ ] Set up MotionContext and wrap App with MotionProvider
- [ ] Copy component templates and customize
- [ ] Add CSS styles to your stylesheet
- [ ] Update import paths to match your project structure
- [ ] Test animations with `prefers-reduced-motion` enabled
- [ ] Run Lighthouse to verify performance > 90
- [ ] Test keyboard navigation (Tab through all elements)
- [ ] Test with screen reader (NVDA, VoiceOver, JAWS)

---

All components are ready to integrate. Modify colors, spacing, and animations to match your specific design needs!
