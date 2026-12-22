import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { amenitiesGallery, faqs, instagramVideos, projects, site, testimonials, trustStrip } from '../data/siteData.js'
import EmiCalculator from '../components/EmiCalculator.jsx'
import ProjectCard from '../components/ProjectCard.jsx'

const stripIcons = {
  trusted: (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z" strokeLinejoin="round" />
      <path d="M9 21v-7h6v7" strokeLinejoin="round" />
    </svg>
  ),
  expert: (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M16 11c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3ZM8 11c1.7 0 3-1.3 3-3S9.7 5 8 5 5 6.3 5 8s1.3 3 3 3Z" />
      <path d="M2 19c0-2.8 2.7-5 6-5m14 5c0-2.8-2.7-5-6-5s-6 2.2-6 5" strokeLinecap="round" />
    </svg>
  ),
  secure: (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 3 4 6.5v5.8c0 4.6 3.4 8.6 8 9.7 4.6-1.1 8-5.1 8-9.7V6.5L12 3Z" strokeLinejoin="round" />
      <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  dedicated: (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="2" y="13" width="4" height="6" rx="2" />
      <rect x="18" y="13" width="4" height="6" rx="2" />
      <path d="M20 19a3 3 0 0 1-3 3h-3" strokeLinecap="round" />
    </svg>
  ),
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M12 3.8 14.8 9l5.7.8-4.1 4.1 1 5.7-5.4-2.8-5.4 2.8 1-5.7L1.5 9.8 7.2 9 12 3.8Z" />
    </svg>
  )
}

function GoogleMark() {
  return (
    <span className="google-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18">
        <path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.3-1 2.4-2.1 3.1v2.6h3.4c2-1.8 3.1-4.5 3.1-7.5Z" />
        <path fill="#34A853" d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.7C4.4 19.6 7.9 22 12 22Z" />
        <path fill="#FBBC05" d="M6.2 13.6A6 6 0 0 1 5.9 12c0-.6.1-1.1.3-1.6V7.7H2.7A10 10 0 0 0 2 12c0 1.6.4 3.1 1.1 4.3l3.5-2.7Z" />
        <path fill="#EA4335" d="M12 6.1c1.5 0 2.9.5 4 1.6l3-3C17.2 3 14.8 2 12 2 7.9 2 4.4 4.4 2.7 7.7l3.5 2.7c.8-2.5 3.1-4.3 5.8-4.3Z" />
      </svg>
    </span>
  )
}

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

const avatarColors = ['#1a73e8', '#0f9d58', '#b06000', '#7b5294', '#d93025']

function InstagramGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function getInstagramEmbedUrl(url) {
  return `${url.replace(/\/$/, '')}/embed`
}

export default function Home() {
  const navigate = useNavigate()
  const [searchType, setSearchType] = useState('All Types')
  const [searchLocation, setSearchLocation] = useState('Any Location')
  const [searchBudget, setSearchBudget] = useState('Any Budget')
  const [openFaq, setOpenFaq] = useState(0)

  const handleHeroSearch = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (searchType !== 'All Types') params.set('category', searchType)
    if (searchLocation !== 'Any Location') params.set('location', searchLocation)
    if (searchBudget !== 'Any Budget') params.set('budget', searchBudget)
    const qs = params.toString()
    navigate(qs ? `/projects?${qs}` : '/projects')
  }

  return (
    <>
      <section className="hero-banner">
        <div className="hero-banner__media" aria-hidden="true">
          <video
            className="hero-banner__video"
            autoPlay
            muted
            playsInline
            preload="auto"
          >
            <source src="/images/hero-section-video.mp4" type="video/mp4" />
          </video>
          <div className="hero-banner__overlay" />
        </div>

        <div className="container hero-banner__content">
          <p className="hero-banner__eyebrow">
            BUILDING DREAMS. CREATING VALUE. <span aria-hidden="true" />
          </p>
          <h1>
            Dream Home
            <br />
            <span>Awaits You</span>
          </h1>
          <p className="hero-banner__lead">
            From foundation to finish, we craft premium villas, apartments, and residential spaces across Coimbatore with quality you can trust.
          </p>
          <div className="hero-banner__actions">
            <Link className="btn btn--gold btn--pill" to="/projects">
              Explore Our Projects <span aria-hidden="true">?</span>
            </Link>
            <Link className="btn btn--outline-light btn--pill" to="/contact">
              Enquire Now
            </Link>
          </div>

          <div className="hero-banner__highlights">
            <div className="hero-banner__highlight">
              <strong>{site.yearsExperience}+</strong>
              <span>Years of Trust</span>
            </div>
            <div className="hero-banner__highlight">
              <strong>380+</strong>
              <span>Happy Families</span>
            </div>
            <div className="hero-banner__highlight">
              <strong>100%</strong>
              <span>Verified Titles</span>
            </div>
          </div>
        </div>
      </section>

      <section className="search-dock" aria-label="Search properties">
        <div className="container">
          <div className="search-dock__panel">
            <div className="search-dock__intro">
              <p className="search-dock__eyebrow">Quick Property Search</p>
              <h2 className="search-dock__title">Find a home that fits your life</h2>
            </div>
            <form className="search-bar" onSubmit={handleHeroSearch}>
              <div className="search-bar__field">
                <span className="search-bar__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <label htmlFor="hero-type">Property Type</label>
                  <select id="hero-type" value={searchType} onChange={(e) => setSearchType(e.target.value)}>
                    <option value="All Types">Any</option>
                    <option value="Villa">Villa</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Independent Home">Independent Home</option>
                    <option value="Residential Plot">Residential Plot</option>
                  </select>
                </div>
              </div>

              <div className="search-bar__field">
                <span className="search-bar__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 21s-6-5.3-6-10.5a6 6 0 1 1 12 0C18 15.7 12 21 12 21Z" />
                    <circle cx="12" cy="10.5" r="2.2" />
                  </svg>
                </span>
                <div>
                  <label htmlFor="hero-location">Location</label>
                  <select id="hero-location" value={searchLocation} onChange={(e) => setSearchLocation(e.target.value)}>
                    <option value="Any Location">Any Location</option>
                    <option value="Saravanampatti">Saravanampatti</option>
                    <option value="Avinashi Road">Avinashi Road</option>
                    <option value="Kalapatti">Kalapatti</option>
                    <option value="Peelamedu">Peelamedu</option>
                    <option value="Vadavalli">Vadavalli</option>
                    <option value="Karamadai">Karamadai</option>
                  </select>
                </div>
              </div>

              <div className="search-bar__field">
                <span className="search-bar__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="6" width="18" height="12" rx="2" />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                </span>
                <div>
                  <label htmlFor="hero-budget">Budget</label>
                  <select id="hero-budget" value={searchBudget} onChange={(e) => setSearchBudget(e.target.value)}>
                    <option value="Any Budget">Any Budget</option>
                    <option value="under-50">Under ?50 Lakhs</option>
                    <option value="50-100">?50 L ? ?1 Cr</option>
                    <option value="100-150">?1 Cr ? ?1.5 Cr</option>
                    <option value="above-150">Above ?1.5 Cr</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn--navy search-bar__submit">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
                Search
              </button>
            </form>

            <div className="trust-strip__grid trust-strip__grid--inline">
              {trustStrip.map((item) => (
                <div className="trust-strip__item" key={item.id}>
                  <span className="trust-strip__icon">{stripIcons[item.id]}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading--row">
            <div>
              <p className="eyebrow eyebrow--line">Featured Properties</p>
              <h2 className="section-title">Explore Our Best Properties</h2>
            </div>
            <Link className="btn btn--outline-pill" to="/projects">
              View All Properties <span aria-hidden="true">?</span>
            </Link>
          </div>

          <div className="grid-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--warm">
        <div className="container about-split">
          <div className="about-split__media">
            <img
              src="/images/about-community.jpg"
              alt="Gated villas and modern residences with landscaped garden avenues"
            />
          </div>

          <div className="about-split__body">
            <h2 className="about-split__title">
              About {site.name} <span aria-hidden="true" />
            </h2>
            <p>{site.aboutDescription}</p>
            <div className="about-split__metrics">
              <div>
                <strong>{site.yearsExperience}+</strong>
                <span>Years Experience</span>
              </div>
              <div>
                <strong>18+</strong>
                <span>Communities</span>
              </div>
              <div>
                <strong>380+</strong>
                <span>Happy Families</span>
              </div>
            </div>
            <Link className="btn btn--gold btn--pill" to="/about">
              Know More <span aria-hidden="true">?</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-heading section-heading--row">
            <div>
              <p className="eyebrow eyebrow--line">Amenities &amp; Lifestyle</p>
              <h2 className="section-title">Everyday Comforts, Elevated</h2>
            </div>
            <Link className="btn btn--outline-pill" to="/services">
              Explore Services <span aria-hidden="true">?</span>
            </Link>
          </div>

          <div className="amenities-showcase">
            {amenitiesGallery.map((item) => (
              <article className="amenity-card" key={item.title}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="amenity-card__caption">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EmiCalculator />

      <section className="section section--warm">
        <div className="container">
          <div className="section-heading section-heading--row">
            <div>
              <p className="eyebrow eyebrow--line">From Instagram</p>
              <h2 className="section-title">Recent Reels &amp; Site Moments</h2>
              <p className="section-sub">A quick look at our latest project updates and walkthroughs on Instagram.</p>
            </div>
            <a className="btn btn--outline-pill" href={site.instagram} target="_blank" rel="noreferrer noopener">
              <InstagramGlyph /> Follow {site.instagramHandle}
            </a>
          </div>

          <div className="reels-showcase">
            {instagramVideos.map((video, index) => (
              <article className="reel-embed" key={video.url}>
                <div className="reel-embed__top">
                  <div className="reel-embed__brand">
                    <span className="reel-embed__brand-icon">
                      <InstagramGlyph />
                    </span>
                    <div className="reel-embed__brand-text">
                      <strong>{site.instagramHandle}</strong>
                      <span>Instagram Reel</span>
                    </div>
                  </div>
                  <a
                    className="reel-embed__open"
                    href={video.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Open ${video.title} on Instagram`}
                  >
                    Open
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>

                <div className="reel-embed__frame-shell">
                  <div className="reel-embed__frame-wrap">
                    <iframe
                      src={getInstagramEmbedUrl(video.url)}
                      title={`${video.title} - Instagram video`}
                      className="reel-embed__frame"
                      loading="lazy"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                </div>

                <div className="reel-embed__meta">
                  <span className="reel-embed__tag">0{index + 1} / Project Update</span>
                  <strong>{video.title}</strong>
                  <span className="reel-embed__sub">Coimbatore ? Dream Home</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading--row reviews-heading">
            <div>
              <p className="eyebrow eyebrow--line">Client Reviews</p>
              <h2 className="section-title">Trusted by Families in Coimbatore</h2>
              <p className="section-sub">Real experiences from homeowners who found their place with {site.name}.</p>
            </div>
            <div className="reviews-summary">
              <div className="reviews-summary__score">
                <strong>4.9</strong>
                <div>
                  <div className="reviews-summary__stars" aria-label="Rated 4.9 out of 5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span key={n} className="star-icon"><StarIcon /></span>
                    ))}
                  </div>
                  <span className="reviews-summary__meta">Based on Google reviews</span>
                </div>
              </div>
            </div>
          </div>

          <div className="google-reviews">
            {testimonials.map((item, index) => (
              <article className="google-review" key={item.name}>
                <div className="google-review__top">
                  <div className="google-review__author">
                    <span
                      className="google-review__avatar"
                      style={{ backgroundColor: avatarColors[index % avatarColors.length] }}
                      aria-hidden="true"
                    >
                      {getInitials(item.name)}
                    </span>
                    <div>
                      <strong className="google-review__name">{item.name}</strong>
                      <span className="google-review__meta">2 weeks ago</span>
                    </div>
                  </div>
                  <GoogleMark />
                </div>
                <div className="google-review__stars" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className="star-icon"><StarIcon /></span>
                  ))}
                  <span className="google-review__verified" title="Verified">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="#1a73e8" aria-hidden="true">
                      <path d="M12 2 9.7 4.5 6.2 4l.2 3.5L3.5 9.8 6 12l-2.5 2.2 2.9 2.3-.2 3.5 3.5-.5L12 22l2.3-2.5 3.5.5-.2-3.5 2.9-2.3L18 12l2.5-2.2-2.9-2.3.2-3.5-3.5.5L12 2Zm-1 12.7-2.7-2.7 1.1-1.1 1.6 1.6 3.6-3.6 1.1 1.1L11 14.7Z" />
                    </svg>
                  </span>
                </div>
                <p className="google-review__text">{item.quote}</p>
                <p className="google-review__project">{item.project}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container faq-layout">
          <div className="faq-layout__intro">
            <p className="eyebrow eyebrow--line">Common Questions</p>
            <h2 className="section-title">Answers Before You Visit</h2>
            <p className="section-sub">
              Questions about DTCP/RERA approvals, composite plot + build loans, or scheduling a
              Coimbatore site visit?
            </p>
            <div className="faq-layout__cta">
              <Link className="btn btn--navy btn--pill" to="/contact">
                Ask Our Team
              </Link>
            </div>
          </div>

          <div className="faq-list">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.question}>
                  <button
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-item__icon" aria-hidden="true">
                      {isOpen ? '?' : '+'}
                    </span>
                  </button>
                  {isOpen && <p className="faq-item__body">{item.answer}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="cta-dock">
        <div className="container">
          <div className="cta-card">
            <div className="cta-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z" strokeLinejoin="round" />
                <path d="M9 21v-7h6v7" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="cta-card__text">
              <h2>Let's Find Your Dream Home Today</h2>
              <p>Get in touch with our Coimbatore team for expert advice and guided site visits.</p>
            </div>
            <Link className="btn btn--gold btn--pill" to="/contact">
              Contact Us <span aria-hidden="true">?</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
