# Changelog

The Avatar component shows the identity of a store, a person or an AI assistant with an initial or an icon inside a circle.

## 2026-12-21 `1.2.0`

#### 🎉 New features

- Added the `badgeVariant` prop: `dot` shows a smaller plain dot without a glyph (8px on `medium`, 10px on `large`), and `logo`, the default, keeps the full-bleed logo badge; the dot needs `@nimbus-ds/styles` 9.83.0 or later, or it falls back to the logo size. ([#744](https://github.com/TiendaNube/nimbus-design-system/pull/744) by [@noecondoleo](https://github.com/noecondoleo))
- Added the `outlined` prop: a 1px ring in the page background inside the circle, to set it apart from a surface of the same color, such as a selected conversation row; it needs `@nimbus-ds/styles` 9.83.0 or later. ([#744](https://github.com/TiendaNube/nimbus-design-system/pull/744) by [@noecondoleo](https://github.com/noecondoleo))

#### 💡 Others

- Updated the look to match the Nuvem Chat design: `primary` has no border, the `badge` on `medium` grows from 12px to 16px, and it takes a full-bleed logo that fills it (an `svg` or `img` passed straight, or the `svg` directly inside one wrapper such as `Icon`; deeper content, such as a small image inside a wrapper, keeps its own size), is clipped to its circle, sits 5px past the avatar's right edge with its center on the edge, and has a 1px ring instead of 2px (with `@nimbus-ds/styles` 9.83.0 or later; 9.82.0 shows the earlier look and older versions no badge). ([#744](https://github.com/TiendaNube/nimbus-design-system/pull/744) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-18 `1.1.0`

#### 🛠 Breaking changes

- `medium`, the default size, grows from 24px to 32px in every theme, with a 20px icon and a 16px initial, and `Avatar.Skeleton` `medium` grows to 32px too. Only `small` fits inside a Button now. Where a 24px avatar was intended, use `size="small"` (20px). Released as `minor`: Avatar has no `medium` consumers yet, so the team made a scoped exception to the base invariance gate. ([#741](https://github.com/TiendaNube/nimbus-design-system/pull/741) by [@noecondoleo](https://github.com/noecondoleo))

#### 🎉 New features

- Adds the `primary` appearance and the `badge` prop, which shows a logo or an icon at the bottom-right corner on `medium` and `large`, hidden from assistive technologies. Needs `@nimbus-ds/styles` 9.82.0 or later: with an older version the badge is not rendered. ([#741](https://github.com/TiendaNube/nimbus-design-system/pull/741) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-24 `1.0.0`

#### 🎉 New features

- Initial release of the Avatar component: a circle with an initial or an icon, `small` (20px), `medium` (24px) and `large` (40px) sizes, `neutral` and `ai` appearances, decorative by default with an optional accessible name (`aria-label` or `aria-labelledby`), not focusable, and `Avatar.Skeleton`, which keeps its size inside a narrow flex row. Sizes and colors come from the `components.avatar` theme values, so it follows the current themes and Norte UI. ([#674](https://github.com/TiendaNube/nimbus-design-system/pull/674) by [@noecondoleo](https://github.com/noecondoleo))
