---
title: argument-removal
description:
  Removes the last argument of a call when its parameter is optional, as if it
  had been forgotten. Tests catch these mutants by passing a value that differs
  from the default.
shortDescription: Removes the last argument when its parameter is optional.
example:
  before: 'formatPrice(total, currency)'
  after: 'formatPrice(total)'
keywords:
  - mutation testing
  - missing argument
  - optional parameter
  - default parameter
  - function call
  - javascript
  - typescript
---

This mutator removes the last argument of a call when its parameter is optional,
as if it had been forgotten: `formatPrice(total, currency)` becomes
`formatPrice(total)`. The call still runs, but the parameter gets its default or
`undefined`. Tests catch these mutants when they pass a value that differs from
the default, such as `'USD'` where the default is `'EUR'`.

## Changes

A parameter is optional when it has a default value or a `?`:

| Parameter          | Code                           | Mutant               |
| ------------------ | ------------------------------ | -------------------- |
| `currency = 'EUR'` | `formatPrice(total, currency)` | `formatPrice(total)` |
| `page?: number`    | `search(query, page)`          | `search(query)`      |
| `digits = 2`       | `this.#round(sum, digits)`     | `this.#round(sum)`   |

Mootant reads the parameters in the same file, so it changes only these calls:

- A function that the file declares with `function` or `const`.
- A method of the same class, called on `this`.

Imported functions, methods of other objects and `new` get no mutant. Neither do
overloaded functions and a `const` with a type of its own, such as
`const format: Formatter = …`: their types may require the argument.

In `recommended`, Mootant doesn't remove an argument that has a mutant inside:
`search(query, 2)` stays, because [number-literal](/mutators/number-literal)
changes `2`. With [`coarseMutants`](/guide/configuration#coarsemutants), on in
`strict`, Mootant removes such arguments too: `search(query, 2)` →
`search(query)`.

## Kill a surviving mutant

Pass a value that differs from the default, and check what it changes. Take this
code:

```ts
function formatPrice(price: number, currency = 'EUR'): string {
  let options = { style: 'currency', currency } as const
  return new Intl.NumberFormat('en', options).format(price)
}

export function getTotal(order: { total: number; currency?: string }): string {
  return formatPrice(order.total, order.currency)
}
```

A test with an order in euros does not catch
`formatPrice(order.total, order.currency)` → `formatPrice(order.total)`: both
versions return `€12.00`. Test an order in another currency:

```ts
it('shows the total in the currency of the order', () => {
  expect(getTotal({ total: 12, currency: 'USD' })).toBe('$12.00')
})
```

With the mutant, `getTotal({ total: 12, currency: 'USD' })` returns `€12.00`.

Other cases need these checks:

- `load(url, signal)` → `load(url)`: pass an aborted `signal`, and check that
  the call fails.
- `save(order, onSaved)` → `save(order)`: check that `onSaved` was called.
- `clone(value, seen)` → `clone(value)` inside `clone`: pass an object that
  contains itself.

## Configuration

Turn the mutator off in the [configuration](/guide/configuration#mutators):

```ts
import { defineConfig } from 'mootant'

export default defineConfig({
  mutators: {
    'argument-removal': 'off',
  },
})
```

To ignore the mutants of this mutator on one line, put an ignore comment above
it:

```ts
// mootant-ignore-next-line argument-removal: the cache only saves time
let results = search(query, cache)
```

This mutator has no options.

## Skipped changes

Mootant leaves out these changes. `npx mootant list src --skipped` shows them
with the category and the rule; [Skipped changes](/mutators#skipped-changes)
explains the categories.

| Reason                                      | Example                                                                                        | Rule                         |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------- |
| Removes code that has a finer mutant inside | `search(query, 2)` → `search(query)`                                                           | `solitary`, subsumed         |
| Removes a literal equal to the default      | `round(sum, 2)` → `round(sum)` for `digits = 2`                                                | `default-option`, equivalent |
| May keep a loop running forever             | `next(cursor, step)` → `next(cursor)` in `cursor = next(cursor, step)` inside `while (cursor)` | `loop-advance`, timeout      |

The [`coarseMutants`](/guide/configuration#coarsemutants) setting brings back
`solitary`, and [`timeouts`](/guide/configuration#timeouts) brings back
`loop-advance`; `strict` turns on both. `solitary` also comes back when the
mutant inside doesn't run, for example because its mutator is off.

`default-option` stays skipped. It doesn't apply to a public method, because a
subclass may change the default.
