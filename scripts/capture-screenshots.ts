import type { ChildProcessByStdio } from 'node:child_process'
import type { Readable } from 'node:stream'

import { execFileSync, spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

let root = path.join(import.meta.dirname, '..')
let project = path.join(root, 'demo')

/**
 * The pinned Mootant, run on the sample project, so the screenshots show the
 * look and version of the release the site documents.
 */
let cli = path.join(root, 'node_modules', 'mootant', 'bin', 'mootant.js')

let browser = await chromium.launch({ channel: 'chrome' })

try {
  await captureReport()
  await captureUi()
} finally {
  await browser.close()
}

/**
 * Captures a page in both themes to `public`.
 *
 * @param name - Name of the files before the theme.
 * @param url - Address of the page.
 * @param ready - Selector of an element that a ready page has.
 */
async function capture(
  name: string,
  url: string,
  ready: string,
): Promise<void> {
  await Promise.all(
    (['dark', 'light'] as const).map(async colorScheme => {
      let page = await browser.newPage({
        viewport: { height: 760, width: 1200 },
        deviceScaleFactor: 2,
        colorScheme,
      })
      await page.goto(url)
      await page.locator(ready).waitFor()
      await page.evaluate(async () => {
        await document.fonts.ready
      })
      await page.screenshot({
        path: path.join(root, 'public', `${name}-${colorScheme}.webp`),
        animations: 'disabled',
        type: 'webp',
        quality: 82,
      })
    }),
  )
}

/**
 * Captures the files page of the browser UI. The run starts from the page, so
 * the screenshot has its verdicts, and the new pages of the screenshot have no
 * notification about its end. With `CI` set, Mootant opens no browser itself.
 */
async function captureUi(): Promise<void> {
  let server = spawn(process.execPath, [cli, 'run', '--ui'], {
    stdio: ['ignore', 'ignore', 'pipe'],
    env: { ...process.env, CI: 'true' },
    cwd: project,
  })
  try {
    let address = await readAddress(server)
    let enabledRun = '[data-live-run][aria-disabled="false"]'
    let page = await browser.newPage()
    await page.goto(address)
    await page.locator(enabledRun).click()
    await page.getByText('Done: mootant run').waitFor()
    await capture('ui-files', `${address}#/file/src/coupon.ts`, enabledRun)
  } finally {
    server.kill('SIGINT')
  }
}

/**
 * Reads the address of the browser UI from the output of its command.
 *
 * @param server - Process of the command.
 * @returns Address of the page.
 * @throws Error - When the command ends without an address, with what it
 *   printed.
 */
function readAddress(
  server: ChildProcessByStdio<null, null, Readable>,
): Promise<string> {
  return new Promise((resolve, reject) => {
    let output = ''
    server.stderr.setEncoding('utf8').on('data', (text: string) => {
      output += text
      let address = /http:\/\/127\.0\.0\.1:\d+\//u.exec(output)
      if (address) {
        resolve(address[0])
      }
    })
    server.on('close', () => {
      reject(new Error(`mootant run --ui printed no address\n${output}`))
    })
  })
}

/**
 * Captures the overview of the HTML report. The header of the report shows the
 * command as it was run, so the path of the file is relative to the project: an
 * absolute one would put the home directory in the screenshot.
 */
async function captureReport(): Promise<void> {
  let file = '.mootant/report.html'
  execFileSync(process.execPath, [cli, 'run', '--report', file], {
    cwd: project,
  })
  let { href } = pathToFileURL(path.join(project, file))
  await capture('report-overview', href, '#main')
}
