import type { Credential, NavItem } from '@/types'
import type { IconName } from '@/components/ui/ToolIcon'

export const profile = {
  fullName: 'Patrick Freitas Pinheiro',
  role: 'DevOps & Cloud',
  email: 'patrick.99pinheiro@gmail.com',
  githubUrl: 'https://github.com/PatrickPinheiroNL',
  githubHandle: 'PatrickPinheiroNL',
  linkedinUrl: 'https://www.linkedin.com/in/patrick-freitas-pinheiro/',
  linkedinHandle: 'patrick-freitas-pinheiro',
  availability: 'Open to DevOps, cloud and infrastructure roles.',
  year: 2026,
} as const

/**
 * Contact form delivery (Web3Forms).
 *
 * Get a key at https://web3forms.com — enter `profile.email`, and the access
 * key arrives by email in seconds. No account needed.
 *
 * The key is public and write-only: it can only send mail to the address it was
 * created for, so it is safe to commit and to ship in the JS bundle. Leaving it
 * empty makes the form fall back to opening the visitor's email client.
 */
export const contactForm: { accessKey: string } = {
  accessKey: 'dc7b49a0-cb8b-433c-80a3-de09ca20f9a5',
}

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

/** Logos shown in the hero toolbox panel. */
export const toolbox: { name: string; icon: IconName }[] = [
  { name: 'Linux', icon: 'linux' },
  { name: 'Bash', icon: 'bash' },
  { name: 'Python', icon: 'python' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Terraform', icon: 'terraform' },
  { name: 'GitHub Actions', icon: 'githubactions' },
  { name: 'AWS', icon: 'aws' },
  { name: 'Azure', icon: 'azure' },
  { name: 'Git', icon: 'git' },
]

export const aboutParagraphs = [
  "I'm a computer engineer focused on DevOps and cloud infrastructure. What interests me most is everything that happens after code is written: how it gets built, tested, shipped and kept running on real servers.",
  'Most of my time goes into the layer underneath applications. I run Linux machines, read network traffic until it makes sense, write Terraform to stand up environments on AWS and Azure, package services with Docker and wire it all together with CI/CD pipelines. When something needs doing more than twice, I script it in Python or Bash.',
  'I care about infrastructure that is boring in the best way: reproducible, written down in code, and easy for the next person to understand.',
]

export const education: Credential = {
  title: "Bachelor's degree in Computer Engineering",
  icon: 'degree',
  detail: 'Operating systems, computer networks, digital systems and software engineering.',
}

export const certifications: Credential[] = [
  {
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    icon: 'azure',
    detail: 'Cloud concepts, core Azure services, identity, governance and cost management.',
    status: 'Studying',
  },
]
