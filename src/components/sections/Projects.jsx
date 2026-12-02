import { projects } from '../../data/projects'
import SectionHeading from '../ui/SectionHeading'
import ProjectCard from '../ui/ProjectCard'

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="01 / SELECTED WORK"
          title="Things I've"
          highlight="Built."
          description="Projects demonstrating responsive UI engineering, state management, and interactive web development."
        />

        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}