import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects, site } from '../data/siteData.js'
import { calculateEMI } from '../utils/emi.js'
import { formatINR, formatINRCompact } from '../utils/formatINR.js'
import { whatsappLink } from '../utils/whatsapp.js'
import ProjectCard from '../components/ProjectCard.jsx'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((item) => item.id === id)

  const [downPaymentPct, setDownPaymentPct] = useState(20)
  const [tenureYears, setTenureYears] = useState(20)
  const [interestRate, setInterestRate] = useState(8.5)

  const relatedProjects = useMemo(() => {
    if (!project) return []
    return projects.filter((item) => item.id !== project.id).slice(0, 3)
  }, [project])

  if (!project) {
    return (
      <section className="section">
        <div className="container">
          <p className="eyebrow">Project not found</p>
          <h1 className="section-title">We couldn’t find that listing.</h1>
          <p className="section-sub">
            It may have been updated or moved. Browse all active and completed projects below.
          </p>
          <div style={{ marginTop: 24 }}>
            <Link className="btn btn--navy" to="/projects">
              Browse all projects
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const downPayment = Math.round(project.price * (downPaymentPct / 100))
  const loanAmount = Math.max(0, project.price - downPayment)
  const emiResult = calculateEMI(loanAmount, interestRate, tenureYears)

  const waUrl = whatsappLink(
    `Hi ${site.name}, I'm interested in "${project.name}" (${project.location}, ${formatINRCompact(
      project.price,
    )}). Please share the floor plan, availability, and site visit slots.`,
  )

  return (
    <>
      <section className="page-hero page-hero--compact">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/projects">Projects</Link>
            <span aria-hidden="true">/</span>
            <span>{project.name}</span>
          </nav>

          <div className="detail-hero">
            <div>
              <div className="detail-hero__badges">
                <span
                  className={`badge badge--inline badge--${
                    project.status === 'completed' ? 'completed' : 'ongoing'
                  }`}
                >
                  {project.status === 'completed' ? 'Completed' : 'Ongoing'}
                </span>
                <span className="badge badge--inline badge--category">{project.category}</span>
                <span className="badge badge--inline badge--approval">{project.approvals}</span>
              </div>
              <h1>{project.name}</h1>
              <p className="page-hero__lead">{project.tagline}</p>
              <p className="detail-hero__location">{project.location}</p>
            </div>

            <div className="detail-hero__price-box">
              <span>Starting from</span>
              <strong>{formatINRCompact(project.price)}</strong>
              <small>{formatINR(project.price)} onwards</small>
              <div className="detail-hero__actions">
                <Link className="btn btn--gold" to={`/contact?project=${project.id}`}>
                  Book Site Visit
                </Link>
                {waUrl && (
                  <a
                    className="btn btn--outline-light"
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    WhatsApp Brochure
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container detail-layout">
          <div className="detail-main">
            <div className="detail-gallery">
              <img src={project.image} alt={`${project.name} architectural view`} />
            </div>

            <div className="detail-block">
              <h2>Overview</h2>
              <p>{project.description}</p>
            </div>

            <div className="detail-specs">
              <div>
                <span>Area / Size</span>
                <strong>{project.size}</strong>
              </div>
              <div>
                <span>Plot Dimensions</span>
                <strong>{project.dimensions}</strong>
              </div>
              <div>
                <span>Facing</span>
                <strong>{project.facing}</strong>
              </div>
              <div>
                <span>Possession</span>
                <strong>{project.possession}</strong>
              </div>
              <div>
                <span>Approvals</span>
                <strong>{project.approvals}</strong>
              </div>
              <div>
                <span>Property Type</span>
                <strong>{project.category}</strong>
              </div>
            </div>

            <div className="detail-block">
              <h2>Key Highlights</h2>
              <ul className="check-list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="detail-block">
              <h2>Community &amp; Infrastructure Amenities</h2>
              <div className="amenities-grid">
                {project.amenities.map((amenity) => (
                  <div className="amenity-pill" key={amenity}>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="detail-sidebar" id="project-emi">
            <div className="sidebar-card">
              <p className="eyebrow">Instant EMI planner</p>
              <h3>Estimate Monthly EMI for {project.name}</h3>
              <p className="sidebar-card__sub">
                Property price: <strong>{formatINR(project.price)}</strong>
              </p>

              <div className="sidebar-control">
                <div className="sidebar-control__head">
                  <label htmlFor="dp-range">Down Payment ({downPaymentPct}%)</label>
                  <span>{formatINRCompact(downPayment)}</span>
                </div>
                <input
                  id="dp-range"
                  type="range"
                  min="10"
                  max="50"
                  step="5"
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                />
              </div>

              <div className="sidebar-control">
                <div className="sidebar-control__head">
                  <label htmlFor="tenure-range">Loan Tenure</label>
                  <span>{tenureYears} years</span>
                </div>
                <input
                  id="tenure-range"
                  type="range"
                  min="5"
                  max="30"
                  step="1"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                />
              </div>

              <div className="sidebar-control">
                <div className="sidebar-control__head">
                  <label htmlFor="rate-range">Interest Rate</label>
                  <span>{interestRate}% p.a.</span>
                </div>
                <input
                  id="rate-range"
                  type="range"
                  min="7"
                  max="12"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                />
              </div>

              <div className="sidebar-emi-result">
                <div>
                  <span>Loan Amount</span>
                  <strong>{formatINR(loanAmount)}</strong>
                </div>
                <div className="sidebar-emi-result__highlight">
                  <span>Estimated Monthly EMI</span>
                  <strong>{formatINR(emiResult.emi)}</strong>
                </div>
              </div>

              <div className="sidebar-card__actions">
                <Link className="btn btn--gold" to={`/contact?project=${project.id}`}>
                  Request Cost Sheet &amp; Visit
                </Link>
                <Link className="btn btn--outline" to={`/?amount=${loanAmount}#emi-calculator`}>
                  Open Full Amortization Table
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-heading section-heading--row">
            <div>
              <p className="eyebrow">Explore more</p>
              <h2 className="section-title">Other projects you might like</h2>
            </div>
            <Link className="btn btn--outline" to="/projects">
              View all projects
            </Link>
          </div>
          <div className="grid-3">
            {relatedProjects.map((item) => (
              <ProjectCard key={item.id} project={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
