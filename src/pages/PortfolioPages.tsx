import { useEffect } from 'react'
import { useLocation } from '@tanstack/react-router'
import { ContactSection } from '@/components/sections/ContactSection'
import { EducationSection } from '@/components/sections/EducationSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { LegalSection } from '@/components/sections/LegalSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { ProjectDetailSection } from '@/components/sections/ProjectDetailSection'
import { InterestsSection } from '@/components/sections/SignalSection'
import { SkillsPreviewSection } from '@/components/sections/SkillsPreviewSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { type PageKey, useTranslation } from '@/i18n'
import { PageMetadata } from '@/components/common/PageMetadata'

function LocalizedMetadata({ page }: { page: PageKey }) {
  const { locale, copy } = useTranslation()
  const [title, description] = copy.metadata[page]
  return (
    <PageMetadata
      title={title}
      description={description}
      locale={locale}
      page={page}
    />
  )
}

export function ProfilePage() {
  return (
    <>
      <LocalizedMetadata page="profile" />
      <HeroSection />
      <SkillsPreviewSection />
      <EducationSection />
      <InterestsSection />
    </>
  )
}

export function SkillsPage() {
  return (
    <>
      <LocalizedMetadata page="skills" />
      <SkillsSection />
    </>
  )
}

export function ProjectsPage() {
  return (
    <>
      <LocalizedMetadata page="projects" />
      <ProjectsSection />
    </>
  )
}

function ProjectDetailMetadata({
  title,
  description,
  technologies,
  githubUrl,
}: {
  title: string
  description: string
  technologies: string
  githubUrl?: string
}) {
  const location = useLocation()

  useEffect(() => {
    const canonical = `https://leo-torres.dev${location.pathname}`
    const technologyList = technologies
      .split('|')
      .filter((technology) => technology.length > 0)
    const structuredData = document.createElement('script')
    structuredData.type = 'application/ld+json'
    structuredData.dataset.projectMetadata = 'true'
    structuredData.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: title,
      description,
      url: canonical,
      ...(githubUrl ? { codeRepository: githubUrl } : {}),
      ...(technologyList.length > 0
        ? { programmingLanguage: technologyList }
        : {}),
    })
    document.head.append(structuredData)
    return () => structuredData.remove()
  }, [description, githubUrl, location.pathname, technologies, title])

  return null
}

export function ProjectDetailPage() {
  const { locale, copy } = useTranslation()
  const location = useLocation()
  const slug = location.pathname.split('/').filter(Boolean).at(-1)
  const project = copy.projects.entries.find((entry) => entry.slug === slug)

  return (
    <>
      <PageMetadata
        title={`${project?.title ?? copy.projects.labels.unknown} | Portfolio Léo Torres`}
        description={project?.text ?? copy.projects.labels.unknown}
        locale={locale}
        page="projects"
        slug={slug}
        noindex={!project}
      />
      {project && (
        <ProjectDetailMetadata
          title={project?.title ?? copy.projects.labels.unknown}
          description={project?.text ?? copy.projects.labels.unknown}
          technologies={
            project
              ? [...new Set([...project.languages, ...project.stack])].join('|')
              : ''
          }
          githubUrl={project.githubUrl}
        />
      )}
      <ProjectDetailSection />
    </>
  )
}

export function ExperiencePage() {
  return (
    <>
      <LocalizedMetadata page="experience" />
      <ExperienceSection />
    </>
  )
}

export function ContactPage() {
  return (
    <>
      <LocalizedMetadata page="contact" />
      <ContactSection />
    </>
  )
}

export function LegalPage() {
  return (
    <>
      <LocalizedMetadata page="legal" />
      <LegalSection />
    </>
  )
}

export function NoticePage() {
  return (
    <>
      <LocalizedMetadata page="notice" />
      <LegalSection notice />
    </>
  )
}
