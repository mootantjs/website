import { execFileSync } from 'node:child_process'
import { chromium } from 'playwright-core'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

let root = path.join(import.meta.dirname, '..')
let project = path.join(root, 'demo')

/**
 * Run the pinned Mootant on the sample project, so the screenshots show the
 * look and version of the release the site documents.
 */
execFileSync(
  process.execPath,
  [
    path.join(root, 'node_modules', 'mootant', 'bin', 'mootant.js'),
    'run',
    '--html',
  ],
  { cwd: project },
)

let report = pathToFileURL(path.join(project, '.mootant', 'report.html'))
let browser = await chromium.launch({ channel: 'chrome' })

try {
  await Promise.all(
    (['dark', 'light'] as const).map(async colorScheme => {
      let page = await browser.newPage({
        viewport: { height: 760, width: 1200 },
        deviceScaleFactor: 2,
        colorScheme,
      })
      await page.goto(report.href)
      await page.evaluate(async () => {
        await document.fonts.ready
      })
      await page.screenshot({
        path: path.join(root, 'public', `report-overview-${colorScheme}.webp`),
        animations: 'disabled',
        type: 'webp',
        quality: 82,
      })
    }),
  )
} finally {
  await browser.close()
}
