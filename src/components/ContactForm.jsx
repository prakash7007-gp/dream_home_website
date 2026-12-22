import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { projects, services, site } from '../data/siteData.js'
import { whatsappLink } from '../utils/whatsapp.js'

export default function ContactForm() {
  const location = useLocation()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interest: 'General Enquiry',
    visitDate: '',
    message: '',
  })
  const [submittedData, setSubmittedData] = useState(null)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const projectParam = params.get('project')
    const serviceParam = params.get('service')
    const noteParam = params.get('note')

    if (projectParam) {
      const matched = projects.find((p) => p.id === projectParam)
      if (matched) {
        setFormData((prev) => ({
          ...prev,
          interest: `Project: ${matched.name}`,
          message:
            prev.message ||
            `I would like to schedule a site visit and receive pricing/floor plan details for ${matched.name}.`,
        }))
      }
    } else if (serviceParam) {
      const matchedService = services.find((s) => s.id === serviceParam)
      if (matchedService) {
        setFormData((prev) => ({
          ...prev,
          interest: `Service: ${matchedService.title}`,
          message: noteParam || prev.message,
        }))
      }
    } else if (noteParam) {
      setFormData((prev) => ({ ...prev, message: noteParam }))
    }
  }, [location.search])

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError(null)
    setCopied(false)

    if (site.formEndpoint) {
      try {
        setSending(true)
        const response = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        })
        if (!response.ok) throw new Error('Unable to send enquiry right now.')
      } catch (err) {
        setError(err.message || 'Could not submit form. You can send directly via WhatsApp below.')
        setSending(false)
        return
      } finally {
        setSending(false)
      }
    }

    setSubmittedData({ ...formData })
  }

  const formattedMessage = submittedData
    ? [
        `New Enquiry for ${site.name}`,
        `Name: ${submittedData.name}`,
        `Phone: ${submittedData.phone}`,
        `Email: ${submittedData.email}`,
        `Interest: ${submittedData.interest}`,
        submittedData.visitDate ? `Preferred Visit Date: ${submittedData.visitDate}` : null,
        `Message: ${submittedData.message}`,
      ]
        .filter(Boolean)
        .join('\n')
    : ''

  const waUrl = submittedData ? whatsappLink(formattedMessage) : null
  const mailtoUrl = submittedData
    ? `mailto:${site.email}?subject=${encodeURIComponent(
        `Enquiry: ${submittedData.interest} — ${submittedData.name}`,
      )}&body=${encodeURIComponent(formattedMessage)}`
    : null

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const cleanPhone = site.phone ? site.phone.replace(/\s+/g, '') : ''

  return (
    <div className="contact-layout">
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            <span>Your name</span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange('name')}
              placeholder="e.g., Arjun Krishnan"
              required
            />
          </label>
          <label>
            <span>Phone / WhatsApp number</span>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange('phone')}
              placeholder="+91 98XXX XXXXX"
              required
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            <span>Email address</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange('email')}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            <span>Interested in</span>
            <select name="interest" value={formData.interest} onChange={handleChange('interest')}>
              <option value="General Enquiry">General Enquiry</option>
              <optgroup label="Projects">
                {projects.map((p) => (
                  <option key={p.id} value={`Project: ${p.name}`}>
                    {p.name} ({p.category})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Services">
                {services.map((s) => (
                  <option key={s.id} value={`Service: ${s.title}`}>
                    {s.title}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>
        </div>

        <label>
          <span>Preferred site visit date (optional)</span>
          <input
            type="date"
            name="visitDate"
            value={formData.visitDate}
            onChange={handleChange('visitDate')}
          />
        </label>

        <label>
          <span>Message</span>
          <textarea
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange('message')}
            placeholder="Share your preferred location, plot/home size, or budget range..."
            required
          />
        </label>

        <button type="submit" className="btn btn--gold" disabled={sending}>
          {sending ? 'Sending...' : 'Prepare & Send Enquiry'}
        </button>

        {error && (
          <p className="form-notice form-notice--error" role="alert">
            {error}
          </p>
        )}

        {submittedData && (
          <div className="form-confirmation" role="status">
            <h4>Enquiry Ready — Choose How to Connect</h4>
            <p>
              {site.formEndpoint
                ? 'Your enquiry has been submitted! You can also reach our team immediately below:'
                : 'Your enquiry summary is ready. Send it directly via WhatsApp or Email for the fastest response:'}
            </p>
            <div className="form-confirmation__actions">
              {waUrl && (
                <a className="btn btn--gold btn--sm" href={waUrl} target="_blank" rel="noreferrer noopener">
                  Send via WhatsApp
                </a>
              )}
              {mailtoUrl && (
                <a className="btn btn--navy btn--sm" href={mailtoUrl}>
                  Send via Email
                </a>
              )}
              <button type="button" className="btn btn--outline btn--sm" onClick={copySummary}>
                {copied ? 'Copied!' : 'Copy Details'}
              </button>
            </div>
          </div>
        )}
      </form>

      <aside className="contact-details">
        <h3>Office &amp; Direct Lines</h3>
        <dl>
          <div>
            <dt>Phone / WhatsApp</dt>
            <dd>
              <a href={`tel:${cleanPhone}`}>{site.phone}</a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt>Office Address</dt>
            <dd>{site.address}</dd>
          </div>
          <div>
            <dt>Service Areas</dt>
            <dd>{site.serviceAreas}</dd>
          </div>
          <div>
            <dt>Visiting Hours</dt>
            <dd>{site.officeHours}</dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd>
              <a href={site.instagram} target="_blank" rel="noreferrer noopener">
                {site.instagramHandle}
              </a>
            </dd>
          </div>
        </dl>
        <p className="contact-details__note">
          Guided site visits are available seven days a week with prior confirmation.
        </p>
      </aside>
    </div>
  )
}
