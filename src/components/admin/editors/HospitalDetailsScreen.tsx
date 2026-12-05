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
import type { HospitalDetailsScreenProps } from '@/types/admin/editors'

const { branding: B, seo: S } = BRANDING_EDITOR
const { contact: C, hours: H, socials: Soc } = CONTACT_EDITOR
const DESCRIPTION_ROWS = 3

/** Everything about the hospital itself, on one screen: name & logo, contact details, hours, social links, Google. */
export function HospitalDetailsScreen(props: HospitalDetailsScreenProps) {
  const { branding, seo, contact, hours, socials, previews, brandingAccess, contactAccess } = props
  return (
    <div className="flex flex-col gap-5">
      {brandingAccess.canView && (
        <SettingCard
          settingKey={SettingKey.Branding}
          title={B.title}
          description={B.description}
          value={branding}
          schema={brandingSettingsSchema}
          canEdit={brandingAccess.canEdit}
          isMain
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
            previews={previews}
          />
        </SettingCard>
      )}
      {contactAccess.canView && (
        <SettingCard
          settingKey={SettingKey.Contact}
          title={C.title}
          description={C.description}
          value={contact}
          schema={contactSettingsSchema}
          canEdit={contactAccess.canEdit}
          isMain={!brandingAccess.canView}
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
      )}
      {contactAccess.canView && (
        <div className="grid gap-5 lg:grid-cols-2">
          <SettingCard
            settingKey={SettingKey.Hours}
            title={H.title}
            description={H.description}
            value={hours}
            schema={hoursSettingsSchema}
            canEdit={contactAccess.canEdit}
          >
            <TextInputField name="opd" label={H.opd} />
            <TextInputField name="emergency" label={H.emergency} hint={H.emergencyHint} />
          </SettingCard>
          <SettingCard
            settingKey={SettingKey.Socials}
            title={Soc.title}
            description={Soc.description}
            value={socials}
            schema={socialsSettingsSchema}
            canEdit={contactAccess.canEdit}
          >
            <TextInputField name="facebook" type="url" label={Soc.facebook} />
            <TextInputField name="instagram" type="url" label={Soc.instagram} />
            <TextInputField name="linkedin" type="url" label={Soc.linkedin} />
            <TextInputField name="youtube" type="url" label={Soc.youtube} />
          </SettingCard>
        </div>
      )}
      {brandingAccess.canView && (
        <SettingCard
          settingKey={SettingKey.Seo}
          title={S.title}
          description={S.description}
          value={seo}
          schema={seoSettingsSchema}
          canEdit={brandingAccess.canEdit}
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
            previews={previews}
          />
        </SettingCard>
      )}
    </div>
  )
}
