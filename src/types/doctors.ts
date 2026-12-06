export type Doctor = {
  id: string
  name: string
  role: string
  /** Matches a speciality slug. */
  speciality: string
  experience: number
  qualifications: string
  languages: string[]
  available: string
}

export type DoctorCardProps = { doctor: Doctor; className?: string }
