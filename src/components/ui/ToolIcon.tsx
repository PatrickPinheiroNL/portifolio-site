import awsLogo from 'devicon/icons/amazonwebservices/amazonwebservices-original.svg'
import azureLogo from 'devicon/icons/azure/azure-original.svg'
import bashLogo from 'devicon/icons/bash/bash-original.svg'
import dockerLogo from 'devicon/icons/docker/docker-original.svg'
import gitLogo from 'devicon/icons/git/git-original.svg'
import githubLogo from 'devicon/icons/github/github-original.svg'
import actionsLogo from 'devicon/icons/githubactions/githubactions-original.svg'
import linkedinLogo from 'devicon/icons/linkedin/linkedin-original.svg'
import linuxLogo from 'devicon/icons/linux/linux-original.svg'
import pythonLogo from 'devicon/icons/python/python-original.svg'
import terraformLogo from 'devicon/icons/terraform/terraform-original.svg'
import type { ReactElement, SVGProps } from 'react'
import { cn } from '@/lib/utils'

/** Official logos (from the devicon package). */
const logos = {
  aws: awsLogo,
  azure: azureLogo,
  bash: bashLogo,
  docker: dockerLogo,
  git: gitLogo,
  github: githubLogo,
  githubactions: actionsLogo,
  linkedin: linkedinLogo,
  linux: linuxLogo,
  python: pythonLogo,
  terraform: terraformLogo,
} as const

const line = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

/** Drawn icons for topics that have no logo of their own. */
const drawn: Record<string, (props: SVGProps<SVGSVGElement>) => ReactElement> = {
  network: (props) => (
    <svg {...line} {...props}>
      <rect x="9" y="2.5" width="6" height="5" rx="1" />
      <rect x="2.5" y="16.5" width="6" height="5" rx="1" />
      <rect x="15.5" y="16.5" width="6" height="5" rx="1" />
      <path d="M12 7.5v4.5M5.5 16.5V12h13v4.5" />
    </svg>
  ),
  cloud: (props) => (
    <svg {...line} {...props}>
      <path d="M7 18.5h10.5a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.6 9.2 4.65 4.65 0 0 0 7 18.5Z" />
      <path d="M9.5 14.5h5M12 12v5" />
    </svg>
  ),
  degree: (props) => (
    <svg {...line} {...props}>
      <path d="m12 4 10 5-10 5L2 9l10-5Z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" />
    </svg>
  ),
  mail: (props) => (
    <svg {...line} {...props}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
}

export type IconName = keyof typeof logos | 'network' | 'cloud' | 'degree' | 'mail'

interface ToolIconProps {
  name: IconName
  className?: string
}

export function ToolIcon({ name, className }: ToolIconProps) {
  if (name in logos) {
    return (
      <img
        src={logos[name as keyof typeof logos]}
        alt=""
        aria-hidden="true"
        className={cn('object-contain', className)}
      />
    )
  }

  const Drawn = drawn[name]
  return <Drawn aria-hidden="true" className={cn('text-accent', className)} />
}

/** Logo centered in a light-blue square tile. */
export function IconTile({
  name,
  size = 'md',
}: {
  name: IconName
  size?: 'sm' | 'md'
}) {
  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center rounded-md border border-sky-200 bg-sky-100',
        size === 'md' ? 'h-14 w-14' : 'h-10 w-10',
      )}
    >
      <ToolIcon name={name} className={size === 'md' ? 'h-8 w-8' : 'h-5 w-5'} />
    </span>
  )
}
