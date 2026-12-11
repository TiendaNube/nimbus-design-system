# Changelog

The TimePicker component allows users to select a time value using either a scroll-based wheel picker or a dropdown list of time options.

## 2026-12-10 `1.1.0`

#### 🎉 New features

- Reads its scroll panel padding and shadow, column height and gap, the colon between the columns and the option width, padding, text size, text color, hover, current and selected look from the `components.timePicker` theme values of `@nimbus-ds/styles`. In `next-norteui` and `next-norteui-dark` the scroll panel has 12px of padding and a 2px `neutral.interactiveHover` outline, each column is 224px tall with 32px options, 2px between them, and no colon, and the options use the 12px caption size with `neutral.textHigh`, a `neutral.surfaceHighlight` hover, a `neutral.surfaceDisabled` chip without a border for the current time and a regular weight when selected, which has no hover or pressed color and keeps the default cursor. The API and the look in the other themes are unchanged, and the dropdown mode keeps its own height and padding but shares the new panel shadow and option look. ([#717](https://github.com/TiendaNube/nimbus-design-system/pull/717) by [@noecondoleo](https://github.com/noecondoleo))
- Declares `@nimbus-ds/styles` as a peer dependency instead of a dependency, because TimePicker now needs the `components.timePicker` theme values and the dropdown column class added in `@nimbus-ds/styles` 9.78.0. ([#717](https://github.com/TiendaNube/nimbus-design-system/pull/717) by [@noecondoleo](https://github.com/noecondoleo))

#### 🐛 Bug fixes

- The panel now renders inside the `ThemeProvider` root instead of `document.body`, as Modal and Tooltip do, so it reads the active theme values. Without a `ThemeProvider` it keeps rendering in `document.body`. ([#717](https://github.com/TiendaNube/nimbus-design-system/pull/717) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-01-16

### Added

- Initial release of TimePicker component
- Support for `scroll` and `dropdown` picker modes
- Support for `12h` and `24h` time formats
- AM/PM toggle for 12-hour format
- Time constraints via `minTime` and `maxTime` props
- Configurable step intervals for dropdown mode
- Full keyboard navigation support
- Accessibility support with ARIA attributes
