---
title: argument-swap
description:
  Swaps two neighboring arguments whose parameters have the same type, as if
  they had been passed in the wrong order. Tests catch these mutants by passing
  two different values.
shortDescription: Swaps two arguments whose parameters have the same type.
example:
  before: 'getProgress(done, total)'
  after: 'getProgress(total, done)'
keywords:
  - mutation testing
  - swapped arguments
  - argument order
  - function call
  - javascript
  - typescript
---

This mutator swaps two neighboring arguments of a call, as if they had been
passed in the wrong order: `getProgress(done, total)` becomes
`getProgress(total, done)`. TypeScript doesn't notice such a mistake when both
parameters have the same type. Tests catch these mutants when they pass two
different values and check the result.

## Changes

| Parameters                    | Code                       | Mutant                     |
| ----------------------------- | -------------------------- | -------------------------- |
| `done: number, total: number` | `getProgress(done, total)` | `getProgress(total, done)` |
| `from: string, to: string`    | `move(file, from, to)`     | `move(file, to, from)`     |
| `red: number, green: number`  | `mix(red, green, blue)`    | `mix(green, red, blue)`    |
| `green: number, blue: number` | `mix(red, green, blue)`    | `mix(red, blue, green)`    |
| `start: Node, end: Node`      | `this.link(start, end)`    | `this.link(end, start)`    |

Both parameters must have the same type annotation, and both must be required or
both optional. Parameters without a type get no mutant, so plain JavaScript gets
none.

Mootant reads the parameters in the same file, so it changes only these calls:

- A function that the file declares with `function` or `const`.
- A method of the same class, called on `this`.

Imported functions, methods of other objects and `new` get no mutant. Neither do
overloaded functions, a `const` with a type of its own, such as
`const format: Formatter = …`, and calls with a spread argument.

## Kill a surviving mutant

Pass two different values, and check the whole result. Take this code:

```ts
interface Job {
  total: number
  done: number
}

function getProgress(done: number, total: number): number {
  return Math.round((done / total) * 100)
}

export function describeJob(job: Job): string {
  return `${getProgress(job.done, job.total)}%`
}
```

A test with a finished job, such as `{ done: 4, total: 4 }`, does not catch
`getProgress(job.done, job.total)` → `getProgress(job.total, job.done)`: both
versions return `100%`. Test a job that is still running:

```ts
it('shows the done part of a job', () => {
  expect(describeJob({ done: 2, total: 3 })).toBe('67%')
})
```

With the mutant, `describeJob({ done: 2, total: 3 })` returns `150%`.

Other cases need these checks:

- `resize(width, height)` → `resize(height, width)`: use an image that is not
  square.
- `move(file, from, to)` → `move(file, to, from)`: check that the file is in the
  new place. If the test mocks the file system, check the order of the paths.
- `mergeTags(post, draft)` → `mergeTags(draft, post)`: when the function returns
  the same result in either order, for example because it sorts the tags, no
  test can catch the mutant. [Ignore it](#configuration).

## Configuration

Turn the mutator off in the [configuration](/guide/configuration#mutators):

```ts
import { defineConfig } from 'mootant'

export default defineConfig({
  mutators: {
    'argument-swap': 'off',
  },
})
```

To ignore the mutants of this mutator on one line, put an ignore comment above
it:

```ts
// mootant-ignore-next-line argument-swap: the result is sorted
let tags = mergeTags(post, draft)
```

In a call on several lines, put the comment above the first of the two
arguments.

This mutator has no options.

## Skipped changes

Mootant leaves out these changes. `npx mootant list src --skipped` shows them
with the category and the rule; [Skipped changes](/mutators#skipped-changes)
explains the categories.

| Reason                                     | Example                                                                                              | Rule                             |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------- | -------------------------------- |
| Swaps code that has a finer mutant inside  | `resize(10, height)` → `resize(height, 10)`                                                          | `solitary`, subsumed             |
| The function does the same in either order | `isSame(left, right)` → `isSame(right, left)` for a function that returns `left === right`           | `symmetric-function`, equivalent |
| May keep a loop running forever            | `next(cursor, step)` → `next(step, cursor)` in `cursor = next(cursor, step)` inside `while (cursor)` | `loop-advance`, timeout          |

The [`coarseMutants`](/guide/configuration#coarsemutants) setting brings back
`solitary`, and [`timeouts`](/guide/configuration#timeouts) brings back
`loop-advance`; `strict` turns on both. `solitary` also comes back when the
mutant inside doesn't run, for example because its mutator is off.

`symmetric-function` stays skipped. It doesn't apply to a public or protected
method, because a subclass may change what the method does. Nor does it apply to
arguments such as `next()` or `count++`, because the swap also changes which of
them runs first.
