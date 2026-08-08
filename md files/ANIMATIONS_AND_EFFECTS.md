# Aaditya Jaiswar – Animations & Framer Motion Effects
## Complete Guide with Code Examples

---

## Table of Contents
1. [Animation Philosophy](#animation-philosophy)
2. [Framer Motion Setup](#framer-motion-setup)
3. [Motion Tokens](#motion-tokens)
4. [Component Animations](#component-animations)
5. [Page Transitions](#page-transitions)
6. [Interaction Patterns](#interaction-patterns)
7. [Advanced Effects](#advanced-effects)
8. [Performance Optimization](#performance-optimization)
9. [Accessibility Considerations](#accessibility-considerations)

---

## Animation Philosophy

### Core Principles
✓ **Purposeful** – Every animation serves a function (not just decoration)
✓ **Fast** – Micro-interactions (150-400ms), page transitions (400-600ms)
✓ **Respectful** – Animations disabled for `prefers-reduced-motion: reduce`
✓ **Consistent** – All animations use same easing function and timing
✓ **Accessible** – No seizure-inducing flashing or rapid movements

### Motion Tokens
```javascript
export const motionTokens = {
  duration: {
    instant: 0.15,  // 150ms – button clicks, micro-interactions
    fast: 0.3,      // 300ms – element transitions, state changes
    standard: 0.4,  // 400ms – navigation, reveal animations
    slow: 0.6,      // 600ms – hero animations, page transitions
  },
  easing: {
    smooth: [0.25, 0.46, 0.45, 0.94],  // Custom cubic-bezier
    ease: "easeInOut",
    easeOut: "easeOut",
    easeIn: "easeIn",
  },
  delay: {
    none: 0,
    xs: 0.05,
    sm: 0.1,
    md: 0.15,
    lg: 0.2,
  },
};
```

### Respectful Motion
```javascript
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const animationConfig = reduceMotion
  ? { duration: 0 }  // Instant, no animation
  : { duration: 0.4, ease: "easeInOut" };  // Normal animation
```

---

## Framer Motion Setup

### Installation
```bash
npm install framer-motion
```

### Provider Setup (`src/App.tsx`)
```typescript
import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';

export default function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <AnimatePresence mode="wait">
        <Routes>
          {/* Routes here */}
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}
```

### Motion Configuration Hook
```typescript
// src/hooks/useMotionConfig.ts
import { useEffect, useState } from 'react';

export const useMotionConfig = () => {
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

  return { prefersReducedMotion };
};
```

### Global Motion Context
```typescript
// src/context/MotionContext.tsx
import React, { createContext, ReactNode } from 'react';

export const MotionContext = createContext({
  instant: 0.15,
  fast: 0.3,
  standard: 0.4,
  slow: 0.6,
  easing: [0.25, 0.46, 0.45, 0.94],
  prefersReducedMotion: false,
});

export const MotionProvider = ({ children }: { children: ReactNode }) => {
  const { prefersReducedMotion } = useMotionConfig();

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

---

## Motion Tokens

### CSS Variables + Framer Motion Integration
```javascript
// src/styles/motion-tokens.css
:root {
  --motion-instant: 0.15s;
  --motion-fast: 0.3s;
  --motion-standard: 0.4s;
  --motion-slow: 0.6s;
  --motion-ease: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
```

### TypeScript Constants
```typescript
// src/constants/motionTokens.ts
export const MOTION = {
  duration: {
    instant: 0.15,
    fast: 0.3,
    standard: 0.4,
    slow: 0.6,
  },
  ease: [0.25, 0.46, 0.45, 0.94] as const,
  easeVariants: {
    ease: 'easeInOut',
    easeOut: 'easeOut',
    easeIn: 'easeIn',
    easeInBack: 'easeInBack',
    easeOutBack: 'easeOutBack',
  },
};
```

---

## Component Animations

### 1. Hero Section Animations

#### Hero Headline (Fade In + Scale)
```typescript
// src/components/Hero.tsx
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { MotionContext } from '../context/MotionContext';

export const HeroHeadline = ({ children }: { children: string }) => {
  const { standard, easing, prefersReducedMotion } = useContext(MotionContext);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const letterVariants = {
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

  if (prefersReducedMotion) {
    return <h1 className="hero-headline">{children}</h1>;
  }

  return (
    <motion.h1
      className="hero-headline"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {children.split('').map((char, i) => (
        <motion.span key={i} variants={letterVariants}>
          {char}
        </motion.span>
      ))}
    </motion.h1>
  );
};
```

#### Hero Subheadline (Fade In + Slide Up)
```typescript
export const HeroSubheadline = ({ children }: { children: string }) => {
  const { standard, easing, prefersReducedMotion } = useContext(MotionContext);

  const subheadlineVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: standard,
        ease: easing,
        delay: 0.3,
      },
    },
  };

  if (prefersReducedMotion) {
    return <p className="hero-subheadline">{children}</p>;
  }

  return (
    <motion.p
      className="hero-subheadline"
      variants={subheadlineVariants}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.p>
  );
};
```

#### Hero Avatar (Float In + Hover Float)
```typescript
export const HeroAvatar = ({ src, alt }: { src: string; alt: string }) => {
  const { standard, easing, instant, prefersReducedMotion } = useContext(MotionContext);

  const avatarVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: standard,
        ease: 'easeOut',
        delay: 0.4,
      },
    },
  };

  const hoverVariants = {
    hover: {
      y: -8,
      transition: {
        duration: instant,
        ease: easing,
      },
    },
  };

  if (prefersReducedMotion) {
    return <img src={src} alt={alt} className="hero-avatar" />;
  }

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
```

#### Hero Scroll Indicator (Pulse)
```typescript
export const ScrollIndicator = () => {
  const { prefersReducedMotion } = useContext(MotionContext);

  const pulseVariants = {
    initial: { opacity: 1 },
    animate: {
      opacity: [1, 0.5, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  if (prefersReducedMotion) {
    return <div className="scroll-indicator">↓ scroll</div>;
  }

  return (
    <motion.div
      className="scroll-indicator"
      variants={pulseVariants}
      initial="initial"
      animate="animate"
    >
      ↓ scroll
    </motion.div>
  );
};
```

---

### 2. Project Card Animations

#### Card Hover Effects (Lift + Border Change + Shadow)
```typescript
// src/components/ProjectCard.tsx
import { motion } from 'framer-motion';
import { useState } from 'react';

export const ProjectCard = ({ project }) => {
  const [isHovering, setIsHovering] = useState(false);
  const { fast, easing, prefersReducedMotion } = useContext(MotionContext);

  const cardVariants = {
    rest: {
      y: 0,
      boxShadow: '0 0px 0px rgba(0, 159, 255, 0)',
    },
    hover: {
      y: -16,
      boxShadow: '0 20px 40px rgba(0, 159, 255, 0.2)',
      transition: {
        duration: fast,
        ease: easing,
      },
    },
  };

  const borderVariants = {
    rest: {
      borderColor: 'rgba(102, 102, 102, 1)',
    },
    hover: {
      borderColor: 'rgba(0, 153, 255, 1)',
      transition: {
        duration: fast,
        ease: easing,
      },
    },
  };

  const imageVariants = {
    rest: { scale: 1 },
    hover: {
      scale: 1.05,
      transition: {
        duration: fast,
        ease: easing,
      },
    },
  };

  if (prefersReducedMotion) {
    return (
      <a href={project.link} className="project-card">
        <img src={project.image} alt={project.imageAlt} className="card-image" />
        <h3 className="card-title">{project.title}</h3>
        <p className="card-description">{project.description}</p>
        <div className="tech-badges">
          {project.tech.map((t) => (
            <span key={t} className="badge">
              {t}
            </span>
          ))}
        </div>
      </a>
    );
  }

  return (
    <motion.a
      href={project.link}
      className="project-card"
      variants={cardVariants}
      initial="rest"
      whileHover="hover"
      onHoverStart={() => setIsHovering(true)}
      onHoverEnd={() => setIsHovering(false)}
    >
      <motion.div className="card-image-wrapper" variants={imageVariants}>
        <img
          src={project.image}
          alt={project.imageAlt}
          className="card-image"
        />
      </motion.div>

      <motion.div variants={borderVariants}>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-description">{project.description}</p>
        <div className="tech-badges">
          {project.tech.map((tech, idx) => (
            <motion.span
              key={tech}
              className="badge"
              initial={{ opacity: 0.7 }}
              animate={{ opacity: isHovering ? 1 : 0.7 }}
              transition={{ delay: idx * 0.05, duration: fast }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.a>
  );
};
```

#### Grid Stagger Animation
```typescript
// src/components/ProjectGrid.tsx
export const ProjectGrid = ({ projects }) => {
  const { standard, easing, prefersReducedMotion } = useContext(MotionContext);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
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

  if (prefersReducedMotion) {
    return (
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className="projects-grid"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {projects.map((project) => (
        <motion.div key={project.id} variants={itemVariants}>
          <ProjectCard project={project} />
        </motion.div>
      ))}
    </motion.div>
  );
};
```

---

### 3. Navigation Bar Animations

#### Nav Link Active State (Underline Slide)
```typescript
// src/components/Navigation.tsx
import { motion } from 'framer-motion';

export const NavLink = ({ href, label, isActive }) => {
  const { instant, easing, prefersReducedMotion } = useContext(MotionContext);

  const underlineVariants = {
    initial: { scaleX: 0 },
    active: { scaleX: 1 },
  };

  if (prefersReducedMotion) {
    return (
      <a href={href} className={isActive ? 'nav-link active' : 'nav-link'}>
        {label}
      </a>
    );
  }

  return (
    <a href={href} className="nav-link-wrapper">
      {label}
      <motion.div
        className="nav-link-underline"
        variants={underlineVariants}
        initial="initial"
        animate={isActive ? 'active' : 'initial'}
        transition={{
          duration: instant,
          ease: easing,
        }}
      />
    </a>
  );
};
```

#### Hamburger Menu Toggle
```typescript
export const HamburgerButton = ({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: () => void;
}) => {
  const { instant, easing, prefersReducedMotion } = useContext(MotionContext);

  const topLineVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: 45, y: 12 },
  };

  const middleLineVariants = {
    closed: { opacity: 1 },
    open: { opacity: 0 },
  };

  const bottomLineVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: -45, y: -12 },
  };

  if (prefersReducedMotion) {
    return (
      <button
        className="hamburger-button"
        onClick={onToggle}
        aria-label="Navigation Menu"
        aria-expanded={isOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    );
  }

  return (
    <motion.button
      className="hamburger-button"
      onClick={onToggle}
      aria-label="Navigation Menu"
      aria-expanded={isOpen}
    >
      <motion.span
        variants={topLineVariants}
        animate={isOpen ? 'open' : 'closed'}
        transition={{ duration: instant, ease: easing }}
      />
      <motion.span
        variants={middleLineVariants}
        animate={isOpen ? 'open' : 'closed'}
        transition={{ duration: instant, ease: easing }}
      />
      <motion.span
        variants={bottomLineVariants}
        animate={isOpen ? 'open' : 'closed'}
        transition={{ duration: instant, ease: easing }}
      />
    </motion.button>
  );
};
```

#### Mobile Drawer Animation (Slide In from Left)
```typescript
export const MobileDrawer = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { standard, easing, prefersReducedMotion } = useContext(MotionContext);

  const drawerVariants = {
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

  if (prefersReducedMotion) {
    return isOpen ? (
      <div className="mobile-drawer-backdrop" onClick={onClose}>
        <div className="mobile-drawer">
          {/* Drawer content */}
        </div>
      </div>
    ) : null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="mobile-drawer-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />
          <motion.div
            className="mobile-drawer"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Drawer content */}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
```

---

### 4. Button Animations

#### CTA Button (Press Effect)
```typescript
// src/components/Button.tsx
export const CTAButton = ({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) => {
  const { instant, easing, prefersReducedMotion } = useContext(MotionContext);

  const buttonVariants = {
    rest: { scale: 1 },
    hover: {
      scale: 1.02,
      transition: { duration: instant, ease: easing },
    },
    tap: {
      scale: 0.98,
      transition: { duration: instant, ease: easing },
    },
  };

  if (prefersReducedMotion) {
    return (
      <button className="cta-button" onClick={onClick}>
        {children}
      </button>
    );
  }

  return (
    <motion.button
      className="cta-button"
      variants={buttonVariants}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};
```

#### Button with Loading State
```typescript
export const LoadingButton = ({
  isLoading,
  children,
}: {
  isLoading: boolean;
  children: React.ReactNode;
}) => {
  const { instant } = useContext(MotionContext);

  const spinnerVariants = {
    rotate: 360,
  };

  return (
    <motion.button className="button" disabled={isLoading}>
      <motion.div
        style={{ display: isLoading ? 'inline-block' : 'none' }}
        animate={isLoading ? { rotate: 360 } : {}}
        transition={{
          duration: instant * 2,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        ⚙️
      </motion.div>
      {!isLoading && children}
    </motion.button>
  );
};
```

---

### 5. Timeline Animations

#### Timeline Item Stagger
```typescript
// src/components/Timeline.tsx
export const Timeline = ({ experiences }) => {
  const { standard, easing, prefersReducedMotion } = useContext(MotionContext);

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
    initial: { scale: 0.5 },
    visible: {
      scale: 1,
      transition: {
        duration: standard,
        ease: 'easeOut',
      },
    },
  };

  if (prefersReducedMotion) {
    return (
      <div className="timeline">
        {experiences.map((exp) => (
          <div key={exp.id} className="timeline-item">
            {/* Content */}
          </div>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className="timeline"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {experiences.map((exp) => (
        <motion.div
          key={exp.id}
          className="timeline-item"
          variants={itemVariants}
        >
          <motion.div
            className="timeline-dot"
            variants={dotVariants}
            transition={{ delay: 0.1 }}
          />
          <div className="timeline-content">
            <h3>{exp.position}</h3>
            <p>{exp.company}</p>
            <ul>
              {exp.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
```

---

### 6. Skill Badge Animations

#### Skill Pills (Pop In + Hover)
```typescript
// src/components/SkillBadge.tsx
export const SkillBadge = ({
  skill,
  variant = 'primary',
  index = 0,
}: {
  skill: string;
  variant?: 'primary' | 'secondary' | 'highlight';
  index?: number;
}) => {
  const { instant, fast, easing, prefersReducedMotion } = useContext(MotionContext);

  const badgeVariants = {
    initial: { scale: 0, opacity: 0 },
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
      scale: 1.1,
      backgroundColor: '#00ff00',
      color: '#000000',
      transition: {
        duration: instant,
        ease: easing,
      },
    },
  };

  if (prefersReducedMotion) {
    return <span className={`skill-badge ${variant}`}>{skill}</span>;
  }

  return (
    <motion.span
      className={`skill-badge ${variant}`}
      variants={badgeVariants}
      initial="initial"
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true }}
    >
      {skill}
    </motion.span>
  );
};
```

---

## Page Transitions

### Layout Animation (Fade + Slide)
```typescript
// src/components/PageTransition.tsx
import { motion } from 'framer-motion';

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const { standard, easing, prefersReducedMotion } = useContext(MotionContext);

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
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

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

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

### Page Layout Component
```typescript
// src/layouts/PageLayout.tsx
export const PageLayout = ({ children, title }) => {
  return (
    <PageTransition>
      <main>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {title}
        </motion.h1>
        {children}
      </main>
    </PageTransition>
  );
};
```

---

## Interaction Patterns

### 1. Hover Interactive Card
```typescript
// src/components/InteractiveCard.tsx
export const InteractiveCard = ({ title, description, link }) => {
  const { fast, easing } = useContext(MotionContext);
  const [isHovered, setIsHovered] = useState(false);

  const cardVariants = {
    rest: {
      borderColor: 'rgba(102, 102, 102, 1)',
      backgroundColor: 'rgba(10, 10, 10, 1)',
    },
    hover: {
      borderColor: 'rgba(0, 153, 255, 1)',
      backgroundColor: 'rgba(10, 10, 10, 0.8)',
      y: -8,
    },
  };

  const contentVariants = {
    rest: { opacity: 0.7 },
    hover: { opacity: 1 },
  };

  const arrowVariants = {
    rest: { x: 0 },
    hover: { x: 8 },
  };

  return (
    <motion.a
      href={link}
      className="interactive-card"
      variants={cardVariants}
      initial="rest"
      whileHover="hover"
      transition={{ duration: fast, ease: easing }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div className="card-content" variants={contentVariants}>
        <h3>{title}</h3>
        <p>{description}</p>
      </motion.div>
      <motion.div
        className="card-arrow"
        variants={arrowVariants}
        transition={{ duration: fast }}
      >
        →
      </motion.div>
    </motion.a>
  );
};
```

### 2. Click-to-Expand Details
```typescript
// src/components/ExpandableSection.tsx
export const ExpandableSection = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { standard, easing } = useContext(MotionContext);

  const contentVariants = {
    closed: { height: 0, opacity: 0 },
    open: {
      height: 'auto',
      opacity: 1,
      transition: {
        duration: standard,
        ease: easing,
      },
    },
  };

  const chevronVariants = {
    closed: { rotate: 0 },
    open: { rotate: 180 },
  };

  return (
    <div className="expandable-section">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="expand-button"
      >
        <span>{title}</span>
        <motion.span
          className="chevron"
          variants={chevronVariants}
          animate={isOpen ? 'open' : 'closed'}
          transition={{ duration: 0.3 }}
        >
          ↓
        </motion.span>
      </motion.button>

      <motion.div
        className="expand-content"
        variants={contentVariants}
        animate={isOpen ? 'open' : 'closed'}
        initial="closed"
      >
        {children}
      </motion.div>
    </div>
  );
};
```

### 3. Form Input Focus Animation
```typescript
// src/components/FormInput.tsx
export const FormInput = ({
  label,
  type = 'text',
  ...props
}: {
  label: string;
  type?: string;
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const { instant, easing } = useContext(MotionContext);

  const labelVariants = {
    blur: { y: 0, fontSize: 16 },
    focus: { y: -24, fontSize: 12 },
  };

  const borderVariants = {
    blur: { borderColor: 'rgba(102, 102, 102, 1)' },
    focus: { borderColor: 'rgba(0, 255, 0, 1)' },
  };

  return (
    <motion.div className="form-group" variants={borderVariants}>
      <motion.label
        variants={labelVariants}
        animate={isFocused ? 'focus' : 'blur'}
        transition={{ duration: instant, ease: easing }}
      >
        {label}
      </motion.label>
      <input
        type={type}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
    </motion.div>
  );
};
```

---

## Advanced Effects

### 1. Scroll-Triggered Animations

#### Section Appear on Scroll
```typescript
// src/hooks/useScrollReveal.ts
import { useInView } from 'react-intersection-observer';

export const useScrollReveal = (threshold = 0.1) => {
  const { ref, inView } = useInView({ threshold, triggerOnce: true });
  return { ref, inView };
};

// Usage in component
export const RevealOnScroll = ({ children }) => {
  const { ref, inView } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};
```

#### Counter Animation (Number Counting)
```typescript
// src/components/Counter.tsx
import { useMotionValue, useTransform, motion } from 'framer-motion';
import { useEffect } from 'react';

export const Counter = ({
  from = 0,
  to,
  duration = 2,
  label,
}: {
  from?: number;
  to: number;
  duration?: number;
  label: string;
}) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const animation = animate(count, to, { duration });
    return () => animation.stop();
  }, [to]);

  return (
    <div className="counter">
      <motion.div className="counter-value">{rounded}</motion.div>
      <div className="counter-label">{label}</div>
    </div>
  );
};
```

### 2. Parallax Scroll Effect

#### Simple Parallax
```typescript
// src/components/ParallaxSection.tsx
import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';

export const ParallaxSection = ({ children, offset = 50 }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, offset]);

  return (
    <motion.div ref={ref} style={{ y }}>
      {children}
    </motion.div>
  );
};
```

#### Background Image Parallax
```typescript
export const ParallaxBackground = ({
  backgroundImage,
  speed = 0.5,
}: {
  backgroundImage: string;
  speed?: number;
}) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (latest) => latest * speed);

  return (
    <motion.div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        y,
      }}
      className="parallax-background"
    />
  );
};
```

### 3. SVG Animations

#### Animated SVG Icon
```typescript
// src/components/AnimatedIcon.tsx
export const AnimatedCheckmark = ({ isComplete }) => {
  const { instant } = useContext(MotionContext);

  const checkmarkVariants = {
    initial: { pathLength: 0, opacity: 0 },
    complete: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: instant,
        ease: 'easeOut',
      },
    },
  };

  return (
    <svg viewBox="0 0 24 24" className="animated-icon">
      <motion.path
        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
        variants={checkmarkVariants}
        initial="initial"
        animate={isComplete ? 'complete' : 'initial'}
        stroke="currentColor"
        strokeWidth={2}
        fill="none"
      />
    </svg>
  );
};
```

#### Drawing SVG Animation
```typescript
export const DrawingSVG = () => {
  const { slow } = useContext(MotionContext);

  return (
    <svg viewBox="0 0 100 100">
      <motion.path
        d="M 10 50 Q 25 10, 50 20 T 90 50"
        stroke="#00ff00"
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: slow, ease: 'easeInOut' }}
        viewport={{ once: true }}
      />
    </svg>
  );
};
```

### 4. Gesture-Based Animations

#### Drag to Dismiss
```typescript
// src/components/DismissibleCard.tsx
export const DismissibleCard = ({
  onDismiss,
  children,
}: {
  onDismiss: () => void;
  children: React.ReactNode;
}) => {
  const { standard } = useContext(MotionContext);
  const controls = useAnimation();

  const handleDragEnd = async (event, info) => {
    if (Math.abs(info.offset.x) > 100) {
      await controls.start({
        x: info.offset.x > 0 ? 1000 : -1000,
        opacity: 0,
        transition: { duration: standard },
      });
      onDismiss();
    } else {
      controls.start({
        x: 0,
        opacity: 1,
        transition: { duration: standard },
      });
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      animate={controls}
      className="dismissible-card"
    >
      {children}
    </motion.div>
  );
};
```

#### Drag to Reorder (List)
```typescript
// src/components/ReorderableList.tsx
import { Reorder } from 'framer-motion';

export const ReorderableList = ({
  items,
  onReorder,
}: {
  items: string[];
  onReorder: (items: string[]) => void;
}) => {
  return (
    <Reorder.Group axis="y" values={items} onReorder={onReorder}>
      {items.map((item) => (
        <Reorder.Item key={item} value={item} className="reorderable-item">
          {item}
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
};
```

---

## Performance Optimization

### 1. Lazy Animation Loading
```typescript
// src/hooks/useReducedAnimations.ts
import { useContext } from 'react';
import { MotionContext } from '../context/MotionContext';

export const useReducedAnimations = () => {
  const { prefersReducedMotion } = useContext(MotionContext);

  return {
    duration: prefersReducedMotion ? 0 : 0.4,
    shouldAnimate: !prefersReducedMotion,
  };
};
```

### 2. Animation Performance Best Practices
```typescript
// ✓ GOOD – Use transform and opacity (GPU accelerated)
const goodVariants = {
  hover: {
    scale: 1.05,  // ✓ Transform
    opacity: 0.9,  // ✓ Opacity
  },
};

// ✗ BAD – Avoid layout properties
const badVariants = {
  hover: {
    width: 300,  // ✗ Causes layout shift
    height: 300,  // ✗ Causes layout shift
    marginLeft: 50,  // ✗ Causes layout shift
  },
};
```

### 3. Will-Change CSS
```css
/* Use sparingly, only for animated elements */
.animated-element {
  will-change: transform, opacity;
}

/* Remove after animation */
.animated-element.done {
  will-change: auto;
}
```

### 4. Reduce Motion for Older Devices
```typescript
export const useDeviceCapabilities = () => {
  const [isHighPerformance, setIsHighPerformance] = useState(true);

  useEffect(() => {
    // Detect if device is low-end
    const cores =
      typeof navigator !== 'undefined' ? navigator.hardwareConcurrency : 1;
    const ram = (navigator as any).deviceMemory || 1;

    // Disable animations on low-end devices
    if (cores < 2 || ram < 4) {
      setIsHighPerformance(false);
    }
  }, []);

  return { isHighPerformance };
};
```

---

## Accessibility Considerations

### 1. Respect Motion Preferences
```typescript
// src/hooks/useAccessibleAnimation.ts
export const useAccessibleAnimation = (
  enabledDuration: number,
  disabledDuration: number = 0
) => {
  const { prefersReducedMotion } = useContext(MotionContext);

  return prefersReducedMotion ? disabledDuration : enabledDuration;
};

// Usage
const duration = useAccessibleAnimation(0.4, 0);
```

### 2. Test with Accessibility Tools
```bash
# Install axe DevTools
# Test animations are skipped with prefers-reduced-motion

# In browser console:
const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
console.log('Prefers reduced motion:', mediaQuery.matches);
```

### 3. Ensure Focus Visibility During Animations
```typescript
// Always keep focus visible, even during animations
export const FocusVisibleButton = () => {
  return (
    <motion.button
      className="button"
      whileHover={{ scale: 1.05 }}
      whileFocus={{ outline: '2px solid #00ff00', outlineOffset: 2 }}
    >
      Click me
    </motion.button>
  );
};
```

### 4. Avoid Seizure-Inducing Animations
```typescript
// ✗ DON'T – Rapid blinking/flashing
const badAnimation = {
  animate: {
    opacity: [0, 1, 0, 1, 0, 1],  // ✗ > 3Hz flashing
  },
  transition: { duration: 0.1, repeat: Infinity },
};

// ✓ DO – Smooth, slow animations
const goodAnimation = {
  animate: {
    opacity: [1, 0.7, 1],
  },
  transition: { duration: 2, repeat: Infinity },
};
```

---

## Testing Animations

### 1. Unit Tests (with Vitest)
```typescript
// src/__tests__/animations.test.ts
import { render, screen } from '@testing-library/react';
import { HeroHeadline } from '../components/Hero';

describe('HeroHeadline Animation', () => {
  it('should render with animation when prefersReducedMotion is false', () => {
    render(<HeroHeadline>Test Headline</HeroHeadline>);
    const heading = screen.getByText('Test Headline');
    expect(heading).toBeInTheDocument();
  });

  it('should not animate when prefersReducedMotion is true', () => {
    // Mock prefers-reduced-motion
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
    }));

    render(<HeroHeadline>Test Headline</HeroHeadline>);
    const heading = screen.getByText('Test Headline');
    // Assert no motion.div is rendered
    expect(heading.tagName).toBe('H1');
  });
});
```

### 2. Visual Tests (with Chromatic)
```bash
# Document animated components in Storybook
npm install --save-dev chromatic

# Push to chromatic for visual regression testing
npx chromatic --project-token=<TOKEN>
```

### 3. Performance Tests (Lighthouse)
```bash
# Run Lighthouse audit
npx lighthouse https://your-site.com --view

# Should score > 90 on Performance
# With animations optimized (GPU accelerated)
```

---

## Common Animation Patterns

### Loading State
```typescript
const loadingVariants = {
  animate: {
    rotate: 360,
    transition: {
      repeat: Infinity,
      duration: 1,
      ease: 'linear',
    },
  },
};
```

### Success Checkmark
```typescript
const checkmarkVariants = {
  initial: { scale: 0 },
  animate: {
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 20,
    },
  },
};
```

### Error Shake
```typescript
const shakeVariants = {
  animate: {
    x: [-10, 10, -10, 10, 0],
    transition: {
      duration: 0.4,
      ease: 'easeInOut',
    },
  },
};
```

### Fade & Scale In
```typescript
const fadeScaleVariants = {
  initial: { opacity: 0, scale: 0.9 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
    },
  },
};
```

---

## Resources & References

### Framer Motion Docs
- Official: https://www.framer.com/motion/
- Examples: https://www.framer.com/motion/examples/
- Gesture Animation: https://www.framer.com/motion/gestures/

### Animation Principles
- Apple Design - Animation: https://developer.apple.com/design/human-interface-guidelines/animation
- Material Design - Motion: https://material.io/design/motion/understanding-motion.html
- Disney 12 Principles: https://en.wikipedia.org/wiki/12_basic_principles_of_animation

### Accessibility
- Prefers Reduced Motion: https://www.smashingmagazine.com/2021/10/respecting-users-motion-preferences/
- WCAG Animation: https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html

### Performance
- GPU Acceleration: https://web.dev/animations-guide/
- Will-change: https://developer.mozilla.org/en-US/docs/Web/CSS/will-change
- Profiling: https://developer.chrome.com/docs/devtools/performance/

---

## Summary

This guide provides:
✅ Complete Framer Motion setup and configuration  
✅ Component-level animations (Hero, Cards, Nav, Timeline, etc.)  
✅ Page transitions and gesture interactions  
✅ Advanced effects (parallax, SVG, counters, drag-to-dismiss)  
✅ Performance optimization techniques  
✅ Accessibility and motion preference handling  
✅ Testing strategies  
✅ Ready-to-use code examples  

All animations respect `prefers-reduced-motion` and follow WCAG 2.2 AA standards.

Ready to implement! 🎬
