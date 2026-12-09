import { Container } from '@/components/ui/Container'
import { ToolIcon } from '@/components/ui/ToolIcon'
import { profile, toolbox } from '@/data/profile'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-sky-200 bg-sky-100">
      <Container>
        <div className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-white px-3 py-1 text-[14px] text-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {profile.availability}
            </p>

            <h1
              id="hero-title"
              className="mt-6 max-w-[20ch] text-[2.3rem] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[3.1rem]"
            >
              I build and look after the infrastructure that software runs on.
            </h1>

            <p className="mt-6 max-w-prose text-lg leading-[1.6] text-muted">
              Computer engineer focused on DevOps and cloud: Linux servers,
              networks, AWS and Azure, infrastructure as code with Terraform and
              CI/CD pipelines. Currently studying for Microsoft Azure
              Fundamentals (AZ-900).
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary">
                Get in touch
              </a>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer noopener" className="btn-secondary">
                <ToolIcon name="github" className="h-5 w-5" />
                GitHub
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer noopener" className="btn-secondary">
                <ToolIcon name="linkedin" className="h-5 w-5" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="card p-6 sm:p-8">
            <h2 className="text-[15px] font-semibold">Tools I work with</h2>
            <ul className="mt-5 grid grid-cols-3 gap-3">
              {toolbox.map((tool) => (
                <li
                  key={tool.name}
                  className="flex flex-col items-center gap-2.5 rounded-md border border-sky-200 bg-sky-50 px-2 py-4 text-center"
                >
                  <ToolIcon name={tool.icon} className="h-10 w-10" />
                  <span className="text-[13px] leading-tight text-muted">{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
