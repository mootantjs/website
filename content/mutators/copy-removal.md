---
title: copy-removal
description:
  Removes a defensive copy of an array or an object, as if the code changed its
  input in place. Tests catch these mutants by checking the input after the
  call.
shortDescription: Changes the original array or object instead of a copy.
example:
  before: 'items.toSorted(byPrice)'
  after: 'items.sort(byPrice)'
keywords:
  - mutation testing
  - defensive copy
  - immutability
  - array copy
  - object spread
  - structuredClone
  - javascript
  - typescript
---

This mutator removes a defensive copy, as if the code changed its input in
place: `items.toSorted(byPrice)` becomes `items.sort(byPrice)`. Tests catch
these mutants when they check the input after the call, such as a cart that
keeps its order after the code finds its cheapest item.

## Changes

| Change                             | Code                      | Mutant                            |
| ---------------------------------- | ------------------------- | --------------------------------- |
| Sort the original                  | `items.toSorted(byPrice)` | `items.sort(byPrice)`             |
| Reverse the original               | `names.toReversed()`      | `names.reverse()`                 |
| Change the original array          | `[...items]`              | `items`                           |
| Change the original array          | `Array.from(ids)`         | `ids`                             |
| Change the original value          | `structuredClone(cart)`   | `cart`                            |
| Write the fields into the original | `{ ...cart, coupon }`     | `Object.assign(cart, { coupon })` |

An array copy or a `structuredClone` call gets a mutant only when the code
writes to the copy, as `sorted.sort(byPrice)` does after
`let sorted = [...items]`. Without a write, the original stays the same in both
versions.

Mootant writes `Object.assign` only where `Object` is surely the global, so an
object spread gets no mutant in a Vue, Svelte or Astro component.

## Kill a surviving mutant

Check the input after the call. Take this function:

```ts
interface Item {
  name: string
  price: number
}

let byPrice = (a: Item, b: Item): number => a.price - b.price

export function getCheapest(items: Item[]): Item | undefined {
  return items.toSorted(byPrice)[0]
}
```

A test that checks only the result does not catch `items.toSorted(byPrice)` →
`items.sort(byPrice)`: both versions return the cheapest item. Check the cart
after the call:

```ts
it('leaves the cart in its order', () => {
  let items = [
    { name: 'mug', price: 12 },
    { name: 'tea', price: 5 },
  ]
  getCheapest(items)
  expect(items.map(item => item.name)).toEqual(['mug', 'tea'])
})
```

With the mutant, `getCheapest` sorts the cart itself, and the tea comes first.

Other cases need these checks:

- `[...items]` → `items`: pass a list in an order that the code changes, and
  check the list after the call.
- `{ ...cart, coupon }` → `Object.assign(cart, { coupon })`: check that `cart`
  has no `coupon` after the call.
- `structuredClone(cart)` → `cart`: check the nested values of `cart`, such as
  `cart.items`.

## Configuration

Turn the mutator off in the [configuration](/guide/configuration#mutators):

```ts
import { defineConfig } from 'mootant'

export default defineConfig({
  mutators: {
    'copy-removal': 'off',
  },
})
```

To ignore the mutants of this mutator on one line, put an ignore comment above
it:

```ts
// mootant-ignore-next-line copy-removal: callers never reuse the list
let ranked = scores.toSorted(byScore)
```

This mutator has no options.

## Skipped changes

Mootant leaves out these changes. `npx mootant list src --skipped` shows them
with the category and the rule; [Skipped changes](/mutators#skipped-changes)
explains the categories.

| Reason                                                                                                                                                     | Example                                                            | Rule                     |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------ |
| The original is a new value that nothing else reads                                                                                                        | `[...items.map(item => item.sku)]` → `items.map(item => item.sku)` | `fresh-copy`, equivalent |
| The type of the original rules the change out: a read-only array, an iterator, an object that may be nullish, or a value of another kind, such as a string | `[...tags.values()]` → `tags.values()`                             | `receiver-type`, noise   |

These changes stay skipped.

The removal of the spread, as in `{ ...cart, coupon }` → `{ coupon }`, belongs
to [object-property](/mutators/object-property), and `[...items]` → `[]` to
[array-element](/mutators/array-element).
