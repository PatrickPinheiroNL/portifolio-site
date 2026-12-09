import { Container } from '@/components/ui/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { IconTile } from '@/components/ui/ToolIcon'
import { aboutParagraphs, certifications, education } from '@/data/profile'
import type { Credential } from '@/types'

export function About() {
  return (
    <section aria-labelledby="about" className="scroll-mt-6 py-16 sm:py-20" id="about-section">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeader id="about" title="About" />
            <div className="mt-6 max-w-prose space-y-5">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-[15px] font-semibold text-muted">Education</h3>
              <CredentialCard item={education} />
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-muted">Certification</h3>
              {certifications.map((item) => (
                <CredentialCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function CredentialCard({ item }: { item: Credential }) {
  return (
    <div className="card mt-3 flex gap-4 p-5">
      <IconTile name={item.icon} />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="font-semibold leading-snug">{item.title}</p>
          {item.status ? (
            <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[13px] font-medium text-accent">
              {item.status}
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-[15px] text-muted">{item.detail}</p>
      </div>
    </div>
  )
}
