import IconCalendar from '@mootant/design/icons/calendar.svg'
import IconReact from '@mootant/design/icons/react.svg'
import IconZod from '@mootant/design/icons/zod.svg'

/**
 * Official plugins that the plugins overview shows. Each has a site of its own
 * with a page for every mutator.
 */
export const PLUGINS = [
  {
    description: 'Mutators for hooks, state, context, event handlers and JSX.',
    github: 'https://github.com/mootantjs/plugin-react',
    site: 'https://react.mootant.org',
    package: '@mootant/plugin-react',
    icon: IconReact,
    title: 'React',
  },
  {
    description: 'Mutators for dates, time zones and date libraries.',
    github: 'https://github.com/mootantjs/plugin-date',
    site: 'https://date.mootant.org',
    package: '@mootant/plugin-date',
    icon: IconCalendar,
    title: 'Date',
  },
  {
    description: 'Mutators for the checks, defaults and keys of schemas.',
    github: 'https://github.com/mootantjs/plugin-zod',
    site: 'https://zod.mootant.org',
    package: '@mootant/plugin-zod',
    icon: IconZod,
    title: 'Zod',
  },
]
