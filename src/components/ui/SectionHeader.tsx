import type { ReactNode } from 'react'

interface SectionHeaderProps {
  id: string
  title: string
  children?: ReactNode
}

export function SectionHeader({ id, title, children }: SectionHeaderProps) {
  return (
    <div className="max-w-prose">
      <h2
        id={id}
        className="scroll-mt-8 text-[1.9rem] font-semibold leading-tight tracking-[-0.01em] sm:text-[2.2rem]"
      >
        {title}
      </h2>
      {children ? <p className="mt-3 text-muted">{children}</p> : null}
    </div>
  )
}
