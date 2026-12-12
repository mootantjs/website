import mootant from 'mootant/package.json' with { type: 'json' }
import { writeFile } from 'node:fs/promises'
import path from 'node:path'

let directory = path.join(import.meta.dirname, '..', 'content', 'community')

/**
 * Download the changelog and the contributing guide from the tag of the
 * installed Mootant, so the Community pages match the version the site pins.
 * Nothing is written until both files arrive.
 */
let files = await Promise.all(
  ['changelog.md', 'contributing.md'].map(async name => {
    let url = `https://raw.githubusercontent.com/mootantjs/mootant/refs/tags/v${mootant.version}/${name}`
    let response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Cannot download ${url}: status ${response.status}`)
    }
    return { text: await response.text(), name }
  }),
)

await Promise.all(
  files.map(({ text, name }) => writeFile(path.join(directory, name), text)),
)
