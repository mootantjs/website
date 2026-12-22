---
title: jsx-element
description:
  Clears a JSX attribute that names, links or turns off an element, removes a
  role, a spread or a caption, and renders null in place of a value. Tests catch
  these mutants by checking the name, role and state of the element and the text
  it shows.
shortDescription: Clears what a JSX element shows or how it behaves.
example:
  before: 'disabled={adding}'
  after: 'disabled={false}'
keywords:
  - mutation testing
  - jsx
  - react
  - accessibility
  - aria attributes
  - testing library
  - javascript
  - typescript
---

This mutator changes what a JSX element shows or how it behaves, as if a prop
got lost on its way to the element: `disabled={adding}` becomes
`disabled={false}`. Tests catch these mutants when they check the element as a
user finds it: its name, role and state and the text it shows, such as a button
that ignores clicks while it adds a product.

## Changes

Each attribute, spread and caption gets its own mutant:

| Change                             | Code                           | Mutant                       |
| ---------------------------------- | ------------------------------ | ---------------------------- |
| Clear a name, a label or an id     | `alt={product.name}`           | `alt={undefined}`            |
| Clear a state                      | `aria-busy={adding}`           | `aria-busy={undefined}`      |
| Turn a flag off                    | `disabled={adding}`            | `disabled={false}`           |
| Turn a flag without a value off    | `<input required />`           | `<input required={false} />` |
| Clear a link or a form action      | `href={product.reviewsUrl}`    | `href={''}`                  |
| Clear the link of a component      | `<Link to={product.path}>`     | `<Link to={''}>`             |
| Remove a role                      | `<span role="status">`         | `<span>`                     |
| Remove a spread                    | `<input {...field} />`         | `<input />`                  |
| Render nothing in place of a value | `<p>{product.description}</p>` | `<p>{null}</p>`              |
| Remove a caption                   | `<button>Add to cart</button>` | `<button></button>`          |

The attributes come from one list, which
[string-literal](/mutators/string-literal) also uses for quoted values:

- Names, labels and ids, cleared to `undefined`: `id`, the ARIA attributes that
  hold a text or ids, such as `aria-label` and `aria-describedby`, and `alt`,
  `placeholder`, `name`, `defaultValue` and `htmlFor` on the elements that use
  them.
- States, cleared to `undefined`: `aria-expanded`, `aria-selected`,
  `aria-checked`, `aria-pressed`, `aria-current`, `aria-disabled`,
  `aria-invalid`, `aria-busy`, `defaultChecked`, and `aria-hidden` except on an
  `<svg>`, `<img>` or `<i>` icon.
- Flags, turned off with `false`: `disabled`, `required`, `readOnly`,
  `multiple`, `hidden` and `open`.
- Links, cleared to `''`: `href` of `<a>` and `<area>`, `action` of `<form>`,
  and `to` and `href` of a component, such as a router link.
- `role`, and `type` of `<input>` and `<button>`, cleared to `undefined`.

Mootant changes a value that the code reads, such as `adding` or `product.name`,
and a link also when a call gives it. It changes built-in elements, such as
`<button>`; of a component, it changes only the link. A caption is the only
child of a built-in element apart from white space and comments: a text with a
letter or a digit, such as `Add to cart` in a `<button>`.

Mootant leaves alone what changes nothing for a user: a role that the element
has anyway, such as `role="navigation"` on `<nav>`, the attributes of elements
inside an `<svg>`, the `htmlFor` of a label that wraps its control, and a
rendered value that type hints make a boolean, `null` or `undefined`.

## Kill a surviving mutant

Render the element in each state that changes it, and check what a user can do
with it. Take this component:

```tsx
interface AddToCartProps {
  adding: boolean
  onAdd: () => void
}

export function AddToCart({ adding, onAdd }: AddToCartProps) {
  return (
    <button
      onClick={onAdd}
      disabled={adding}
    >
      Add to cart
    </button>
  )
}
```

A test that clicks the button while `adding` is `false` does not catch
`disabled={adding}` → `disabled={false}`: both versions render a button that
works. Click it while it adds the product:

```tsx
it('ignores clicks while it adds the product', () => {
  let onAdd = vi.fn()
  render(
    <AddToCart
      adding
      onAdd={onAdd}
    />,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
  expect(onAdd).not.toHaveBeenCalled()
})
```

With the mutant, the button stays on, and the click calls `onAdd`.

Other cases need these checks:

- A name, a role or a state: find the element by it, as in
  `getByRole('img', { name: 'Blue mug' })` or
  `getByRole('button', { expanded: true })`.
- A link: check the `href` of the rendered link.
- A spread: check a prop that the spread passes on, such as the `name` that a
  form library gives an input.
- A caption or a rendered value: check the text, as `getByText` does.

## Configuration

Turn the mutator off in the [configuration](/guide/configuration#mutators):

```ts
import { defineConfig } from 'mootant'

export default defineConfig({
  mutators: {
    'jsx-element': 'off',
  },
})
```

To ignore the mutants of this mutator on one line, put an ignore comment above
it. Inside a tag, it goes above the attribute:

```tsx
<h2
  // mootant-ignore-next-line jsx-element: anchor for links from other pages
  id={section.slug}
>
  {section.title}
</h2>
```

Between children, write the comment in braces; see
[Ignore mutants](/mutators#ignore-mutants).

This mutator has no options.

## Skipped changes

Mootant leaves out these changes. `npx mootant list src --skipped` shows them
with the category and the rule; [Skipped changes](/mutators#skipped-changes)
explains the categories.

| Reason                                                                                        | Example                                                             | Rule                      |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------- |
| Mootant can't switch a mutant on at a child element in [Solid](/guide/compatibility#jsx) code | `required` → `required={false}` on an `<input>` in a `<form>`       | `invalid-target`, invalid |
| Read as written by a [macro](/guide/compatibility#macros), such as Lingui's `<Trans>`         | `<a href="/terms">terms</a>` → `<a href="/terms"></a>` in `<Trans>` | `compiler-macro`, invalid |

These changes stay skipped.

Quoted values, such as `alt="Blue mug"`, belong to
[string-literal](/mutators/string-literal), and constants in braces, such as
`disabled={true}`, to [boolean-literal](/mutators/boolean-literal) and the other
literal mutators.
