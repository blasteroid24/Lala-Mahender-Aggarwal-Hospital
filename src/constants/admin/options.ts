import { CONTENT_ICON_LABELS, HERO_VARIANT_LABELS, LINK_ACTION_LABELS } from '@/constants/admin/editor'
import { SPECIALITY_GROUP_LABELS } from '@/constants/content'
import { CONTENT_ICONS } from '@/constants/icons'
import { ContentIcon, HeroSlideVariant, LinkAction, SpecialityGroup } from '@/enums/content'
import type { SelectOption } from '@/types/admin/fields'

/** Choices of the select fields in content forms, in enum order. */
export const ICON_OPTIONS: SelectOption[] = Object.values(ContentIcon).map((icon) => ({
  value: icon,
  label: CONTENT_ICON_LABELS[icon],
  icon: CONTENT_ICONS[icon],
}))

export const SPECIALITY_GROUP_OPTIONS: SelectOption[] = Object.values(SpecialityGroup).map((group) => ({
  value: group,
  label: SPECIALITY_GROUP_LABELS[group],
}))

export const HERO_VARIANT_OPTIONS: SelectOption[] = Object.values(HeroSlideVariant).map((variant) => ({
  value: variant,
  label: `${HERO_VARIANT_LABELS[variant].label} — ${HERO_VARIANT_LABELS[variant].hint}`,
}))

export const LINK_ACTION_OPTIONS: SelectOption[] = Object.values(LinkAction).map((action) => ({
  value: action,
  label: LINK_ACTION_LABELS[action],
}))
