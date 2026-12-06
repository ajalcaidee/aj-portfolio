import { useEffect, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Projects } from './components/Projects'
import { SectionNavigation } from './components/SectionNavigation'
import { Sidebar } from './components/Sidebar'
import { Skills } from './components/Skills'
import { Spotlight } from './components/Spotlight'

type Theme = 'dark' | 'light'

export default function App() {
  const [pointer, setPointer] = useState({ x: -600, y: -600 })
  const [theme, setTheme] = useState<Theme>(() => window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0f172a' : '#f8fafc')
  }, [theme])

  return (
    <div onPointerMove={(event) => setPointer({ x: event.clientX, y: event.clientY })}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Spotlight x={pointer.x} y={pointer.y} />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between">
          <Sidebar />
          <main id="main-content" className="content-column pt-24 lg:w-1/2 lg:py-24">
            <SectionNavigation theme={theme} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
        </div>
        <Footer />
      </div>
    </div>
  )
}
