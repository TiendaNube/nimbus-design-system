# Changelog

The SegmentedControl component is a composite component that allows us to select one or more options from a list.

## 2026-12-09 `2.2.0`

#### 🎉 New features

- Reads the segment height, padding, radius, border width, typography, focus ring, full-width size, state backgrounds, selected shadow and text from the `components.segmentedControl` theme values of `@nimbus-ds/styles`, and adds a class to the container that only applies under a Norte UI theme. In `next-norteui` and `next-norteui-dark` the container has a `neutral.surfaceDisabled` background, a 1px `neutral.surfaceHighlight` border and 4px around the segments, so the control is 28px tall (32px when full width); segments are 20px tall (24px when full width) with a 4px radius, caption text and no border; the selected segment is a `neutral.background` pill with `primary.interactive` text; hover and pressed change the background instead of the border; the focus ring is the Input one (2px `neutral.interactiveHover` in `next-norteui`); and a disabled segment keeps the container background. In `next-norteui` the selected segment also has the level 2 shadow in `neutral.interactiveHover`. `SegmentedControl.ButtonSkeleton` reads its default height and radius from the theme (20px and 4px under Norte UI, also when the control is full width); a `height` passed by the consumer still wins. The API and the look in the other themes are unchanged, except that a `base` theme nested inside Norte UI still gets the whole Norte UI look (container, segments and skeleton), because `base` adds no theme class. In forced-colors mode, where box shadows are dropped, the focused segment gets a 2px `Highlight` outline and the selected segment an inner one, in every theme. Under a Norte UI theme the container rule wins over a `padding` or `backgroundColor` prop passed to `SegmentedControl`. The Norte UI look needs `@nimbus-ds/styles` 9.78.0 or later; with an older version the control and the skeleton keep their previous look. ([#710](https://github.com/TiendaNube/nimbus-design-system/pull/710) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-02-12 `2.1.0`

#### 🎉 New features

- Enabled `className` prop forwarding to allow consumers to pass custom CSS classes. ([#426](https://github.com/TiendaNube/nimbus-design-system/pull/426) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-13 `2.0.2`

#### 🎉 New features

- Adds support for React 19. ([#404](https://github.com/TiendaNube/nimbus-design-system/pull/404) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-11 `2.0.1`

#### 🐛 Bug fixes

- Fixed controlled mode requiring both selected segments and handler for activating to only requiring 1 of either.([#319](https://github.com/TiendaNube/nimbus-design-system/pull/347) by [@mrolando-tn](https://github.com/mrolando-tn))

## 2025-07-28 `2.0.0`

#### 🎉 Breaking changes

- Using `id-based` indexation instead of `index-based` for the `SegmentedControl` component. Changed the API to use `id` instead of `indexes`.([#319](https://github.com/TiendaNube/nimbus-design-system/pull/319) by [@joacotornello](https://github.com/joacotornello))

#### 🎉 New features

- Improved SegmentedControl scalability by adding a new context system without breaking the existing API. Enhanced internal architecture for better performance and maintainability. ([#319](https://github.com/TiendaNube/nimbus-design-system/pull/319) by [@joacotornello](https://github.com/joacotornello))

## 2025-05-06 `1.0.0`

- Initial release of the SegmentedControl component. ([#290](https://github.com/TiendaNube/nimbus-design-system/pull/290) by [@joacotornello](https://github.com/joacotornello))
