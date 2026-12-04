import { LinkAction } from '@/enums/content'
import type { ContactLinks, ContactSettings } from '@/types/settings'

const WHATSAPP_BASE_URL = 'https://wa.me/'

/** `tel:` link from a display number, e.g. "+91 93552 65757" → "tel:+919355265757". */
export const tel = (phone: string) => `tel:${phone.replace(/\s+/g, '')}`

/** WhatsApp chat link, optionally with a pre-filled message. */
export const whatsappLink = (number: string, message?: string) =>
  `${WHATSAPP_BASE_URL}${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`

/** Every contact href the site uses, derived from the contact settings. */
export function contactLinks(contact: ContactSettings): ContactLinks {
  return {
    call: tel(contact.phone),
    emergency: tel(contact.emergencyPhone),
    whatsapp: whatsappLink(contact.whatsapp),
    directions: contact.mapsUrl,
    mail: `mailto:${contact.email}`,
  }
}

/** Where a content button or quick link goes. */
export function actionHref(action: LinkAction, links: ContactLinks, href?: string | null) {
  switch (action) {
    case LinkAction.Call:
      return links.call
    case LinkAction.Emergency:
      return links.emergency
    case LinkAction.WhatsApp:
      return links.whatsapp
    case LinkAction.Directions:
      return links.directions
    case LinkAction.Email:
      return links.mail
    case LinkAction.InternalLink:
      return href ?? '/'
  }
}

/** Actions that leave the site and open in a new tab. */
export const isExternalAction = (action: LinkAction) =>
  action === LinkAction.WhatsApp || action === LinkAction.Directions
