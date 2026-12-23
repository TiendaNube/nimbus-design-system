# Changelog

The Split Button component combines a primary action button with a dropdown menu of related secondary actions.

## 2026-12-23 `1.2.1`

#### 🐛 Bug fixes

- In `next-norteui` and `next-norteui-dark` the disabled SplitButton uses the same label color as the disabled primary Button, which needs `@nimbus-ds/styles` 9.82.1 or later and leaves `base`, `dark`, `next` and `next-dark` unchanged. ([#754](https://github.com/TiendaNube/nimbus-design-system/pull/754) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-14 `1.2.0`

#### 🎉 New features

- In `next-norteui` and `next-norteui-dark` the SplitButton follows the Norte UI design, with 28px tall buttons, the 6px Button radius, tighter padding, a 2px `neutral.interactive` focus ring with a darker 1px border, and the disabled primary Button fill. The Norte UI look needs `@nimbus-ds/styles` 9.80.0 or later. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the look of the previous SplitButton. ([#733](https://github.com/TiendaNube/nimbus-design-system/pull/733) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-02-12 `1.1.0`

#### 🎉 New features

- Enabled `className` prop forwarding to allow consumers to pass custom CSS classes. ([#426](https://github.com/TiendaNube/nimbus-design-system/pull/426) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-13 `1.0.1`

#### 🎉 New features

- Adds support for React 19. ([#404](https://github.com/TiendaNube/nimbus-design-system/pull/404) by [@joacotornello](https://github.com/joacotornello))

## 2025-10-21 `1.0.0`

#### 🎉 New features

- Added `SplitButton` composite component with primary button and dropdown menu. ([#367](https://github.com/TiendaNube/nimbus-design-system/pull/367) by [@joacotornello](https://github.com/joacotornello))
- Added `SplitButton.Action` subcomponent for menu items with optional icons. ([#367](https://github.com/TiendaNube/nimbus-design-system/pull/367) by [@joacotornello](https://github.com/joacotornello))
- Added support for all button appearances: `primary`, `danger`, `neutral`, `transparent`, `ai-primary`, `ai-secondary`. ([#367](https://github.com/TiendaNube/nimbus-design-system/pull/367) by [@joacotornello](https://github.com/joacotornello))
- Added support for controlled and uncontrolled state via `open` and `onOpenChange` props. ([#367](https://github.com/TiendaNube/nimbus-design-system/pull/367) by [@joacotornello](https://github.com/joacotornello))
- Added support for customizable popover positioning and width. ([#367](https://github.com/TiendaNube/nimbus-design-system/pull/367) by [@joacotornello](https://github.com/joacotornello))
- Added full accessibility support with ARIA attributes. ([#367](https://github.com/TiendaNube/nimbus-design-system/pull/367) by [@joacotornello](https://github.com/joacotornello))
