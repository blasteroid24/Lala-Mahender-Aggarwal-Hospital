import { SeedImage } from '@/enums/seed'

export const SEED_IMAGE_DIR = 'seed/images'

export const SEED_IMAGE_ALT: Record<SeedImage, string> = {
  [SeedImage.Banner]: 'A doctor in a warm conversation with a mother and her young daughter',
  [SeedImage.Technology]: 'A technologist preparing a patient scan beside a 3T MRI machine',
  [SeedImage.Friendly]: 'A doctor smiling with a young girl and her mother in a clinic',
  [SeedImage.CriticalCare]: 'Our critical care unit',
  [SeedImage.Cardiology]: 'A cardiologist explaining a scan to a patient',
  [SeedImage.RoboticSurgery]: 'Surgeons operating with a robotic surgical system',
  [SeedImage.CommandCentre]: 'Clinicians at their workstations in the digital command centre',
  [SeedImage.Trauma]: 'An emergency team treating a patient in the trauma bay',
}
