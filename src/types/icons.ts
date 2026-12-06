import type { ComponentType } from 'react'

/** Any icon component we render (lucide-react or react-icons). */
export type IconComponent = ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean }>
