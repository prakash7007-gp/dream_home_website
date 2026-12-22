import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { constructionPackages, services, site } from '../data/siteData.js'
import { calculateEMI } from '../utils/emi.js'
import { formatINR, formatINRCompact } from '../utils/formatINR.js'

const icons = {
  plots: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 7 12 3l9 4-9 4-9-4Z" strokeLinejoin="round" />
      <path d="m3 12 9 4 9-4M3 17l9 4 9-4" strokeLinejoin="round" />
    </svg>
  ),
  construction: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M14 4 4 14l3 3 10-10-3-3Z" strokeLinejoin="round" />
      <path d="m12 10 6 6M16 14l4 4-2 2-4-4M3 21h18" strokeLinejoin="round" />
    </svg>
  ),
  villas: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 11 12 4l9 7" strokeLinejoin="round" />
      <path d="M5 10v10h14V10M9 20v-6h6v6" strokeLinejoin="round" />
      <path d="M4 10h16" />
    </svg>
  ),
  'home-loan': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8M8 11h3m2 0h3M8 15h3m2 0h3M8 19h3m2 0h3" strokeLinecap="round" />
    </svg>
  ),
}

export default function Services() {
  const [sqft, setSqft] = useState(1600)
  const [packageId, setPackageId] = useState('premium')

  const selectedPackage = useMemo(
    () => constructionPackages.find((pkg) => pkg.id === packageId) || constructionPackages[1],
    [packageId],
  )

  const estimatedBuildCost = sqft * selectedPackage.ratePerSqFt
  const loanAt80Pct = Math.round(estimatedBuildCost * 0.8)
  const buildEmi = calculateEMI(loanAt80Pct, 8.5, 20)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">What we do</p>
          <h1>Services built for clarity</h1>
          <p className="page-hero__lead">
            From picking a clear-title plot and planning your home loan to turnkey house construction
            and villa handovers.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {services.map((service) => (
              <article className="service-detail-card" key={service.id}>
                <div className="service-detail-card__head">
                  <span className="service-card__icon">{icons[service.id]}</span>
                  <div>
                    <h2>{service.title}</h2>
                    <p className="service-detail-card__sub">{service.subtitle}</p>
                  </div>
                </div>

                <p className="service-detail-card__desc">{service.description}</p>

                <ul className="check-list">
                  {service.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>

                <div className="service-detail-card__foot">
                  <span>Ideal for: {service.idealFor}</span>
                  <Link className="project-card__link" to={`/contact?service=${service.id}`}>
                    Discuss {service.title} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" id="cost-estimator">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Build budget planner</p>
            <h2 className="section-title">Turnkey House Construction Estimator</h2>
            <p className="section-sub">
              Planning to build on your own plot? Estimate your construction outlay by built-up area
              and specification tier.
            </p>
          </div>

          <div className="estimator-card">
            <div className="estimator-card__controls">
              <div className="emi-control">
                <div className="emi-control__head">
                  <label htmlFor="sqft-slider">Built-up area</label>
                  <span className="emi-control__hint">{sqft.toLocaleString('en-IN')} sq.ft.</span>
                </div>
                <input
                  id="sqft-slider"
                  className="emi-control__range"
                  type="range"
                  min="800"
                  max="4500"
                  step="50"
                  value={sqft}
                  onChange={(e) => setSqft(Number(e.target.value))}
                />
              </div>

              <div className="package-grid" role="radiogroup" aria-label="Select construction package">
                {constructionPackages.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    role="radio"
                    aria-checked={packageId === pkg.id}
                    className={`package-option${packageId === pkg.id ? ' is-selected' : ''}`}
                    onClick={() => setPackageId(pkg.id)}
                  >
                    <div className="package-option__top">
                      <strong>{pkg.name}</strong>
                      <span>₹{pkg.ratePerSqFt.toLocaleString('en-IN')}/sq.ft.</span>
                    </div>
                    <p>{pkg.summary}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="estimator-card__summary">
              <span className="estimator-card__label">Estimated Turnkey Budget</span>
              <strong className="estimator-card__total">{formatINRCompact(estimatedBuildCost)}</strong>
              <p className="estimator-card__exact">
                {formatINR(estimatedBuildCost)} ({sqft.toLocaleString('en-IN')} sq.ft. × ₹
                {selectedPackage.ratePerSqFt.toLocaleString('en-IN')})
              </p>

              <div className="estimator-card__emi">
                <span>Estimated EMI (at 80% loan, 8.5%, 20 yrs)</span>
                <strong>{formatINR(buildEmi.emi)} / month</strong>
              </div>

              <div className="estimator-card__actions">
                <Link
                  className="btn btn--gold"
                  to={`/contact?service=construction&note=${encodeURIComponent(
                    `Interested in ${selectedPackage.name} turnkey construction for ~${sqft} sq.ft. (approx. ${formatINRCompact(
                      estimatedBuildCost,
                    )}).`,
                  )}`}
                >
                  Request Detailed BOQ
                </Link>
                <Link className="btn btn--outline-light" to={`/?amount=${loanAt80Pct}#emi-calculator`}>
                  Customise in EMI Calculator
                </Link>
              </div>
              <small>
                Note: Estimates cover standard residential specs; compound walls, sump, and soil-specific
                foundation depth are quoted after site inspection by {site.name}.
              </small>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
