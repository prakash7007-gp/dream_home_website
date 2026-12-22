import { Link } from 'react-router-dom'
import { site, stats, whyChooseUs } from '../data/siteData.js'

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">About {site.brandFull}</p>
          <h1>Built around your plans.</h1>
          <p className="page-hero__lead">
            A calm, transparent way to evaluate Coimbatore residential land, move-in-ready homes,
            and turnkey custom builds.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container story-grid">
          <div>
            <p className="eyebrow eyebrow--line">Our Story</p>
            <h2 className="section-title">Who we are</h2>
            <p className="story-text">{site.aboutDescription}</p>

            <dl className="story-facts">
              <div>
                <dt>Experience</dt>
                <dd>{site.yearsExperience}+ years across residential plots &amp; villas</dd>
              </div>
              <div>
                <dt>Service areas</dt>
                <dd>{site.serviceAreas}</dd>
              </div>
              <div>
                <dt>Office address</dt>
                <dd>{site.address}</dd>
              </div>
              <div>
                <dt>Visiting hours</dt>
                <dd>{site.officeHours}</dd>
              </div>
            </dl>
          </div>

          <div className="story-visual story-visual--arch">
            <img
              src="/images/about-community.jpg"
              alt="Residential villa and tower community by Dream Home Coimbatore"
            />
          </div>
        </div>
      </section>

      <section className="section section--warm">
        <div className="container founder-grid">
          <div className="founder-grid__media">
            <div className="founder-grid__photo">
              <img
                src="/images/founder-prathap.png"
                alt="Prathap, founder of Dream Home Coimbatore"
              />
            </div>
            <div className="founder-grid__badge">
              <strong>Prathap C</strong>
              <span>Founder, {site.name}</span>
            </div>
          </div>

          <div className="founder-grid__content">
            <p className="eyebrow eyebrow--line">From the Founder</p>
            <h2 className="section-title">A personal commitment to your home journey</h2>
            <p className="story-text">
              At {site.name}, we believe a home is more than a property purchase ? it is a lifelong
              milestone for your family. Every project we recommend is chosen with care, verified for
              clarity, and guided with honest advice.
            </p>
            <p className="story-text">
              From the first site visit to documentation and handover, our focus is simple: make the
              process transparent, comfortable, and worthy of your trust.
            </p>
            <div className="founder-signoff">
              <span className="founder-signoff__line" aria-hidden="true" />
              <div>
                <strong className="founder-signoff__name">Prathap C</strong>
                <span className="founder-signoff__role">Founder &amp; Managing Director</span>
              </div>
            </div>
            <div className="founder-contact">
              <a className="founder-contact__item" href={`tel:${site.phone.replace(/\s+/g, '')}`}>
                <span className="founder-contact__label">Call</span>
                <span>{site.phone}</span>
              </a>
              <a className="founder-contact__item" href={`mailto:${site.email}`}>
                <span className="founder-contact__label">Email</span>
                <span>{site.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip stats-strip--subtle" aria-label="Track record">
        <div className="container stats-strip__grid">
          {stats.map((item) => (
            <div className="stats-strip__item" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow eyebrow--line">Why choose us</p>
            <h2 className="section-title">A clearer way to move forward</h2>
            <p className="section-sub">The standard we hold across every plot, build, and handover.</p>
          </div>

          <div className="grid-2">
            {whyChooseUs.map((item) => (
              <article className="feature-card" key={item.title}>
                <span className="feature-card__icon">
                  <CheckIcon />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-dock">
        <div className="container">
          <div className="cta-card">
            <div className="cta-card__text">
              <h2>Have a question for our Coimbatore team?</h2>
              <p>We are happy to walk you through projects, legal documents, or custom build estimates.</p>
            </div>
            <Link className="btn btn--gold btn--pill" to="/contact">
              Get in Touch <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
