# Changelog

The Table component allows us to organize data with a tabular structure in a table.

## 2026-12-11 `2.7.0`

#### 🎉 New features

- In the Norte UI themes the Table follows the new design, with a soft neutral head row, lighter row dividers, vertically centered cells, neutral links that are underlined on hover and a neutral pressed row, while the other themes look the same; not a breaking change under Decision 0081, since the Norte UI themes are opt-in. ([#723](https://github.com/TiendaNube/nimbus-design-system/pull/723) by [@noecondoleo](https://github.com/noecondoleo))
- In the Norte UI themes a background color passed to the head row no longer applies, and enabled links in the body ignore the color they ask for and are underlined on hover and when pressed, keeping their own underline setting at rest. ([#723](https://github.com/TiendaNube/nimbus-design-system/pull/723) by [@noecondoleo](https://github.com/noecondoleo))
- Rows accept a new neutral background, `neutral-surfaceDisabled`, meant for a selected row. ([#723](https://github.com/TiendaNube/nimbus-design-system/pull/723) by [@noecondoleo](https://github.com/noecondoleo))
- The Norte UI look needs `@nimbus-ds/styles` 9.79.0 or later, now declared as a peer dependency. ([#723](https://github.com/TiendaNube/nimbus-design-system/pull/723) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-02-27 `2.6.0`

#### 🎉 New features

- Added `borderRadius` prop to `Table` to allow removing the table wrapper's rounded corners. ([#435](https://github.com/TiendaNube/nimbus-design-system/pull/435) by [@jffs](https://github.com/jffs))

## 2026-02-25 `2.5.1`

#### 🐛 Bug fixes

- Fixed sticky scrollbar scroll indicators not updating when table columns are dynamically added or removed. ([#435](https://github.com/TiendaNube/nimbus-design-system/pull/435) by [@joacotornello](https://github.com/joacotornello))

## 2026-02-12 `2.5.0`

#### 🎉 New features

- Enabled `className` prop forwarding to allow consumers to pass custom CSS classes. ([#426](https://github.com/TiendaNube/nimbus-design-system/pull/426) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-23 `2.4.0`

#### 🎉 New features

- `Table`: Added `stickyScrollbar` prop to show a sticky scrollbar at the bottom of the viewport when the table overflows horizontally. ([#411](https://github.com/TiendaNube/nimbus-design-system/pull/411) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-13 `2.3.1`

#### 🎉 New features

- Adds support for React 19. ([#404](https://github.com/TiendaNube/nimbus-design-system/pull/404) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-23 `2.3.0`

### 🎉 New features

- Allow table layout to support fixed columns. ([#399](https://github.com/TiendaNube/nimbus-design-system/pull/399) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-23 `2.2.0`

### 🎉 New features

- Added `minWidth` and `maxWidth` props to `Table` component to allow setting the minimum and maximum width of the table. ([#398](https://github.com/TiendaNube/nimbus-design-system/pull/398) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-15 `2.1.0`

### 🎉 New features

- Added `columnLayout` prop to `Table` component to allow column width and grow constraints. ([#393](https://github.com/TiendaNube/nimbus-design-system/pull/393) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-18 `2.0.1`

### 💡 Others

- Rebuild after build process changes to add support for modular imports and Server Components. ([#276](https://github.com/TiendaNube/nimbus-design-system/pull/276) by [@joacotornello](https://github.com/joacotornello))

## 2023-03-13 `2.0.0`

### 🛠 Breaking changes

- Changed the `backgroundColor` properties to `neutral-background`, `neutral-surface`, `neutral-surfaceHighlight`, `primary-surface` and `primary-surfaceHighlight` on `Table.Cell` subcomponente. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `backgroundColor` properties to `neutral-background`, `neutral-surface`, `neutral-surfaceHighlight`, `primary-surface` and `primary-surfaceHighlight` on `Table.Row` subcomponente. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))

### 💡 Others

- Refactored style classes to have more semantic names. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-24 `1.2.1`

### 🎉 New features

- Added `as` prop on `Table.Cell` subcomponente API. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))

### 🐛 Bug fixes

- Fixed a bug where `rest` condition selector sprinkle would not work. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-23 `1.2.0`

### 🎉 New features

- Added server side-rendering support to component. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-01-15 `1.1.0`

### 🎉 New features

- Add `backgroundColor` property to `Table.Row` subcomponent sprinkles. ([#94](https://github.com/TiendaNube/nimbus-design-system/pull/94) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-01-09 `1.0.0`

### 🎉 New features

- Added property `children` to the component. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))
- Added stories on the component. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))
- Added `Table.Head` subcomponent. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))
- Added property `children` to `Table.Head` subcomponent. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))
- Added `Table.Body` subcomponent. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))
- Added property `children` to `Table.Body` subcomponent. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))
- Added `Table.Row` subcomponent. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))
- Added properties `children`, `id` and `onClick` to `Table.Row` subcomponent. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))
- Added `Table.Cell` subcomponent. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))
- Added properties `children`, `padding`, `width`, `maxWidth` and `minWidth` to `Table.Cell` subcomponent. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))
