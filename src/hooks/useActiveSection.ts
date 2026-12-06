import { useEffect, useState } from 'react'

const sectionIds = ['about', 'skills', 'projects', 'contact'] as const
export type SectionId = (typeof sectionIds)[number]

export function useActiveSection(): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>('about')

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    if (!('IntersectionObserver' in window) || sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id as SectionId)
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return activeSection
}


