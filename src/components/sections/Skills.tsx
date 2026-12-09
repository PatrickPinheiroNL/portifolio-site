import { Container } from '@/components/ui/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { IconTile } from '@/components/ui/ToolIcon'
import { skillAreas } from '@/data/skills'

export function Skills() {
  return (
    <section
      aria-labelledby="skills"
      className="border-y border-sky-200 bg-sky-100 py-16 sm:py-20"
    >
      <Container>
        <SectionHeader id="skills" title="Skills">
          What I work with, from the operating system up to the cloud.
        </SectionHeader>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {skillAreas.map((area) => (
            <li key={area.name} className="card flex flex-col p-6">
              <div className="flex items-center gap-4">
                <IconTile name={area.icon} />
                <h3 className="text-lg font-semibold">{area.name}</h3>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-muted">{area.summary}</p>

              <ul className="mt-5 flex flex-wrap gap-2 pt-1">
                {area.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded border border-sky-200 bg-sky-50 px-2.5 py-1 text-[13px] text-ink"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
