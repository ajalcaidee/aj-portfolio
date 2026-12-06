type SectionHeadingProps = { children: string }

export function SectionHeading({ children }: SectionHeadingProps) {
  return <h2 className="mobile-section-heading sticky top-0 z-20 -mx-6 mb-4 px-6 py-5 text-sm font-bold uppercase tracking-widest text-slate-200 backdrop-blur md:-mx-12 md:px-12 lg:hidden">{children}</h2>
}


