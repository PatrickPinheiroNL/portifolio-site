import { Container } from '@/components/ui/Container'
import { profile } from '@/data/profile'

export function Footer() {
  return (
    <footer className="border-t border-sky-200 bg-white/70">
      <Container>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 py-7 text-[14px] text-muted">
          <p>
            © {profile.year} {profile.fullName}
          </p>
          <a href="#top" className="focus-ring rounded-sm hover:text-accent">
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  )
}
