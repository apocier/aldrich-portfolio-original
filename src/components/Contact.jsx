import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Globe,
  Mail,
  MapPin,
  Share2,
} from 'lucide-react'
import { contactItems, socialLinks } from '../data/portfolio'

const contactIcons = {
  mail: Mail,
  location: MapPin,
  website: Globe,
  facebook: Share2,
}

const socialIcons = {
  github: Code2,
  linkedin: BriefcaseBusiness,
}

function Contact() {
  return (
    <section id="contact" className="contact-container">
      <h2 className="section-title">
        <span className="title-num">04.</span> Contact Me
      </h2>
      <div className="contact-card">
        <div className="contact-info">
          <h3>Let&apos;s connect or work together!</h3>
          <p>Reach out via email or explore my work on GitHub and LinkedIn.</p>
        </div>
        <div className="info-grid">
          {contactItems.map(({ label, value, href, icon }) => {
            const Icon = contactIcons[icon]
            const external = href.startsWith('http')

            return (
              <a
                className="info-item"
                href={href}
                key={`${label}-${value}`}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                <Icon size={22} aria-hidden="true" />
                <span className="info-value">{value}</span>
              </a>
            )
          })}
        </div>
        <div className="social-buttons">
          {socialLinks.map(({ label, href, icon }) => {
            const Icon = socialIcons[icon]

            return (
              <a href={href} target="_blank" rel="noopener noreferrer" className="social-btn" key={label}>
                <Icon size={20} aria-hidden="true" />
                {label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Contact
