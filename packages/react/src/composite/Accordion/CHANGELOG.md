# Changelog

The Accordion component allows us to compress content into containers that can be opened or closed.

## 2026-12-04 `1.9.0`

#### 🎉 New features

- Reads its header padding, icon spacing and box, title and description size, chevron color, first-header border, open background and divider color from the `components.accordion` theme values of `@nimbus-ds/styles`. In `next-norteui` and `next-norteui-dark` the header padding is 8px by 12px with an 8px gap between icon and title, the icon lines up with the first line of the title, the first item has no top border (this wins over the header's `borderTop="base"`, explicit or default, and needs each `Accordion.Item` to be a direct child of `Accordion`, as it is by default), the open header and body keep the component background, dividers use `neutral.surfaceHighlight`, the title uses the h6 size (it keeps its `h5` tag) with 2px to a caption-height description, the icon sits in a fixed 32px `neutral.surfaceHighlight` box with 8px padding and radius, whatever the icon size, a title without description is centered on that box, the chevron uses `neutral.textDisabled`, and a long word in the title breaks so the chevron stays inside a narrow header. The body keeps its 16px side and bottom padding, as in Figma. The API and the look in the other themes are unchanged. The Accordion follows the closest theme: a `dark`, `next` or `next-dark` `ThemeProvider` nested inside Norte UI keeps the previous Accordion, and a Norte UI one nested inside those gets the Norte UI Accordion again; a nested `base` one does not, because `base` adds no theme class to tell it apart. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the exact previous Accordion (covered by the Accordion style spec in `@nimbus-ds/styles`). ([#705](https://github.com/TiendaNube/nimbus-design-system/pull/705) by [@noecondoleo](https://github.com/noecondoleo))

#### 💡 Others

- Declares `@nimbus-ds/styles` as a peer dependency, because Accordion now needs the `components.accordion` theme values added in `@nimbus-ds/styles` 9.77.0. ([#705](https://github.com/TiendaNube/nimbus-design-system/pull/705) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-04 `1.8.3`

#### 💡 Others

- Reissues the rounded-corner fix with the coordinated aggregate recovery. The pending patch predicted already-published `1.8.2`; an exact deferred `1.8.3` target reconciles that drift without changing the manifest by hand. ([#609](https://github.com/TiendaNube/nimbus-design-system/pull/609) by [@prescillahurbin-tiendanube](https://github.com/prescillahurbin-tiendanube))

## 2026-11-04 `1.8.2`

#### 🐛 Bug fixes

- Fixes the first header and the last header or body covering the rounded corners of a parent `Card`: they now inherit the container's border radius. ([#605](https://github.com/TiendaNube/nimbus-design-system/pull/605) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

## 2026-02-12 `1.8.0`

#### 🎉 New features

- Enabled `className` prop forwarding to allow consumers to pass custom CSS classes. ([#426](https://github.com/TiendaNube/nimbus-design-system/pull/426) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-19 `1.7.0`

#### 🎉 New features

- Added `interactive` prop to allow render the Accordion as a static div. ([#409](https://github.com/TiendaNube/nimbus-design-system/pull/409) by [@Pfurno-TN](https://github.com/Pfurno-TN))

## 2026-01-13 `1.6.1`

#### 🎉 New features

- Adds support for React 19. ([#404](https://github.com/TiendaNube/nimbus-design-system/pull/404) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-11 `1.6.0`

#### 🎉 New features

- Added controlled mode support allowing external state management of accordion selection. ([#TBD](https://github.com/TiendaNube/nimbus-design-system/pull/TBD) by [@TBD](https://github.com/TBD))

## 2025-03-18 `1.5.0`

#### 🎉 New features

- Adds `use-client` directive to the build output in order to support NextJS applications. ([#276](https://github.com/TiendaNube/nimbus-design-system/pull/276) by [@joacotornello](https://github.com/joacotornello))

### 💡 Others

- Rebuild after build process changes to add support for modular imports and Server Components. ([#276](https://github.com/TiendaNube/nimbus-design-system/pull/276) by [@joacotornello](https://github.com/joacotornello))

## 2023-03-13 `1.4.0`

### 🎉 New features

- Added `padding` property to the Component `Accordion.Body`. ([#156](https://github.com/TiendaNube/nimbus-design-system/pull/156) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-03-13 `1.3.0`

### 💡 Others

- Refactored use of `color tokens` in internal components by removing `.` per `-`. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-24 `1.2.1`

- Adjust `Text` component default values. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Adjust `Text` component default values in stories documentation. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-23 `1.2.0`

### 🎉 New features

- Added server side-rendering support to component. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-16 `1.1.0`

### 🎉 New features

- Removed external dependency from `@tiendanube/icons` package to now use internal `@nimbus-ds/icons` package. ([#94](https://github.com/TiendaNube/nimbus-design-system/pull/#94) by [@juniorconquista](https://github.com/juniorconquista))

### 📚 3rd party library updates

- Removed `@tiendanube/icons@0.3.1`. ([#94](https://github.com/TiendaNube/nimbus-design-system/pull/#94) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-07 `1.0.0`

### 🎉 New features

- Added `children` and `selectedDefault` properties to the Component. ([#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added stories on Component. ([#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Created new `Accordion.Header` subcomponent. ([#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added `children`, `title`, `subtitle`, `icon`, `noIconToggle`, `borderTop` and `borderBottom` properties to the Component `Accordion.Header`. ([#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Created new `Accordion.Body` subcomponent. ([#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added `children` and `borderBottom` properties to the Component `Accordion.Body`. ([#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Created new `Accordion.Item` subcomponent. ([#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added `children`, `index` and `testId` properties to the Component `Accordion.Item`. ([#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
