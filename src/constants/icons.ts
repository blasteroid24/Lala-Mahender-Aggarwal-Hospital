import {
  Award,
  Baby,
  Bone,
  Brain,
  Droplet,
  Eye,
  FileCheck2,
  FlaskConical,
  HandHeart,
  HeartPulse,
  Lightbulb,
  Mail,
  MapPin,
  Microscope,
  Phone,
  Pill,
  Ribbon,
  ScanLine,
  ShieldCheck,
  Siren,
  SprayCan,
  Stethoscope,
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import { ContentIcon, LinkAction } from '@/enums/content'
import type { IconComponent } from '@/types/icons'

/** Icon an editor picks for a speciality, value or quality point. */
export const CONTENT_ICONS: Record<ContentIcon, IconComponent> = {
  [ContentIcon.Award]: Award,
  [ContentIcon.Baby]: Baby,
  [ContentIcon.Bone]: Bone,
  [ContentIcon.Brain]: Brain,
  [ContentIcon.Droplet]: Droplet,
  [ContentIcon.Eye]: Eye,
  [ContentIcon.FileCheck]: FileCheck2,
  [ContentIcon.FlaskConical]: FlaskConical,
  [ContentIcon.HandHeart]: HandHeart,
  [ContentIcon.HeartPulse]: HeartPulse,
  [ContentIcon.Lightbulb]: Lightbulb,
  [ContentIcon.Microscope]: Microscope,
  [ContentIcon.Pill]: Pill,
  [ContentIcon.Ribbon]: Ribbon,
  [ContentIcon.ScanLine]: ScanLine,
  [ContentIcon.ShieldCheck]: ShieldCheck,
  [ContentIcon.Siren]: Siren,
  [ContentIcon.SprayCan]: SprayCan,
  [ContentIcon.Stethoscope]: Stethoscope,
}

/** Icon shown on a button or quick link for each action; internal links have none. */
export const LINK_ACTION_ICONS: Record<LinkAction, IconComponent | null> = {
  [LinkAction.Call]: Phone,
  [LinkAction.Emergency]: Siren,
  [LinkAction.WhatsApp]: FaWhatsapp,
  [LinkAction.Directions]: MapPin,
  [LinkAction.Email]: Mail,
  [LinkAction.InternalLink]: null,
}
