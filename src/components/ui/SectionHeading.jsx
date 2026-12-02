import { motion, useReducedMotion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, highlight, description }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className="section-heading"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
    >
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>
          {title} <span>{highlight}</span>
        </h2>
      </div>
      {description && <p>{description}</p>}
    </motion.div>
  )
}