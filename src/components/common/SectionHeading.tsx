type SectionHeadingProps = {
  kicker: string
  title: string
  level?: 'h1' | 'h2'
  reveal?: boolean
}

export function SectionHeading({
  kicker,
  title,
  level = 'h2',
  reveal = true,
}: SectionHeadingProps) {
  const Heading = level
  return (
    <div className="mb-6" data-reveal={reveal || undefined}>
      <div className="flex items-center gap-2 text-[var(--portfolio-text-soft)]">
        <p className="m-0 text-sm font-medium">{kicker}</p>
      </div>
      <Heading className="mt-2 text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-foreground">
        {title}
      </Heading>
    </div>
  )
}
