import { Container } from '@/components/ui/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { IconTile, type IconName } from '@/components/ui/ToolIcon'
import { profile } from '@/data/profile'
import { ContactForm } from './ContactForm'

const links: { icon: IconName; label: string; value: string; href: string; external: boolean }[] = [
  { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}`, external: false },
  { icon: 'linkedin', label: 'LinkedIn', value: profile.linkedinHandle, href: profile.linkedinUrl, external: true },
  { icon: 'github', label: 'GitHub', value: profile.githubHandle, href: profile.githubUrl, external: true },
]

export function Contact() {
  return (
    <section aria-labelledby="contact" id="contact-section" className="py-16 sm:py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionHeader id="contact" title="Contact">
              Have a DevOps or cloud role, or want to talk about infrastructure?
              Send a message here or reach me directly. I usually reply within a
              couple of days.
            </SectionHeader>

            <ul className="mt-8 space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                    className="focus-ring group flex items-center gap-4 rounded-md"
                  >
                    <IconTile name={link.icon} size="sm" />
                    <span className="leading-tight">
                      <span className="block text-[13px] text-muted">{link.label}</span>
                      <span className="block text-accent underline decoration-transparent underline-offset-[3px] transition-colors group-hover:decoration-accent/60">
                        {link.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  )
}
