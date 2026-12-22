import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { projects } from '../data/siteData.js'
import ProjectCard from '../components/ProjectCard.jsx'

const statusFilters = [
  { id: 'all', label: 'All Statuses' },
  { id: 'ongoing', label: 'Ongoing' },
  { id: 'completed', label: 'Completed' },
]

const categoryFilters = ['All Types', 'Villa', 'Apartment', 'Independent Home', 'Residential Plot']

function matchesBudget(price, budgetKey) {
  if (!budgetKey || budgetKey === 'Any Budget') return true
  if (budgetKey === 'under-50') return price < 5000000
  if (budgetKey === '50-100') return price >= 5000000 && price <= 10000000
  if (budgetKey === '100-150') return price > 10000000 && price <= 15000000
  if (budgetKey === 'above-150') return price > 15000000
  return true
}

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || 'All Types')
  const [budgetFilter, setBudgetFilter] = useState(searchParams.get('budget') || 'Any Budget')
  const [query, setQuery] = useState(searchParams.get('location') || '')
  const [sortBy, setSortBy] = useState('featured')

  useEffect(() => {
    const paramCategory = searchParams.get('category')
    const paramLocation = searchParams.get('location')
    const paramBudget = searchParams.get('budget')

    if (paramCategory && categoryFilters.includes(paramCategory)) {
      setCategoryFilter(paramCategory)
    }
    if (paramLocation !== null) {
      setQuery(paramLocation)
    }
    if (paramBudget !== null) {
      setBudgetFilter(paramBudget)
    }
  }, [searchParams])

  const handleCategoryChange = (category) => {
    setCategoryFilter(category)
    if (category === 'All Types') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', category)
    }
    setSearchParams(searchParams, { replace: true })
  }

  const resetFilters = () => {
    setStatusFilter('all')
    setCategoryFilter('All Types')
    setBudgetFilter('Any Budget')
    setQuery('')
    setSortBy('featured')
    setSearchParams({}, { replace: true })
  }

  const visible = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    const filtered = projects.filter((project) => {
      if (statusFilter !== 'all' && project.status !== statusFilter) return false
      if (categoryFilter !== 'All Types' && project.category !== categoryFilter) return false
      if (!matchesBudget(project.price, budgetFilter)) return false
      if (normalizedQuery) {
        const haystack = `${project.name} ${project.location} ${project.category} ${project.tagline}`.toLowerCase()
        if (!haystack.includes(normalizedQuery)) return false
      }
      return true
    })

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price)
    }
    return filtered
  }, [statusFilter, categoryFilter, budgetFilter, query, sortBy])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">Coimbatore Portfolio</p>
          <h1>Explore Properties &amp; Plots</h1>
          <p className="page-hero__lead">
            Browse verified villas, modern apartments, independent homes, and DTCP-approved
            residential plots across Coimbatore.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="projects-toolbar">
            <div className="projects-toolbar__search">
              <label htmlFor="project-search" className="sr-only">
                Search properties by name or location
              </label>
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or Coimbatore location (e.g., Saravanampatti, Avinashi Road)..."
              />
            </div>

            <div className="projects-toolbar__sort">
              <label htmlFor="project-budget">Budget:</label>
              <select
                id="project-budget"
                value={budgetFilter}
                onChange={(e) => setBudgetFilter(e.target.value)}
              >
                <option value="Any Budget">Any Budget</option>
                <option value="under-50">Under ₹50 Lakhs</option>
                <option value="50-100">₹50 L – ₹1 Cr</option>
                <option value="100-150">₹1 Cr – ₹1.5 Cr</option>
                <option value="above-150">Above ₹1.5 Cr</option>
              </select>
            </div>

            <div className="projects-toolbar__sort">
              <label htmlFor="project-sort">Sort:</label>
              <select id="project-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="featured">Featured order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="projects-filters">
            <div className="filter-bar" role="group" aria-label="Filter projects by status">
              {statusFilters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`filter-bar__button${statusFilter === item.id ? ' is-active' : ''}`}
                  onClick={() => setStatusFilter(item.id)}
                  aria-pressed={statusFilter === item.id}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="filter-bar" role="group" aria-label="Filter projects by property type">
              {categoryFilters.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-bar__button filter-bar__button--subtle${
                    categoryFilter === category ? ' is-active' : ''
                  }`}
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={categoryFilter === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <p className="projects-count">
            Showing <strong>{visible.length}</strong> of {projects.length} properties
          </p>

          {visible.length > 0 ? (
            <div className="grid-3">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No properties match your current filters.</p>
              <button type="button" className="btn btn--outline" onClick={resetFilters}>
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="cta-dock">
        <div className="container">
          <div className="cta-card">
            <div className="cta-card__text">
              <h2>Looking for a specific location or plot size?</h2>
              <p>Share your budget and preferred corridor and we will shortlist matching options.</p>
            </div>
            <Link className="btn btn--gold btn--pill" to="/contact">
              Contact Us <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
