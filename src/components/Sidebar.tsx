import { ArrowDown, Facebook, Github, Mail } from 'lucide-react'
import { portfolio } from '../data/portfolio'

const iconMap = { github: Github, facebook: Facebook, email: Mail }

export function Sidebar() {
  return (
    <>
      <div aria-hidden="true" className="sidebar-spacer hidden lg:block lg:w-1/2" />
      <header className="sidebar lg:flex lg:flex-col lg:justify-between">
        <div>
          <div className="identity-topline"><span className="availability-dot" aria-hidden="true" /> Portfolio · 2026</div>
          <h1 className="identity-name">{portfolio.name}</h1>
          <h2 className="identity-role">{portfolio.role}</h2>
          <p className="identity-tagline">{portfolio.tagline}</p>
          <div className="hero-actions">
            <a className="hero-link" href="#projects">Explore selected work <ArrowDown aria-hidden="true" size={15} /></a>
            <a className="hero-link" href="#contact">Get in touch <ArrowDown aria-hidden="true" size={15} /></a>
          </div>
          <div className="portrait-frame"><img className="profile-photo" src="/aj-profile.png" alt="Portrait of AJ J. Alcaide" /></div>
          <div className="hero-stats" aria-label="Portfolio highlights">
            <div><strong>04</strong><span>Year BSIT</span></div>
            <div><strong>02</strong><span>Featured projects</span></div>
          </div>
        </div>
        <ul aria-label="Social links" className="social-list mt-10 flex items-center gap-5 text-slate-400 lg:mt-0">
          {portfolio.socialLinks.map(({ label, href, icon }) => {
            const Icon = iconMap[icon]
            return <li key={label}><a aria-label={label} className="social-link inline-flex p-1 transition-colors hover:text-slate-200 focus-visible:text-teal-300" href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}><Icon aria-hidden="true" size={20} strokeWidth={1.8} />{label === 'Email AJ' && <span className="sr-only"> (opens email)</span>}</a></li>
          })}
        </ul>
      </header>
    </>
  )
}



