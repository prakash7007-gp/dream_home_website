import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatINRCompact } from '../utils/formatINR.js'

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 21s-6-5.3-6-10.5a6 6 0 1 1 12 0C18 15.7 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </svg>
  )
}

function BedIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7" />
      <path d="M3 14h18M7 9V6h4v3M13 9V6h4v3" />
    </svg>
  )
}

function BathIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3Z" />
      <path d="M6 12V6a2 2 0 0 1 4 0" />
    </svg>
  )
}

function AreaIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="m9 15 6-6M11 9h4v4" />
    </svg>
  )
}

function HeartIcon({ active }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill={active ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1Z" />
    </svg>
  )
}

export default function ProjectCard({ project }) {
  const [saved, setSaved] = useState(false)
  const badgeLabel = project.listingBadge || (project.status === 'completed' ? 'Ready to Move' : 'For Sale')

  return (
    <article className="property-card">
      <div className="property-card__media">
        <Link to={`/projects/${project.id}`} aria-label={`View ${project.name}`}>
          <img src={project.image} alt={`${project.name} in ${project.location}`} loading="lazy" />
        </Link>
        <span className="property-card__badge">{badgeLabel}</span>
        <button
          type="button"
          className={`property-card__fav${saved ? ' is-saved' : ''}`}
          aria-label={saved ? `Remove ${project.name} from shortlist` : `Save ${project.name} to shortlist`}
          aria-pressed={saved}
          onClick={() => setSaved((prev) => !prev)}
        >
          <HeartIcon active={saved} />
        </button>
      </div>

      <div className="property-card__body">
        <h3>
          <Link to={`/projects/${project.id}`}>{project.name}</Link>
        </h3>

        <p className="property-card__location">
          <MapPinIcon />
          <span>{project.location}</span>
        </p>

        <div className="property-card__specs">
          <span>
            <BedIcon />
            {project.beds || project.category}
          </span>
          <span>
            <BathIcon />
            {project.baths || project.facing}
          </span>
          <span>
            <AreaIcon />
            {project.sqft || project.size}
          </span>
        </div>

        <div className="property-card__footer">
          <strong className="property-card__price">{formatINRCompact(project.price)}</strong>
          <Link className="btn btn--gold btn--pill btn--xs" to={`/projects/${project.id}`}>
            View Details <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
