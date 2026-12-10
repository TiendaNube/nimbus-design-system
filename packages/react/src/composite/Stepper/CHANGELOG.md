# Changelog

The Stepper component guides users through multi-step processes, showing their progress and allowing navigation between completed steps.

## 2026-12-09 `1.2.0`

#### 🎉 New features

- Reads the step radius, the pending background and colors, the completed color and the focus ring from the `components.stepper` theme values of `@nimbus-ds/styles`. In `next-norteui` and `next-norteui-dark` steps are 8px rounded squares, pending steps sit on `neutral.surfaceHighlight` (`neutral.surface` in `next-norteui-dark`) and use `neutral.textLow` for the number and the label, completed steps show the plain check in `success.textLow` instead of the circled one, the current label is medium weight and the focus ring is drawn on the step instead of the browser outline around the number and the label. Other themes look the same. The Norte UI look needs `@nimbus-ds/styles` 9.78.0 or later; with an older version the Stepper keeps its previous look in every other theme. ([#709](https://github.com/TiendaNube/nimbus-design-system/pull/709) by [@noecondoleo](https://github.com/noecondoleo))

#### 🐛 Bug fixes

- Pending steps and the current step are no longer in the tab order, because activating them does nothing; only the steps that can be selected keep `tabIndex` 0. Pending steps get `aria-disabled="true"` and the current step gets `aria-current="step"`. Applies to every theme. ([#709](https://github.com/TiendaNube/nimbus-design-system/pull/709) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-02-12 `1.1.0`

#### 🎉 New features

- Enabled `className` prop forwarding to allow consumers to pass custom CSS classes. ([#426](https://github.com/TiendaNube/nimbus-design-system/pull/426) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-13 `1.0.1`

#### 🎉 New features

- Adds support for React 19. ([#404](https://github.com/TiendaNube/nimbus-design-system/pull/404) by [@joacotornello](https://github.com/joacotornello))
