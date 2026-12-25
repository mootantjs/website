import { peerDependencies, engines } from 'mootant/package.json'
import IconHexagon from '@mootant/design/icons/hexagon.svg'
import IconNodejs from '@mootant/design/icons/nodejs.svg'
import IconVitest from '@mootant/design/icons/vitest.svg'
import IconMocha from '@mootant/design/icons/mocha.svg'
import IconJest from '@mootant/design/icons/jest.svg'
import IconBun from '@mootant/design/icons/bun.svg'

/**
 * Node.js, which Mootant runs on. It takes its versions from `engines` in
 * `package.json`.
 */
export const NODE_JS = {
  href: 'https://nodejs.org',
  text: engines.node,
  icon: IconHexagon,
  title: 'Node.js',
}

/**
 * Test runners that Mootant works with. Each takes its versions from
 * `package.json`: the peer range of its package, and for Node Test the versions
 * of Node.js. Bun is no package of a project, so its version stands here.
 */
export const RUNNERS = [
  {
    text: peerDependencies.vitest,
    href: 'https://vitest.dev',
    icon: IconVitest,
    title: 'Vitest',
  },
  {
    text: peerDependencies.jest,
    href: 'https://jestjs.io',
    icon: IconJest,
    title: 'Jest',
  },
  {
    text: peerDependencies.mocha,
    href: 'https://mochajs.org',
    icon: IconMocha,
    title: 'Mocha',
  },
  {
    href: 'https://nodejs.org/api/test.html',
    text: engines.node,
    title: 'Node Test',
    icon: IconNodejs,
  },
  {
    href: 'https://bun.com/docs/test',
    text: '>=1.5.0',
    icon: IconBun,
    title: 'Bun',
  },
]
