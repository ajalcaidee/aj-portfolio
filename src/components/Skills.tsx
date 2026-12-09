import { portfolio } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mt-24 scroll-mt-24 lg:mt-36">
      <SectionHeading>Skills</SectionHeading>
      <div className="section-kicker"><span>02</span><span>Toolkit</span></div>
      <h2 id="skills-heading" className="section-title">Tools I work <em>with.</em></h2>
      <div className="skills-grid card-list">
        {portfolio.skills.map((group, index) => (
          <article key={group.category} className="card skill-card transition-all duration-300">
            <span className="skill-index">0{index + 1}</span>
            <h3 className="font-medium text-slate-200">{group.category}</h3>
            <ul aria-label={`${group.category} skills`} className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((skill) => <li key={skill} className="tech-pill rounded-full px-3 py-1 text-xs font-medium leading-5">{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
