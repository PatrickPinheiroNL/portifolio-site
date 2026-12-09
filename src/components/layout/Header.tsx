import { Container } from '@/components/ui/Container'
import { navItems, profile } from '@/data/profile'

export function Header() {
  return (
    <header className="border-b border-sky-200 bg-white/70">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
          <a href="#top" className="focus-ring flex items-center gap-3 rounded-sm">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-md bg-accent text-[15px] font-semibold text-white"
              aria-hidden="true"
            >
              PP
            </span>
            <span className="leading-tight">
              <span className="block font-semibold">{profile.fullName}</span>
              <span className="block text-[13px] text-muted">{profile.role}</span>
            </span>
          </a>

          <nav aria-label="Main">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-1 text-[15px]">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="focus-ring rounded-sm text-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  )
}
