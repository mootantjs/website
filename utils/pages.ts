import { getCollection } from 'astro:content'

import { communityPages } from './community-pages'

interface Section {
  links: Page[]
  title: string
  href?: string
}

interface Page {
  title: string
  href: string
}

let mutators = await getCollection('mutators')

/**
 * Sections of the docs sidebar in reading order. A section with a URL has a
 * page of its own, which comes before its links, or opens its first link when
 * the URL is that link's. Previous and next page links follow the same order.
 */
export let pages: Section[] = [
  {
    links: [
      {
        href: '/guide/introduction',
        title: 'Introduction',
      },
      {
        href: '/guide/getting-started',
        title: 'Getting started',
      },
      {
        title: 'CLI reference',
        href: '/guide/cli',
      },
      {
        href: '/guide/configuration',
        title: 'Configuration',
      },
      {
        href: '/guide/compatibility',
        title: 'Compatibility',
      },
      {
        title: 'Browser UI',
        href: '/guide/ui',
      },
    ],
    href: '/guide/introduction',
    title: 'Guide',
  },
  {
    links: mutators
      .map(({ data: { title }, id }) => ({ href: `/mutators/${id}`, title }))
      .toSorted(({ title: a }, { title: b }) => a.localeCompare(b)),
    title: 'Mutators',
    href: '/mutators',
  },
  {
    links: [
      {
        href: '/plugins/overview',
        title: 'Overview',
      },
      {
        href: '/plugins/write-a-plugin',
        title: 'Write a plugin',
      },
      {
        href: '/plugins/custom-mutators',
        title: 'Custom mutators',
      },
    ],
    href: '/plugins/overview',
    title: 'Plugins',
  },
  {
    links: [
      {
        href: '/reports/html',
        title: 'HTML report',
      },
      {
        href: '/reports/json',
        title: 'JSON report',
      },
      {
        href: '/reports/agent',
        title: 'Agent report',
      },
      {
        href: '/reports/github',
        title: 'GitHub report',
      },
      {
        href: '/reports/diagnostics',
        title: 'Diagnostics',
      },
    ],
    title: 'Reports',
    href: '/reports',
  },
  {
    title: 'Agent skill',
    href: '/agent-skill',
    links: [],
  },
  {
    links: [
      communityPages.branding,
      communityPages.contributing,
      communityPages.changelog,
    ].map(({ title, url }) => ({ href: url, title })),
    title: 'Community',
    href: '/community',
  },
]

/**
 * Returns the URL of a page as the sidebar lists it, without the `.html`
 * extension that pages get in the build.
 *
 * @param pathname - Path of the current page, such as
 *   `/guide/getting-started.html` in the build.
 * @returns URL as the sidebar lists it.
 */
export function getPageUrl(pathname: string): string {
  return pathname.replace(/\.html$/u, '')
}
