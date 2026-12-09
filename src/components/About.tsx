import { portfolio } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-24">
      <SectionHeading>About</SectionHeading>
      <div className="section-kicker"><span>01</span><span>About me</span></div>
      <h2 id="about-heading" className="section-title">Building my path in <em>technology.</em></h2>
      <div className="space-y-4 text-base leading-relaxed text-slate-400">
        {portfolio.about.map((paragraph) => (
          <p key={paragraph.highlight}>{paragraph.before}<strong>{paragraph.highlight}</strong>{paragraph.after}</p>
        ))}
      </div>
    </section>
  )
}




