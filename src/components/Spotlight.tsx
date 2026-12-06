import { useEffect } from 'react'

type SpotlightProps = { x: number; y: number }

export function Spotlight({ x, y }: SpotlightProps) {
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--spotlight-x', `${x}px`)
    root.style.setProperty('--spotlight-y', `${y}px`)
  }, [x, y])

  return <div aria-hidden="true" className="spotlight pointer-events-none fixed inset-0 z-30 hidden transition-opacity duration-300 lg:block" />
}


