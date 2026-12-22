import { Link } from 'react-router-dom'
import { site } from '../data/siteData.js'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Footer() {
  const cleanPhone = site.phone ? site.phone.replace(/\s+/g, '') : ''

  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link className="logo-pill logo-pill--footer" to="/" aria-label={`${site.name} ${site.city}`}>
            <img src={site.logo} alt={`${site.name} ${site.city} logo`} />
          </Link>
          <p>
            {site.brandFull} ({site.city}) — Verified villas, apartments, residential plots &amp;
            custom construction.
          </p>
          <a className="footer__social" href={site.instagram} target="_blank" rel="noreferrer noopener">
            <InstagramIcon />
            {site.instagramHandle}
          </a>
        </div>

        <div>
          <h3>Quick Links</h3>
          <ul className="footer__list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/projects">Properties</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/#emi-calculator">EMI Calculator</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3>Property Types</h3>
          <ul className="footer__list">
            <li><Link to="/projects?category=Villa">Luxury Villas</Link></li>
            <li><Link to="/projects?category=Apartment">Modern Apartments</Link></li>
            <li><Link to="/projects?category=Independent%20Home">Independent Homes</Link></li>
            <li><Link to="/projects?category=Residential%20Plot">Residential Plots</Link></li>
            <li><Link to="/services#cost-estimator">Construction Estimator</Link></li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className="footer__list">
            <li>
              <a href={`tel:${cleanPhone}`}>{site.phone}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>{site.address}</li>
            <li className="footer__hours">{site.officeHours}</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {site.brandFull} — {site.city}. All rights reserved.</span>
        <span>EMI results &amp; construction estimates are indicative; bank &amp; BOQ terms apply.</span>
      </div>
    </footer>
  )
}
