import { site } from '../data/siteData.js'
import { whatsappLink } from '../utils/whatsapp.js'

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15.03L2 22l5.1-1.5A9.94 9.94 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.03.89.9-2.95-.2-.31a8.2 8.2 0 1 1 6.8 3.69Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.96-.14.17-.29.19-.54.06-.25-.12-1.04-.38-1.99-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.16 0-.43.06-.65.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.16 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}

export default function FloatingWhatsApp() {
  const link = whatsappLink(`Hi ${site.name}, I would like to know more about your properties.`)

  if (!link) return null

  return (
    <div className="wa-floating">
      <span className="wa-floating__label" aria-hidden="true">Chat on WhatsApp</span>
      <a
        className="wa-floating__button wa-floating__button--link"
        href={link}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Chat with us on WhatsApp"
        title="Chat with SSG Dream Homes on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </div>
  )
}
