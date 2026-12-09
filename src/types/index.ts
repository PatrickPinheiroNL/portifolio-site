import type { IconName } from '@/components/ui/ToolIcon'

export interface NavItem {
  label: string
  href: string
}

export interface SkillArea {
  name: string
  icon: IconName
  /** Tools and technologies, shown as chips. */
  tools: string[]
  /** One plain sentence about what I do with them. */
  summary: string
}

export interface Credential {
  title: string
  icon: IconName
  detail: string
  /** Optional status, e.g. "Studying". Leave out for completed items. */
  status?: string
}
