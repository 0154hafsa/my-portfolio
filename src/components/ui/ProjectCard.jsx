import { motion, useReducedMotion } from 'framer-motion'
import { Code2, ExternalLink } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion()

  const imageFitClass =
    project.imageFit === 'contain'
      ? 'w-full h-full object-contain'
      : 'w-full h-full object-cover object-top'

  return (
    <motion.article
      className={`project-card ${project.featured ? 'project-card-featured' : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
    >
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-2">
        <span className="preview-number">{project.number}</span>
        {project.status && <span className="preview-status">{project.status}</span>}
      </div>

      <div className={`project-preview ${project.bgColor}`}>
        {project.image && (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className={imageFitClass}
          />
        )}
      </div>

      <div className="project-info">
        <span className="project-type">{project.type}</span>
        <h3>{project.title}</h3>

        <div className="project-details">
          <p>
            <strong>Problem:</strong> {project.problem}
          </p>
          <p>
            <strong>My Role:</strong> {project.contribution}
          </p>
          <p>
            <strong>Key Features:</strong> {project.features}
          </p>
        </div>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="project-links">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="project-action-link"
              aria-label={`View ${project.title} source code on GitHub`}
            >
              <Code2 size={15} /> Source Code
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="project-action-link primary"
              aria-label={`Open ${project.title} live demo`}
            >
              Live Demo <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}