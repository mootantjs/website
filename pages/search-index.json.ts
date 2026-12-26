import type { SearchDocument, SearchSection } from '@mootant/design'
import type { CollectionEntry } from 'astro:content'
import type { APIRoute } from 'astro'

import { getCollection, render } from 'astro:content'
import { getSearchDocuments } from '@mootant/design'

import { frontmatter as contributingPage } from '../content/community/contributing.md'
import { frontmatter as changelogPage } from '../content/community/changelog.md'
import { frontmatter as brandingPage } from '../content/community/branding.mdx'
import { frontmatter as agentSkillPage } from '../content/agent-skill.mdx'
import { frontmatter as communityPage } from '../content/community.mdx'
import { frontmatter as advancedPage } from '../content/advanced.mdx'
import { frontmatter as mutatorsPage } from '../content/mutators.mdx'
import { frontmatter as reportsPage } from '../content/reports.mdx'
import { communityPages } from '../utils/community-pages'
import { pages } from '../utils/pages'

/**
 * Builds the index that the docs search loads: every section of every page of
 * the sidebar, as the `rehypeSearchSections` plugin splits them.
 *
 * @returns JSON array of search documents.
 */
export const GET: APIRoute = async () => {
  let guides = await getCollection('guide')
  let reports = await getCollection('reports')
  let mutators = await getCollection('mutators')
  let advanced = await getCollection('advanced')
  let documents = await Promise.all([
    ...guides.map(guide => getEntryDocuments(guide, `/guide/${guide.id}`)),
    ...reports.map(page => getEntryDocuments(page, `/reports/${page.id}`)),
    ...mutators.map(mutator =>
      getEntryDocuments(mutator, `/mutators/${mutator.id}`),
    ),
    ...advanced.map(page => getEntryDocuments(page, `/advanced/${page.id}`)),
  ])
  return Response.json([
    ...documents.flat(),
    ...getPageDocuments(mutatorsPage, '/mutators'),
    ...getPageDocuments(reportsPage, '/reports'),
    ...getPageDocuments(agentSkillPage, '/agent-skill'),
    ...getPageDocuments(advancedPage, '/advanced'),
    ...getPageDocuments(communityPage, '/community'),
    ...getSearchDocuments(
      brandingPage['searchSections'] as SearchSection[],
      communityPages.branding.url,
      ['Community', communityPages.branding.title],
    ),
    ...getSearchDocuments(
      contributingPage['searchSections'] as SearchSection[],
      communityPages.contributing.url,
      ['Community', communityPages.contributing.title],
    ),
    ...getSearchDocuments(
      changelogPage['searchSections'] as SearchSection[],
      communityPages.changelog.url,
      ['Community', communityPages.changelog.title],
    ),
  ])
}

/**
 * Turns the sections of a guide, report, mutator or Advanced page into search
 * documents.
 *
 * @param entry - Guide, report, mutator or Advanced page.
 * @param url - Address of the page.
 * @returns Search documents of the page, in its order.
 */
async function getEntryDocuments(
  entry:
    | CollectionEntry<'advanced'>
    | CollectionEntry<'mutators'>
    | CollectionEntry<'reports'>
    | CollectionEntry<'guide'>,
  url: string,
): Promise<SearchDocument[]> {
  let { remarkPluginFrontmatter } = await render(entry)
  let group = pages.find(({ links }) => links.some(link => link.href === url))
  return getSearchDocuments(
    remarkPluginFrontmatter['searchSections'] as SearchSection[],
    url,
    group ? [group.title, entry.data.title] : [entry.data.title],
  )
}

/**
 * Turns the sections of a page whose MDX file is not in a collection into
 * search documents under the title of the page.
 *
 * @param frontmatter - Data at the top of the MDX file with the sections that
 *   the `rehypeSearchSections` plugin adds.
 * @param url - Address of the page.
 * @returns Search documents of the page, in its order.
 */
function getPageDocuments(
  frontmatter: Record<string, unknown>,
  url: string,
): SearchDocument[] {
  return getSearchDocuments(
    frontmatter['searchSections'] as SearchSection[],
    url,
    [String(frontmatter['title'])],
  )
}
