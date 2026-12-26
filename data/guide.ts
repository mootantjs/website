/**
 * Mutants of the sample shop in `demo`, from `mootant list src` with each
 * preset.
 */
export const PRESET_STATS = [
  { command: 'mootant list src', name: 'recommended', mutants: 101 },
  { command: 'mootant list src --preset strict', name: 'strict', mutants: 143 },
]

/**
 * Screenshot of the demo report on the guide page of the report.
 */
export const REPORT_PREVIEW = {
  description:
    'Overview page of the report of a sample shop: mutation score, mutants in its files and how many of them survived.',
  action: 'View the demo report',
}

/**
 * Screenshot of the browser UI on its guide page.
 */
export const UI_PREVIEW = {
  description:
    'Files page of the browser UI after a run of a sample shop: Run buttons in the header and in the file list, survivors of each file and the code of one file with its mutants in place.',
}
