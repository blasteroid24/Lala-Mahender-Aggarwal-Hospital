import { describe, expect, it } from 'vitest'
import { MEDIA_MAX_BYTES } from '@/constants/media'
import { AdminModule } from '@/enums/admin'
import { LinkAction } from '@/enums/content'
import { RichTextMark, RichTextNode } from '@/enums/rich-text'
import { sitePathSchema } from './fields'
import { finaliseUploadSchema, requestUploadSchema } from './media'
import { heroCtaSchema, quickLinkInputSchema } from './content'
import { richTextDocSchema } from './rich-text'
import { contactSettingsSchema, socialsSettingsSchema } from './settings'

const paragraph = (text: string, href?: string) => ({
  type: RichTextNode.Paragraph,
  content: [
    { type: RichTextNode.Text, text, ...(href ? { marks: [{ type: RichTextMark.Link, attrs: { href } }] } : {}) },
  ],
})
const doc = (...content: unknown[]) => ({ type: RichTextNode.Doc, content })

describe('site paths', () => {
  it.each(['/', '/about', '/#facilities', '/specialities?x=1'])('accepts %s', (path) => {
    expect(sitePathSchema.safeParse(path).success).toBe(true)
  })

  it.each(['about', '//evil.example', '/\\evil.example', 'https://evil.example', 'javascript:alert(1)'])(
    'rejects %s',
    (path) => {
      expect(sitePathSchema.safeParse(path).success).toBe(false)
    },
  )

  it('needs a path only for internal links', () => {
    expect(heroCtaSchema.safeParse({ label: 'Call us', action: LinkAction.Call }).success).toBe(true)
    expect(heroCtaSchema.safeParse({ label: 'About', action: LinkAction.InternalLink }).success).toBe(false)
    expect(
      quickLinkInputSchema.safeParse({ label: 'Go', description: '', action: LinkAction.InternalLink, href: '//x' })
        .success,
    ).toBe(false)
  })
})

describe('rich text', () => {
  it.each(['https://example.com', 'mailto:care@example.com', 'tel:+919876543210', '/about', '#faq'])(
    'keeps a %s link',
    (href) => {
      expect(richTextDocSchema.safeParse(doc(paragraph('link', href))).success).toBe(true)
    },
  )

  it.each(['javascript:alert(1)', 'data:text/html,<script>', '//evil.example', 'vbscript:x'])(
    'rejects a %s link',
    (href) => {
      expect(richTextDocSchema.safeParse(doc(paragraph('link', href))).success).toBe(false)
    },
  )

  it('rejects nested lists and unknown nodes', () => {
    const nested = {
      type: RichTextNode.BulletList,
      content: [{ type: RichTextNode.ListItem, content: [{ type: RichTextNode.BulletList, content: [] }] }],
    }
    expect(richTextDocSchema.safeParse(doc(nested)).success).toBe(false)
    expect(richTextDocSchema.safeParse(doc({ type: 'image', attrs: { src: 'x' } })).success).toBe(false)
  })
})

describe('settings links', () => {
  const contact = {
    phone: '9876543210',
    emergencyPhone: '+91 98765 43211',
    whatsapp: '9876543210',
    email: 'care@example.com',
    address: 'Somewhere',
    mapsUrl: 'https://maps.google.com/?q=hospital',
  }

  it('normalises phones and keeps an http(s) map link', () => {
    const parsed = contactSettingsSchema.parse(contact)
    expect(parsed.phone).toBe('+91 98765 43210')
    expect(parsed.whatsapp).toBe('919876543210')
  })

  it.each(['javascript:alert(1)', 'data:text/html,x', 'ftp://example.com'])('rejects a %s map link', (mapsUrl) => {
    expect(contactSettingsSchema.safeParse({ ...contact, mapsUrl }).success).toBe(false)
  })

  it('allows blank and "#" social links but not script links', () => {
    const socials = { facebook: '', instagram: '#', linkedin: 'https://linkedin.com/x', youtube: '' }
    expect(socialsSettingsSchema.safeParse(socials).success).toBe(true)
    expect(socialsSettingsSchema.safeParse({ ...socials, youtube: 'javascript:alert(1)' }).success).toBe(false)
  })
})

describe('uploads', () => {
  it('accepts only JPEG, PNG and WebP within the size limit', () => {
    const request = { contentType: 'image/png', bytes: 1000, module: AdminModule.Media }
    expect(requestUploadSchema.safeParse(request).success).toBe(true)
    expect(requestUploadSchema.safeParse({ ...request, contentType: 'image/svg+xml' }).success).toBe(false)
    expect(requestUploadSchema.safeParse({ ...request, bytes: MEDIA_MAX_BYTES + 1 }).success).toBe(false)
  })

  it.each(['uploads/../media/logo.png', 'media/abc', 'uploads/not-a-uuid', '/uploads/x'])(
    'refuses the storage key %s',
    (key) => {
      const input = { key, originalName: 'a.png', alt: 'A photo', module: AdminModule.Media }
      expect(finaliseUploadSchema.safeParse(input).success).toBe(false)
    },
  )

  it('accepts a key the server issued', () => {
    const key = 'uploads/123e4567-e89b-42d3-a456-426614174000'
    const input = { key, originalName: 'a.png', alt: 'A photo', module: AdminModule.Media }
    expect(finaliseUploadSchema.safeParse(input).success).toBe(true)
  })
})
