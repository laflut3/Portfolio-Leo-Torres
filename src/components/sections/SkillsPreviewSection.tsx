import { ArrowUpRight, Code2 } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { ProjectLink } from '@/components/common/ProjectLink'
import { pathFor, useTranslation } from '@/i18n'

export function SkillsPreviewSection() {
  const { locale, copy } = useTranslation()

  return (
    <section
      id="skills-overview"
      className="profile-section profile-section--skills mt-16 max-md:mt-12"
    >
      <div className="grid grid-cols-1 items-end gap-7">
        <div className="max-w-3xl" data-reveal>
          <div className="flex items-center gap-2 text-[var(--portfolio-accent)]">
            <Code2 className="size-4" aria-hidden="true" />
            <p className="m-0 text-xs font-bold tracking-[0.16em] uppercase">
              {copy.skillsPreview.kicker}
            </p>
          </div>
          <h2 className="mt-3 text-[clamp(2rem,3.5vw,3rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-foreground">
            {copy.skillsPreview.title}
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-[var(--portfolio-text-soft)]">
            {copy.skillsPreview.text}
          </p>
        </div>
      </div>
      <div className="mt-10 grid border-y border-[var(--portfolio-line)] md:grid-cols-3 md:divide-x md:divide-[var(--portfolio-line)]">
        {copy.skillsPreview.domains.map((domain, index) => (
          <article
            key={domain.title}
            className="min-w-0 py-5 md:px-5 md:first:pl-0 md:last:pr-0 max-md:border-b max-md:border-[var(--portfolio-line)] max-md:last:border-0"
            data-reveal
          >
            <p className="m-0 font-mono text-xs tabular-nums text-[var(--portfolio-accent)]">
              0{index + 1}
            </p>
            <h3 className="mt-3 mb-0 text-lg font-medium tracking-[-0.025em] text-foreground">
              {domain.title}
            </h3>
            <p className="mt-2 mb-0 text-sm leading-6 text-[var(--portfolio-text-soft)]">
              {domain.items.join(' · ')}
            </p>
            <ProjectLink
              slug={domain.project}
              className="mt-4 inline-flex min-h-10 items-center gap-1.5 border-b border-[var(--portfolio-line)] text-sm font-medium text-foreground no-underline transition-colors hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {domain.proof}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </ProjectLink>
          </article>
        ))}
      </div>
      <Button asChild className="mt-6" data-reveal>
        <Link to={pathFor(locale, 'skills')}>
          <Code2 aria-hidden="true" />
          {copy.skillsPreview.actions.skills}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </Button>
    </section>
  )
}
