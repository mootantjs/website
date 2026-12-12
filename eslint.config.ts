import type { Linter } from 'eslint'

import eslintConfig from '@azat-io/eslint-config'
import { globalIgnores } from 'eslint/config'

let config = await eslintConfig({
  perfectionist: true,
  typescript: true,
  astro: true,
  node: true,
})

export default [
  globalIgnores(['demo/'], 'website/demo'),
  ...config,
] satisfies Linter.Config[]
