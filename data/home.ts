import IconGitPullRequest from '@mootant/design/icons/git-pull-request.svg'
import IconFilter from '@mootant/design/icons/filter.svg'
import IconShield from '@mootant/design/icons/shield.svg'
import IconPuzzle from '@mootant/design/icons/puzzle.svg'
import IconHook from '@mootant/design/icons/hook.svg'
import IconBolt from '@mootant/design/icons/bolt.svg'

import { INSTALL_COMMAND, SKILL_COMMAND } from './commands'
import { NON_BREAKING_SPACE } from './non-breaking-space'
import { RUNNERS } from './requirements'

/**
 * Text of the first screen of the home page.
 */
export const HERO = {
  description:
    'Mootant makes small changes to your code and checks whether your tests catch them. Every change that slips through is a missing case or a weak assertion. Fix them yourself or hand them to your AI agent.',
  slogan: `Mutation testing for JavaScript and${NON_BREAKING_SPACE}TypeScript`,
  title: 'Your tests pass. But do they work?',
  install: INSTALL_COMMAND,
}

/**
 * Code coverage and mutation testing of the example project side by side.
 */
export const COVERAGE = {
  coverage: {
    /**
     * Files of `vitest run --coverage` on the example project. Each of them is
     * fully covered, so every metric shows 100%. The functions column is left
     * out to keep the table narrow on phones.
     */
    files: ['cart.ts', 'discount.ts', 'shipping.ts'],
    caption: 'Every statement, branch and line ran.',
    metrics: ['Stmts', 'Branch', 'Lines'],
    command: 'vitest run --coverage',

    /**
     * The file where the mutant survived, highlighted in the table.
     */
    survived: 'discount.ts',
    label: 'Code coverage',
    value: '100%',
  },
  mutation: {
    verdict:
      'No test checks an order of exactly 100, so all 11 tests still pass.',
    before: 'if (total >= 100 || isMember) {',
    after: 'if (total > 100 || isMember) {',
    command: 'mootant run src',
    label: 'Mutation testing',
    caption: 'of 26 mutants',
    file: 'src/discount.ts',
    score: 'score 96.15%',
    value: '1 survived',
    location: ':2:7',
  },
  lead: {
    text: "It can't tell whether any test would notice them change.",
    muted: 'Coverage shows which lines ran.',
  },
  title: 'Coverage lies',
}

/**
 * Reasons to use Mootant, as cards under a lead.
 */
export const WHY = {
  cards: [
    {
      description:
        'Mootant skips duplicate, likely equivalent, and likely hanging mutants, so you spend less time investigating false alarms.',
      title: 'Less noise',
      icon: IconFilter,
    },
    {
      description:
        'Mootant mutates numbers, return values, await expressions and operators to expose changes your tests miss.',
      title: 'Finds hidden gaps',
      icon: IconHook,
    },
    {
      description:
        "Mootant caches results and tracks their dependencies. Mutants unaffected by your changes don't need to run again.",
      title: 'Fast reruns',
      icon: IconBolt,
    },
    {
      description:
        'Focus a run on changes in a pull request, and fail CI when the mutation score falls below your threshold.',
      icon: IconGitPullRequest,
      title: 'Ready for CI',
    },
    {
      description:
        'Every survivor shows the code change and a suggested test file to improve. Uncovered mutants are reported separately.',
      title: 'Actionable reports',
      icon: IconShield,
    },
    {
      description:
        'Use your existing Vitest, Jest, Mocha, Node Test or Bun setup. JavaScript and TypeScript work with all five, Vue and Svelte with Vitest and Bun.',
      title: 'Fits your stack',
      icon: IconPuzzle,
    },
  ],
  lead: {
    muted: 'Mutation testing is often slow, noisy, and hard to act on.',
    text: 'Mootant was built to fix all three.',
  },
  title: 'Why Mootant',
}

/**
 * Steps of a run, in order.
 */
export const HOW_IT_WORKS = {
  steps: [
    {
      description:
        'Mootant prepares small changes to operators, values and statements in memory. It does not rewrite your source files to apply them.',
      title: 'Prepare changes in memory',
      label: '01 · Instrument',
    },
    {
      description:
        'Mootant first runs your tests without mutations to find which files reach each change. It then tests each mutant with those files and stops once a test detects it.',
      title: 'Test each change',
      label: '02 · Run',
    },
    {
      description:
        'Each survivor includes a diff and a re-check command. If the change affects valid inputs, add a test yourself or ask the agent skill to help.',
      title: 'Review survivors and add tests',
      label: '03 · Fix',
    },
  ],
  title: 'How it works',
}

/**
 * The agent skill that comes with Mootant.
 */
export const SKILL = {
  paragraphs: [
    'The skill reads the report, writes the missing tests and asks Mootant to confirm each kill. You review the new tests.',
    'Ask your agent to investigate one survivor, check a source file, or look for test gaps in a pull request.',
  ],
  title: 'Ships with an agent skill',
  install: SKILL_COMMAND,
}

/**
 * What Mootant works with, and the demo report and the plugins next to it.
 */
export const COMPATIBILITY = {
  /**
   * Plugins, without names, since their overview lists them.
   */
  plugins: {
    text: 'Add mutators made for your libraries and find test gaps the built-in ones miss.',
    title: 'Extend with plugins',
    action: 'Browse Plugins',
  },
  /**
   * Demo report, with how to get one like it. Backticks mark code.
   */
  demo: {
    text: 'Add `--report mootant.html` to a run to get a report like this.',
    title: 'See what survives',
    action: 'View Demo',
  },
  /**
   * Extensions of the files Mootant mutates: JavaScript, then TypeScript in the
   * same order, then Vue and Svelte components.
   */
  extensions: [
    '.js',
    '.mjs',
    '.cjs',
    '.jsx',
    '.ts',
    '.mts',
    '.cts',
    '.tsx',
    '.vue',
    '.svelte',
  ],
  title: 'Works with your stack',
  runners: RUNNERS,
}
