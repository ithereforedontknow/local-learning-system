import { BookOpen, Calculator, FlaskConical, Globe, HeartPulse, Landmark, Laptop, Scale, Wallet, type LucideIcon } from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  BookOpen,
  Calculator,
  FlaskConical,
  Globe,
  HeartPulse,
  Landmark,
  Laptop,
  Scale,
  Wallet,
}

export function subjectIcon(name: string): LucideIcon {
  return ICONS[name] ?? BookOpen
}
