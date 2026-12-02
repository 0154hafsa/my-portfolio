import { Suspense, lazy } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import SocialLinks from '../ui/SocialLinks'
import Button from '../ui/Button'

const Scene3D = lazy(() => import('../../three/Scene3D'))

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="eyebrow">
            <span className="status-dot" />
            AVAILABLE FOR FRONTEND OPPORTUNITIES
          </div>

          <h1>
            Hi, I&apos;m Hafsa Shabbir.
            <span className="hero-role">Frontend Developer.</span>
          </h1>

          <p className="hero-tagline">Turning ideas into digital experiences.</p>

          <p className="hero-description">
            I build responsive, accessible, and interactive web applications with React,
            JavaScript, and modern frontend technologies.
          </p>

          <div className="hero-buttons">
            <Button href="#work" variant="primary">
              View My Work <ArrowUpRight size={18} />
            </Button>

            <Button href="#contact" variant="secondary">
              Contact Me <ArrowRight size={17} />
            </Button>
          </div>

          <SocialLinks />
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65 }}
        >
          <div className="visual-glow" />

          <div className="visual-label label-top">
            <Sparkles size={15} />
            Clean UI &amp; Code
          </div>

          <Suspense
            fallback={
              <div className="w-full h-[300px] md:h-[380px] flex items-center justify-center text-sm text-[#77727e]">
                Loading 3D preview...
              </div>
            }
          >
            <Scene3D />
          </Suspense>

          <div className="visual-label label-bottom">
            <span className="status-dot" />
            Building for the web
          </div>
        </motion.div>
      </div>

      <div className="container hero-bottom">
        <span>BASED IN PAKISTAN</span>
        <span>OPEN TO INTERNSHIPS &amp; JUNIOR ROLES</span>
        <a href="#work">SCROLL TO EXPLORE ↓</a>
      </div>
    </section>
  )
}