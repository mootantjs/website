import { fromHtml } from 'hast-util-from-html'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'

import type { HastNode } from './wrap-elements'

let packageRequire = createRequire(import.meta.url)

/**
 * Reads an icon of `@mootant/design`. It comes as a node of the HTML tree and
 * not as raw markup, because MDX cannot handle raw nodes from plugins.
 *
 * @param name - File name of the icon without the extension.
 * @returns Element of the icon.
 */
export function readIcon(name: string): HastNode {
  let markup = readFileSync(
    packageRequire.resolve(`@mootant/design/icons/${name}.svg`),
    'utf8',
  )
  let { children } = fromHtml(markup, { fragment: true, space: 'svg' })
  return children.find(({ type }) => type === 'element') as HastNode
}
