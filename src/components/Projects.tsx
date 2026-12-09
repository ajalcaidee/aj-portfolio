import { ArrowUpRight } from 'lucide-react'
import { portfolio, type ProjectItem } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="mt-24 scroll-mt-24 lg:mt-36">
      <SectionHeading>Projects</SectionHeading>
      <div className="section-kicker"><span>03</span><span>Selected work</span></div>
      <h2 id="projects-heading" className="section-title">A few things I’ve <em>made.</em></h2>
      <ul className="card-list project-list">
        {portfolio.projects.map((project: ProjectItem, index) => (
          <li key={project.title} className="card project-card group transition-all duration-300">
            <div className="project-card-top"><span className="project-number">0{index + 1} / 0{portfolio.projects.length}</span><span className="project-mark" aria-hidden="true">✳</span></div>
            {project.subtitle && <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">{project.subtitle}</p>}
            {project.category && <p className="mb-2 text-xs text-slate-500">{project.category} · {project.technologies.join(', ')}</p>}
            {project.title === 'TAG' && <img className="project-artwork" src="/tag-project.jpg" alt="TAG — Code-Blooded, a 3D parkour and AI chase game" loading="lazy" />}
            {project.screenshots && (
              <div className="project-gallery" aria-label={`${project.title} screenshots`}>
                {project.screenshots.map((screenshot, screenshotIndex) => (
                  <figure className={`project-gallery-item${screenshotIndex === 0 ? ' featured' : ''}`} key={screenshot.src}>
                    <img src={screenshot.src} alt={screenshot.alt} loading="lazy" />
                  </figure>
                ))}
              </div>
            )}
            <h3 className="font-medium leading-snug text-slate-200">
              {project.href ? <a className="inline-flex items-center gap-1 transition-colors hover:text-teal-300 focus-visible:text-teal-300" href={project.href} target="_blank" rel="noreferrer">{project.title}<ArrowUpRight aria-hidden="true" className="arrow-icon transition-transform duration-200" size={16} /></a> : <span>{project.title}</span>}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.description}</p>
            {project.role && <p className="mt-3 text-sm text-slate-400"><span className="font-medium text-slate-200">Role:</span> {project.role}</p>}
            {project.highlights && <div className="mt-5"><h4 className="text-xs font-bold uppercase tracking-widest text-slate-200">Key features &amp; contributions</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-400">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div>}
            {project.workflowStages && (
              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-200">Workflow stages</h4>
                <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                  {project.workflowStages.map((stage) => <li key={stage} className="flex gap-2 text-slate-400"><span aria-hidden="true" className="text-teal-300">↳</span>{stage}</li>)}
                </ul>
              </div>
            )}
            {project.technologyGroups ? (
              <div className="mt-6 border-t border-slate-700/60 pt-4">
                <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-200">Technology stack</h4>
                <dl className="divide-y divide-slate-700/60">
                  {project.technologyGroups.map((group) => (
                    <div key={group.label} className="grid gap-1 py-3 text-sm sm:grid-cols-8 sm:gap-5">
                      <dt className="font-semibold text-slate-200 sm:col-span-2">{group.label}</dt>
                      <dd className="leading-relaxed text-slate-400 sm:col-span-6">{group.technologies}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : !project.highlights && (
              <ul aria-label={`${project.title} technologies`} className="mt-3 flex flex-wrap gap-2">{project.technologies.map((tech) => <li key={tech} className="tech-pill rounded-full px-3 py-1 text-xs font-medium leading-5">{tech}</li>)}</ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
