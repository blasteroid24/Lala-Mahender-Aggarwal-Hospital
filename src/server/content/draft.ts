import 'server-only'
import { and, inArray, isNull } from 'drizzle-orm'
import { db } from '@/db'
import { media } from '@/db/schema'
import { ContentEntity } from '@/enums/content'
import { richTextToPlain } from '@/lib/rich-text'
import { loadListWithDrafts, loadSettingWithDraft } from '@/server/admin/content/drafts'
import { LIST_CONFIG } from '@/server/admin/content/lists'
import { pickImage } from '@/server/content/media'
import { toImageAsset } from '@/server/media/resolve'
import type { ListEntity, ListValues } from '@/types/admin/content'
import type { ContentSource } from '@/types/content-source'
import type { ImageAsset } from '@/types/media'

// The visual editor's preview reads the live tables with every draft applied (stage 8, D-050). Nothing here is
// cached, and only the signed-in preview route (src/app/(preview)) uses it — the website never sees drafts.

async function images(ids: (string | null)[]): Promise<Record<string, ImageAsset>> {
  const wanted = [...new Set(ids.filter((id): id is string => Boolean(id)))]
  if (!wanted.length) return {}
  const rows = await db
    .select()
    .from(media)
    .where(and(inArray(media.id, wanted), isNull(media.deletedAt)))
  return Object.fromEntries(
    rows.flatMap((row) => {
      const asset = toImageAsset(row)
      return asset ? [[row.id, asset]] : []
    }),
  )
}

/** The visible items of a list with drafts applied, as table columns (`toRow` — the same mapping a save writes). */
async function visibleRows<E extends ListEntity>(entity: E) {
  const items = await loadListWithDrafts(entity)
  return items
    .filter((item) => item.isActive)
    .map((item) => ({
      id: item.id,
      values: item.values as ListValues[E],
      row: LIST_CONFIG[entity].toRow(item.values as never) as Record<string, unknown>,
    }))
}

export const draftSource: ContentSource = {
  setting: loadSettingWithDraft,
  images,
  async heroSlides() {
    const rows = await visibleRows(ContentEntity.HeroSlide)
    const found = await images(rows.map(({ values }) => values.imageId))
    return rows.map(({ id, values, row }) => ({
      id,
      variant: values.variant,
      label: values.label,
      eyebrow: (row.eyebrow as string | null) ?? null,
      title: values.title,
      titleAccent: (row.titleAccent as string | null) ?? null,
      body: values.body,
      ctas: values.ctas,
      imageFocusX: values.imageFocusX,
      imageFocusY: values.imageFocusY,
      image: pickImage(found, values.imageId),
    }))
  },
  async quickLinks() {
    const rows = await visibleRows(ContentEntity.QuickLink)
    return rows.map(({ id, values, row }) => ({
      id,
      label: values.label,
      description: (row.description as string | null) ?? null,
      action: values.action,
      href: (row.href as string | null) ?? null,
    }))
  },
  async stats() {
    const rows = await visibleRows(ContentEntity.Stat)
    return rows.map(({ id, values }) => ({ id, value: values.value, suffix: values.suffix, label: values.label }))
  },
  async facilities() {
    const rows = await visibleRows(ContentEntity.Facility)
    const found = await images(rows.map(({ values }) => values.imageId))
    return rows.map(({ id, values }) => ({
      id,
      title: values.title,
      description: values.description,
      tag: values.tag,
      image: pickImage(found, values.imageId),
    }))
  },
  async qualityPoints() {
    const rows = await visibleRows(ContentEntity.QualityPoint)
    return rows.map(({ id, values }) => ({
      id,
      title: values.title,
      description: values.description,
      icon: values.icon,
    }))
  },
  async testimonials() {
    const rows = await visibleRows(ContentEntity.Testimonial)
    return rows.map(({ id, values }) => ({ id, name: values.name, role: values.role, quote: values.quote }))
  },
  async faqs() {
    const rows = await visibleRows(ContentEntity.Faq)
    return rows.map(({ id, values }) => ({ id, question: values.question, answer: values.answer }))
  },
  async specialities() {
    const rows = await visibleRows(ContentEntity.Speciality)
    return rows.map(({ id, values }) => ({
      id,
      slug: values.slug,
      name: values.name,
      icon: values.icon,
      group: values.group,
      summary: values.summary,
      description: values.description,
      highlights: values.highlights,
      descriptionText: richTextToPlain(values.description),
    }))
  },
  async aboutValues() {
    const rows = await visibleRows(ContentEntity.AboutValue)
    return rows.map(({ id, values }) => ({
      id,
      title: values.title,
      description: values.description,
      icon: values.icon,
    }))
  },
  async milestones() {
    const rows = await visibleRows(ContentEntity.Milestone)
    return rows.map(({ id, values }) => ({ id, year: values.year, text: values.text }))
  },
}
