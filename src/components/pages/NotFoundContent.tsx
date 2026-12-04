import { SettingKey } from '@/enums/content'
import { contactLinks } from '@/lib/contact'
import { getSetting } from '@/server/content/settings'
import { NotFoundPage } from './NotFoundPage'

/** Loads the contact details the 404 page links to. */
export async function NotFoundContent() {
  const contact = await getSetting(SettingKey.Contact)
  return <NotFoundPage links={contactLinks(contact)} emergencyPhone={contact.emergencyPhone} />
}
