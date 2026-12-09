# Changelog

The Card component allows us to group contents and related actions, making it easier to identify groups of information.

## 2026-11-19 `3.3.0`

#### 🎉 New features

- Reads its radius, shadow and `base` padding from the `components.card` theme values of `@nimbus-ds/styles`. In `next-norteui` and `next-norteui-dark` the radius is 12px; the `base` padding stays at 16px, so it keeps matching the 16px gap between header, body and footer. In `next-norteui` the shadow is level 2 with the Norte UI `neutral.interactiveHover`; `next-norteui-dark` keeps the current shadow. `small` and `none` padding, the API and the look in the other themes are unchanged. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the exact previous Card (verified by `yarn check:base-invariance`). ([#691](https://github.com/TiendaNube/nimbus-design-system/pull/691) by [@noecondoleo](https://github.com/noecondoleo))
- `Card.Header` follows Norte UI only in `next-norteui` and `next-norteui-dark`: the title uses the h5 size (16px, weight 500) and, when the header has both `title` and `children`, they sit in one row 16px apart with the children on the right. The title wraps long words, and when the children do not fit next to it they move to a second line instead of squeezing. The title keeps its `h4` tag, and a header with only `title` or only `children` keeps its layout. Those rules only match under a Norte UI theme, so in `base`, `dark`, `next` and `next-dark` a header the consumer lays out with its own `className` keeps that layout, and a header with only a title never gets the row's flex. The header follows the closest theme: a `dark`, `next` or `next-dark` `ThemeProvider` nested inside Norte UI keeps its own header, and a Norte UI one nested inside those gets the Norte UI header again; a nested `base` one does not, because `base` adds no theme class to tell it apart. ([#691](https://github.com/TiendaNube/nimbus-design-system/pull/691) by [@noecondoleo](https://github.com/noecondoleo))

#### 💡 Others

- Declares `@nimbus-ds/styles` as a peer dependency, because Card now needs the `components.card` theme values and the `Card.Header` classes added in `@nimbus-ds/styles` 9.76.0. ([#691](https://github.com/TiendaNube/nimbus-design-system/pull/691) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-02-12 `3.2.0`

#### 🎉 New features

- Enabled `className` prop forwarding to allow consumers to pass custom CSS classes. ([#426](https://github.com/TiendaNube/nimbus-design-system/pull/426) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-13 `3.1.3`

#### 🎉 New features

- Adds support for React 19. ([#404](https://github.com/TiendaNube/nimbus-design-system/pull/404) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-18 `3.1.2`

### 💡 Others

- Rebuild after build process changes to add support for modular imports and Server Components. ([#276](https://github.com/TiendaNube/nimbus-design-system/pull/276) by [@joacotornello](https://github.com/joacotornello))

## 2023-12-22 `3.1.1`

#### 🎉 New features

- Changed default title size to `h4` on `CardHeader` subcomponent. ([#215](https://github.com/TiendaNube/nimbus-design-system/pull/215) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-06-13 `3.1.0`

#### 🎉 New features

- Added `Padding` property to the Component `Card.Header`. ([#169](https://github.com/TiendaNube/nimbus-design-system/pull/169) by [@juniorconquista](https://github.com/juniorconquista))
- Added `Padding` property to the Component `Card.Footer`. ([#169](https://github.com/TiendaNube/nimbus-design-system/pull/169) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-04-13 `3.0.1`

#### 🐛 Bug fixes

- Removed additional margin generated in component `Card` when using subcomponent `Card.Header` without a `Card.Footer`. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-03-13 `3.0.0`

### 🛠 Breaking changes

- Changed the `backgroundColor` properties to `primary-surface`, `primary-surfaceHighlight`, `success-surface`, `success-surfaceHighlight`, `warning-surface`, `warning-surfaceHighlight`, `danger-surface`, `danger-surfaceHighlight`, `neutral-background`, `neutral-surface` and `neutral-surfaceHighlight`. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))

### 💡 Others

- Refactored use of `color tokens` in internal components by removing `.` per `-`. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-24 `2.1.1`

### 💡 Others

- Adjust `fontSize` and `lineHeight` properties in `Text` component on stories documentation. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-23 `2.1.0`

### 🎉 New features

- Added server side-rendering support to component. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-12-22 `2.0.0`

### 💡 Others

- Removed direct dependency on `nimbus-ds/styles` package from component build. ([#69](https://github.com/TiendaNube/nimbus-design-system/pull/69) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-12-07 `1.1.0`

### 🎉 New features

- Changed build build to consume inner package `@nimbus-ds/webpack`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))

### 📚 3rd party library updates

- Removed `terser-webpack-plugin@5.3.5`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `ts-loader@9.3.1`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `webpack-cli@4.10.0`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `webpack@5.74.0`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `typescript@4.7.4`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-11-02 `1.0.0`

### 📚 3rd party library updates

- Added `terser-webpack-plugin@5.3.5`. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
- Added `ts-loader@9.3.1`. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
- Added `typescript@4.7.4`. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
- Added `webpack@5.74.0`. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
- Added `webpack-cli@4.10.0`. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))

### 🎉 New features

- Added `children`, `padding` and `backgroundColor` properties to the Component. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
- Added stories on Component. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
- Created new `Card.Header` subcomponent. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
- Added `children` and `title` properties to the Component `Card.Header`. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
- Created new `Card.Body` subcomponent. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
- Added `children` and `padding` properties to the Component `Card.Body`. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
- Created new `Card.Footer` subcomponent. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
- Added `children` properties to the Component `Card.Footer`. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/52) by [@juniorconquista](https://github.com/juniorconquista))
