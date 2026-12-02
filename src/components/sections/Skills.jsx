import { Code2, Layers } from 'lucide-react'
import { skillCategories } from '../../data/skills'
import SectionHeading from '../ui/SectionHeading'

export default function Skills() {
  return (
    <section id="expertise" className="expertise-section section">
      <div className="container">
        <SectionHeading
          eyebrow="02 / MY TOOLKIT"
          title="Technical"
          highlight="Skills."
          description="Core frontend technologies and development tools I use to build and ship web applications."
        />

        <div className="expertise-grid">
          {skillCategories.map((category) => (
            <div key={category.id} className="expertise-card">
              <div className="expertise-icon">
                {category.icon === 'code' ? <Code2 /> : <Layers />}
              </div>

              <h3>{category.title}</h3>
              <p>{category.description}</p>

              <div className="skill-list">
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}