import { pgEnum } from 'drizzle-orm/pg-core'
import { ContentEntity, ContentIcon, HeroSlideVariant, LinkAction, SettingKey, SpecialityGroup } from '@/enums/content'

export const settingKeyEnum = pgEnum('setting_key', SettingKey)
export const heroSlideVariantEnum = pgEnum('hero_slide_variant', HeroSlideVariant)
export const specialityGroupEnum = pgEnum('speciality_group', SpecialityGroup)
export const contentIconEnum = pgEnum('content_icon', ContentIcon)
export const contentEntityEnum = pgEnum('content_entity', ContentEntity)
export const linkActionEnum = pgEnum('link_action', LinkAction)
