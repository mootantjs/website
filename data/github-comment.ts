/**
 * Job summary of `mootant run src/discount.ts src/tax.ts --threshold 80
 * --format github` in the sample shop in `demo`, as a pull request comment
 * shows it: the heading, the command, the counts, then each surviving mutant
 * with its change, its diff and its notes.
 */
export const GITHUB_COMMENT = {
  mutants: [
    {
      notes: [
        'Extend: test/discount.test.ts, test/cart.test.ts',
        'Covering test: test/discount.test.ts:6 "getDiscount > gives members 10% off"',
        'Re-check: mootant run src/discount.ts src/tax.ts --mutant q31p780qv6yk',
      ],
      description: 'comparison-operator (survived)',
      before: 'if (total >= 100 || isMember) {',
      after: 'if (total > 100 || isMember) {',
      change: 'total >= 100 → total > 100',
      location: 'src/discount.ts:2:7',
    },
    {
      notes: [
        'Extend: test/tax.test.ts, test/cart.test.ts',
        // Cspell:disable-next-line
        'Re-check: mootant run src/discount.ts src/tax.ts --mutant mq1nex08dhsm',
      ],
      description: 'number-literal (survived)',
      location: 'src/tax.ts:3:7',
      change: '0.2 → 1.2',
      before: 'FR: 0.2,',
      after: 'FR: 1.2,',
    },
  ],
  counts: [
    { label: 'Killed', value: '15' },
    { label: 'Survived', value: '2' },
    { label: 'Timeout', value: '0' },
    { label: 'No coverage', value: '0' },
    { label: 'Time', value: '2.5s' },
  ],
  command: 'mootant run src/discount.ts src/tax.ts --threshold 80',
  title: 'Mootant: passed, score 88.24%, threshold 80%',
  author: 'github-actions',
}
