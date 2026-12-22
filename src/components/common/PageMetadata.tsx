import { useEffect } from 'react'
import { locales, pathFor, type Locale, type PageKey } from '@/i18n'

const siteUrl = 'https://leo-torres.dev'

type PageMetadataProps = {
  title: string
  description: string
  locale: Locale
  page: PageKey
  slug?: string
  noindex?: boolean
}

export function PageMetadata({
  title,
  description,
  locale,
  page,
  slug,
  noindex = false,
}: PageMetadataProps) {
  useEffect(() => {
    const path = (language: Locale) =>
      `${pathFor(language, page)}${slug ? `/${slug}` : ''}`
    const canonical = `${siteUrl}${path(locale)}`
    document.title = title
    const values: Record<string, string> = {
      'meta[name="description"]': description,
      'meta[property="og:title"]': title,
      'meta[property="og:description"]': description,
      'meta[property="og:url"]': canonical,
      'meta[property="og:locale"]': locale.replace('-', '_'),
      'meta[property="og:locale:alternate"]':
        locale === 'fr-fr' ? 'en_US' : 'fr_FR',
      'meta[property="og:image"]': `${siteUrl}/brand/lt-social.png`,
      'meta[property="og:image:alt"]':
        locale === 'fr-fr'
          ? 'Monogramme LT blanc sur fond graphite'
          : 'White LT monogram on a graphite background',
      'meta[name="twitter:image"]': `${siteUrl}/brand/lt-social.png`,
      'meta[name="twitter:title"]': title,
      'meta[name="twitter:description"]': description,
      'meta[name="robots"]': noindex ? 'noindex, follow' : 'index, follow',
    }
    for (const [selector, value] of Object.entries(values)) {
      document.querySelector(selector)?.setAttribute('content', value)
    }
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', canonical)
    const links = [
      ...locales.map((language) => ({
        language: language.slice(0, 2),
        href: `${siteUrl}${path(language)}`,
      })),
      { language: 'x-default', href: `${siteUrl}${path('fr-fr')}` },
    ].map(({ language, href }) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = language
      link.href = href
      document.head.append(link)
      return link
    })
    return () => links.forEach((link) => link.remove())
  }, [title, description, locale, page, slug, noindex])
  return null
}
