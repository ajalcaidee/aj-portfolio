import { Moon, Sun } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection'

type Theme = 'dark' | 'light'
type SectionNavigationProps = { theme: Theme; onToggleTheme: () => void }

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export function SectionNavigation({ theme, onToggleTheme }: SectionNavigationProps) {
  const activeSection = useActiveSection()
  const ThemeIcon = theme === 'dark' ? Sun : Moon
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <nav aria-label="In-page navigation" className="section-navigation mb-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-slate-700/60 pb-4 lg:mb-16">
      <div className="section-navigation-items flex flex-1 flex-wrap gap-x-8 gap-y-3">
        {navItems.map(({ id, label }) => {
          const active = activeSection === id
          return (
            <a key={id} className={`section-navigation-link text-xs font-bold uppercase tracking-widest transition-colors ${active ? 'active' : ''}`} href={`#${id}`} aria-current={active ? 'location' : undefined}>
              {label}
            </a>
          )
        })}
      </div>
      <button className="theme-toggle inline-flex items-center gap-2 rounded-full border border-slate-700/70 px-3 py-2 text-xs font-semibold text-slate-400 transition-colors hover:text-slate-200 focus-visible:text-teal-300" type="button" onClick={onToggleTheme} aria-label={`Switch to ${nextTheme} mode`} aria-pressed={theme === 'light'} title={`Switch to ${nextTheme} mode`}>
        <ThemeIcon aria-hidden="true" size={15} />
        <span>{nextTheme} mode</span>
      </button>
    </nav>
  )
}

