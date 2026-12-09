import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Facebook, Github, Mail, Send } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `Portfolio contact from ${String(formData.get('name'))}`
    const body = [
      `Name: ${String(formData.get('name'))}`,
      `Email: ${String(formData.get('email'))}`,
      '',
      String(formData.get('message')),
    ].join('\n')
    window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const contactLinks = [...portfolio.socialLinks].sort((a, b) => Number(b.icon === 'email') - Number(a.icon === 'email'))
  const socialIcons = { github: Github, facebook: Facebook, email: Mail }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="mt-24 scroll-mt-24 lg:mt-36">
      <SectionHeading>Contact</SectionHeading>
      <div className="section-kicker"><span>04</span><span>Say hello</span></div>
      <h2 id="contact-heading" className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-200 sm:text-5xl">
        {portfolio.contact.headlineLead} <span className="text-slate-400">{portfolio.contact.headlineEmphasis}</span><br className="hidden sm:block" /> {portfolio.contact.headlineEnd}
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">{portfolio.contact.description}</p>
      <p className="mt-3 flex items-start gap-3 text-sm text-slate-400"><span aria-hidden="true" className="mt-1 text-teal-300">•</span>{portfolio.contact.availability}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-5 lg:gap-10">
        <form className="space-y-5 lg:col-span-3" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="contact-field-label">Name
              <input className="contact-field mt-2" name="name" type="text" placeholder="Your name" autoComplete="name" required />
            </label>
            <label className="contact-field-label">Email
              <input className="contact-field mt-2" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            </label>
          </div>
          <label className="contact-field-label">Message
            <textarea className="contact-field contact-message mt-2" name="message" placeholder="Tell me a little about it" rows={5} required />
          </label>
          <button className="contact-submit inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-offset-4" type="submit">
            <Send aria-hidden="true" size={16} /> Send message
          </button>
          <p aria-live="polite" className="text-xs text-slate-500">{sent ? 'Your email app should open with the message ready to send.' : 'Submitting opens your email app with your message filled in.'}</p>
        </form>

        <aside aria-label="Other ways to connect" className="lg:col-span-2">
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Find me online</h3>
          <ul className="contact-social-list">
            {contactLinks.map(({ label, href, icon }) => {
              const Icon = socialIcons[icon]
              const title = label === 'Email AJ' ? 'Email' : label
              const detail = icon === 'email' ? portfolio.email : icon === 'github' ? 'Explore my repositories' : 'Connect with me'
              return (
                <li key={label}>
                  <a className="contact-social-card group" href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}>
                    <span className="contact-social-icon"><Icon aria-hidden="true" size={19} /></span>
                    <span className="contact-social-copy"><span className="contact-social-title">{title}</span><span className="contact-social-detail">{detail}</span></span>
                    <ArrowUpRight aria-hidden="true" className="contact-social-arrow transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" size={17} />
                  </a>
                </li>
              )
            })}
          </ul>
          <p className="mt-5 text-sm text-slate-500">{portfolio.contact.closing}</p>
        </aside>
      </div>
    </section>
  )
}

