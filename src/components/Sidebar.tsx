import { Facebook, Github, Mail } from 'lucide-react'
import { portfolio } from '../data/portfolio'

const iconMap = { github: Github, facebook: Facebook, email: Mail }

export function Sidebar() {
  return (
    <>
      <div aria-hidden="true" className="sidebar-spacer hidden lg:block lg:w-1/2" />
      <header className="sidebar lg:flex lg:flex-col lg:justify-between">
        <div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">{portfolio.name}</h1>
            <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">{portfolio.role}</h2>
            <p className="mt-4 max-w-xs leading-normal text-slate-400">{portfolio.tagline}</p>
          </div>
          <img className="profile-photo" src="/aj-profile-20261207.jpeg" alt="Portrait of AJ J. Alcaide" />
        </div>
        <ul aria-label="Social links" className="mt-10 flex items-center gap-5 text-slate-400 lg:mt-0">
          {portfolio.socialLinks.map(({ label, href, icon }) => {
            const Icon = iconMap[icon]
            return <li key={label}><a aria-label={label} className="social-link inline-flex p-1 transition-colors hover:text-slate-200 focus-visible:text-teal-300" href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}><Icon aria-hidden="true" size={20} strokeWidth={1.8} />{label === 'Email AJ' && <span className="sr-only"> (opens email)</span>}</a></li>
          })}
        </ul>
      </header>
    </>
  )
}
