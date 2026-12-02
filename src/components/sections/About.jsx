import { ArrowUpRight, Sparkles } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-art">
          <div className="about-circle">
            <Sparkles size={56} strokeWidth={1.2} />
          </div>
          <span className="about-caption">FRONTEND FOCUSED • ALWAYS LEARNING</span>
        </div>

        <div className="about-content">
          <span className="eyebrow">03 / ABOUT ME</span>

          <h2>
            Crafting clear, user-first <span>interfaces.</span>
          </h2>

          <p>
            I&apos;m Hafsa Shabbir, a frontend web developer based in Pakistan focused on turning
            practical ideas into clean, responsive web applications using React, JavaScript, and
            Tailwind CSS.
          </p>

          <p>
            I enjoy breaking down complex layouts into reusable components, refining visual
            hierarchy, and ensuring every page works smoothly across mobile and desktop screens.
          </p>

          <div className="about-highlights">
            <div className="about-highlight-box">
              <strong>Current Focus</strong>
              <span>Component architecture, form validation, and web accessibility.</span>
            </div>
            <div className="about-highlight-box">
              <strong>Learning Goals</strong>
              <span>Full-stack API integration, testing workflows, and performance tuning.</span>
            </div>
          </div>

          <a href="#contact" className="text-link">
            Get in touch <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}