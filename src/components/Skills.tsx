import { portfolio } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mt-24 scroll-mt-24 lg:mt-36">
      <SectionHeading>Skills</SectionHeading>
      <h2 id="skills-heading" className="sr-only">Skills</h2>
      <div className="card-list space-y-3">
        {portfolio.skills.map((group) => (
          <article key={group.category} className="card rounded-md p-4 transition-all duration-300 sm:p-5">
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
