'use client'

import { SettingCard } from '@/components/admin/content/SettingCard'
import { ImageField } from '@/components/admin/fields/ImageField'
import { NumberField } from '@/components/admin/fields/NumberField'
import { TextInputField } from '@/components/admin/fields/TextInputField'
import { BRANDING_EDITOR, CONTACT_EDITOR } from '@/constants/admin/editors'
import { ESTABLISHED_YEAR_RANGE } from '@/constants/content'
import { AdminModule } from '@/enums/admin'
import { SettingKey } from '@/enums/content'
import {
  brandingSettingsSchema,
  contactSettingsSchema,
  hoursSettingsSchema,
  seoSettingsSchema,
  socialsSettingsSchema,
} from '@/schemas/settings'
import type { SettingEditorCardProps } from '@/types/admin/editors'

const { branding: B, seo: S } = BRANDING_EDITOR
const { contact: C, hours: H, socials: Soc } = CONTACT_EDITOR
const DESCRIPTION_ROWS = 3

// One card per hospital-details setting — composed on the Hospital details screen and opened one by one from the
// visual editor (header → branding, footer → contact / hours / socials, page settings → search).

export function BrandingCard({ value, previews, canEdit, isMain }: SettingEditorCardProps<SettingKey.Branding>) {
  return (
    <SettingCard
      settingKey={SettingKey.Branding}
      title={B.title}
      description={B.description}
      value={value}
      schema={brandingSettingsSchema}
      canEdit={canEdit}
      isMain={isMain}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInputField name="name" label={B.name} hint={B.nameHint} />
        <TextInputField name="shortName" label={B.shortName} hint={B.shortNameHint} />
        <TextInputField name="tagline" label={B.tagline} hint={B.taglineHint} />
        <NumberField
          name="established"
          label={B.established}
          min={ESTABLISHED_YEAR_RANGE.min}
          max={ESTABLISHED_YEAR_RANGE.max}
        />
      </div>
      <ImageField
        name="logoImageId"
        label={B.logo}
        hint={B.logoHint}
        module={AdminModule.Branding}
        previews={previews ?? {}}
      />
    </SettingCard>
  )
}

export function ContactCard({ value, canEdit, isMain }: SettingEditorCardProps<SettingKey.Contact>) {
  return (
    <SettingCard
      settingKey={SettingKey.Contact}
      title={C.title}
      description={C.description}
      value={value}
      schema={contactSettingsSchema}
      canEdit={canEdit}
      isMain={isMain}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInputField name="phone" type="tel" label={C.phone} hint={C.phoneHint} />
        <TextInputField name="emergencyPhone" type="tel" label={C.emergencyPhone} hint={C.emergencyPhoneHint} />
        <TextInputField name="whatsapp" type="tel" label={C.whatsapp} hint={C.whatsappHint} />
        <TextInputField name="email" type="email" label={C.email} />
      </div>
      <TextInputField name="address" label={C.address} />
      <TextInputField name="mapsUrl" type="url" label={C.mapsUrl} hint={C.mapsUrlHint} />
    </SettingCard>
  )
}

export function HoursCard({ value, canEdit, isMain }: SettingEditorCardProps<SettingKey.Hours>) {
  return (
    <SettingCard
      settingKey={SettingKey.Hours}
      title={H.title}
      description={H.description}
      value={value}
      schema={hoursSettingsSchema}
      canEdit={canEdit}
      isMain={isMain}
    >
      <TextInputField name="opd" label={H.opd} />
      <TextInputField name="emergency" label={H.emergency} hint={H.emergencyHint} />
    </SettingCard>
  )
}

export function SocialsCard({ value, canEdit, isMain }: SettingEditorCardProps<SettingKey.Socials>) {
  return (
    <SettingCard
      settingKey={SettingKey.Socials}
      title={Soc.title}
      description={Soc.description}
      value={value}
      schema={socialsSettingsSchema}
      canEdit={canEdit}
      isMain={isMain}
    >
      <TextInputField name="facebook" type="url" label={Soc.facebook} />
      <TextInputField name="instagram" type="url" label={Soc.instagram} />
      <TextInputField name="linkedin" type="url" label={Soc.linkedin} />
      <TextInputField name="youtube" type="url" label={Soc.youtube} />
    </SettingCard>
  )
}

export function SeoCard({ value, previews, canEdit, isMain }: SettingEditorCardProps<SettingKey.Seo>) {
  return (
    <SettingCard
      settingKey={SettingKey.Seo}
      title={S.title}
      description={S.description}
      value={value}
      schema={seoSettingsSchema}
      canEdit={canEdit}
      isMain={isMain}
    >
      <TextInputField name="defaultTitle" label={S.defaultTitle} hint={S.defaultTitleHint} />
      <TextInputField
        name="defaultDescription"
        label={S.defaultDescription}
        hint={S.defaultDescriptionHint}
        rows={DESCRIPTION_ROWS}
      />
      <ImageField
        name="ogImageId"
        label={S.ogImage}
        hint={S.ogImageHint}
        module={AdminModule.Branding}
        previews={previews ?? {}}
      />
    </SettingCard>
  )
}
