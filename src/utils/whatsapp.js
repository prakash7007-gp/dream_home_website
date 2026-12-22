import { site } from '../data/siteData.js'

/** Returns null until a real phone number is added to siteData.js. */
export function whatsappLink(message = `Hi ${site.name}, I would like to know more about your properties.`) {
  if (!site.phone) return null
  const digits = String(site.phone).replace(/\D/g, '')
  if (!digits) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
