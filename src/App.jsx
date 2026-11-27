import { useState } from 'react'
import { motion } from 'framer-motion'

import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Menu,
  X,
  Code2,
  Layers,
  Sparkles,
  Send,
  ExternalLink
} from 'lucide-react'

import Scene3D from './components/Scene3D'

const projects = [
  {
    number: '01',
    title: 'E-Commerce Platform',
    description:
      'A modern shopping experience with responsive layouts, product discovery and an intuitive interface.',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    type: 'Web Development',
    color: 'bg-[#e9e4ff]',
    symbol: '✳',
    image: '/durisha store.png.png',
    link: 'https://github.com/0154hafsa'
  },
  {
    number: '02',
    title: 'Creative Dashboard',
    description:
      'A clean dashboard interface designed to make information easy to understand and manage.',
    tags: ['React', 'CSS', 'JavaScript'],
    type: 'UI Development',
    color: 'bg-[#e3eee9]',
    symbol: '◈',
    image: '/dashboard.png',
    link: 'https://github.com/0154hafsa'
  },
  {
    number: '03',
    title: '3D Experience',
    description:
      'An experimental interactive web experience featuring three-dimensional objects and motion.',
    tags: ['Three.js', 'React', 'Framer Motion'],
    type: 'Creative Development',
    color: 'bg-[#f5e5df]',
    symbol: '✧',
    image: '/three.webp',
    link: 'https://github.com/0154hafsa'
  }
]

const skills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'React.js',
  'Tailwind CSS',
  'Three.js',
  'Git',
  'GitHub'
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="overflow-hidden">

      {/* NAVBAR */}

      <nav className="navbar">
        <div className="container nav-inner">

          <a href="#home" className="brand" onClick={closeMenu}>
            HAFSA<span>.</span>DEV
          </a>

          <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
            {[
              ['Home', '#home'],
              ['Work', '#work'],
              ['Expertise', '#expertise'],
              ['About', '#about'],
              ['Contact', '#contact']
            ].map(([label, link]) => (
              <a key={label} href={link} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-cta">
            Let's Talk <ArrowUpRight size={16} />
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>
      </nav>

      {/* HERO SECTION */}

      <section id="home" className="hero-section">
        <div className="container hero-grid">

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="eyebrow">
              <span className="status-dot" />
              CREATIVE FRONTEND DEVELOPER
            </div>

            <h1>
              Turning Ideas
              <br />
              Into <span className="gradient-text">Digital</span>
              <br />
              Experiences<span className="purple-dot">.</span>
            </h1>

            <p className="hero-description">
              Hi, I'm Hafsa Shabbir. I build modern, interactive
              and user-friendly digital experiences using
              React and modern web technologies.
            </p>

            <div className="hero-buttons">

              <a href="#work" className="primary-button">
                Explore My Work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="secondary-button">
                Let's Connect <ArrowRight size={17} />
              </a>

            </div>

            <div className="hero-socials">

              <span>FIND ME ON</span>

              <a
                href="https://github.com/0154hafsa"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/crazy-developer-18bb05446"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <span className="font-bold text-lg">in</span>
              </a>

              <a
                href="mailto:malihasehar954@gmail.com"
                aria-label="Email"
              >
                <Mail size={19} />
              </a>

            </div>

          </motion.div>

          {/* 3D OBJECT */}

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >

            <div className="visual-glow" />

            <div className="visual-label label-top">
              <Sparkles size={15} />
              Creative Mind
            </div>

            <Scene3D />

            <div className="visual-label label-bottom">
              <span className="status-dot" />
              Building the future
            </div>

          </motion.div>

        </div>

        <div className="container hero-bottom">
          <span>BASED IN PAKISTAN</span>
          <span>OPEN TO LEARNING & OPPORTUNITIES</span>
          <a href="#work">SCROLL TO EXPLORE ↓</a>
        </div>

      </section>

      {/* MARQUEE */}

      <div className="marquee">
        <div className="marquee-track">

          {Array.from({ length: 2 }).map((_, index) => (
            <span key={index}>
              DESIGN <b>✳</b> DEVELOP <b>✳</b> CREATE
              <b>✳</b> INNOVATE <b>✳</b>
            </span>
          ))}

        </div>
      </div>

      {/* PROJECTS */}

      <section id="work" className="section">
        <div className="container">

          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            <div>
              <span className="eyebrow">01 / SELECTED WORK</span>
              <h2>Things I've <span>Created.</span></h2>
            </div>

            <p>
              A selection of projects that showcase my
              creativity, development skills and learning journey.
            </p>

          </motion.div>

          <div className="project-grid">

            {projects.map((project, index) => (

              <motion.article
                className="project-card border border-black/5 hover:shadow-md transition-all duration-300"
                key={project.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >

                <div className={`project-preview ${project.color} relative overflow-hidden`}>

                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className={
                        project.number === '03'
                          ? 'w-full h-full object-cover rounded-[15px]'
                          : 'w-full h-full object-contain p-2 bg-white/70 rounded-[15px]'
                      }
                    />
                  ) : (
                    <>
                      <span className="project-symbol">
                        {project.symbol}
                      </span>

                      <span className="preview-number">
                        {project.number}
                      </span>

                      <div className="preview-window">

                        <div className="preview-dots">
                          ● ● ●
                        </div>

                        <div className="preview-lines">
                          <span />
                          <span />
                          <span />
                        </div>

                      </div>
                    </>
                  )}

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="preview-link"
                    aria-label={`Open ${project.title}`}
                  >
                    <ExternalLink size={19} />
                  </a>

                </div>

                <div className="project-info">

                  <span className="project-type">
                    {project.type}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">

                    {project.tags.map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}

                  </div>

                </div>

              </motion.article>

            ))}

          </div>

        </div>
      </section>

      {/* SKILLS */}

      <section id="expertise" className="expertise-section section">
        <div className="container">

          <div className="section-heading">

            <div>
              <span className="eyebrow">02 / MY TOOLKIT</span>
              <h2>My Technical <span>Universe.</span></h2>
            </div>

            <p>
              Technologies and tools I use to transform ideas
              into working digital experiences.
            </p>

          </div>

          <div className="expertise-grid">

            <div className="expertise-card border border-black/5 hover:-translate-y-1 transition-all duration-300">

              <div className="expertise-icon">
                <Code2 />
              </div>

              <h3>Frontend Development</h3>

              <p>
                Building responsive and accessible web interfaces.
              </p>

              <div className="skill-list">

                {skills.slice(0, 5).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}

              </div>

            </div>

            <div className="expertise-card border border-black/5 hover:-translate-y-1 transition-all duration-300">

              <div className="expertise-icon">
                <Layers />
              </div>

              <h3>Creative Development</h3>

              <p>
                Exploring interactions, animations and visual experiences.
              </p>

              <div className="skill-list">

                {skills.slice(5).map(skill => (
                  <span key={skill}>{skill}</span>
                ))}

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ABOUT */}

      <section id="about" className="section">
        <div className="container about-grid">

          <div className="about-art">

            <div className="about-circle">
              <Sparkles size={65} strokeWidth={1} />
            </div>

            <span className="about-caption">
              CURIOUS BY NATURE.
            </span>

          </div>

          <div className="about-content">

            <span className="eyebrow">
              03 / A LITTLE ABOUT ME
            </span>

            <h2>
              Curiosity is my <span>superpower.</span>
            </h2>

            <p>
              I'm a passionate web developer who enjoys
              learning new technologies and creating
              meaningful experiences for the web.
            </p>

            <p>
              My journey is about experimenting, solving
              problems and continuously improving my skills.
              I believe great digital experiences combine
              creativity with thoughtful development.
            </p>

            <a href="#contact" className="text-link">
              Let's work together <ArrowUpRight size={18} />
            </a>

          </div>

        </div>
      </section>

      {/* CONTACT */}

      <section id="contact" className="contact-section">
        <div className="container contact-content">

          <span className="eyebrow">
            04 / HAVE A PROJECT IN MIND?
          </span>

          <h2>
            Let's make
            <br />
            something <span>great.</span>
          </h2>

          <p>
            Have an idea or want to connect?
            I'd love to hear from you.
          </p>

          <a href="mailto:malihasehar954@gmail.com" className="contact-button">
            Get In Touch <Send size={18} />
          </a>

          <div className="contact-footer">

            <span>HAFSA.DEV © 2026</span>

            <span>DESIGNED & BUILT WITH CURIOSITY</span>

            <a href="#home">BACK TO TOP ↑</a>

          </div>

        </div>
      </section>

    </main>
  )
}

export default App