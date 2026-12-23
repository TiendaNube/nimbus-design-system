# Changelog

Nimbus is an open-source Design System created by Tiendanube / Nuvemshop's team to empower and enhance more stories
every day, with simplicity, accessibility, consistency and performance.

## 2026-12-21 `5.76.0`

#### 🎉 New features

- Avatar: added the `badgeVariant` prop: `dot` shows a smaller plain dot without a glyph (8px on `medium`, 10px on `large`), and `logo`, the default, keeps the full-bleed logo badge; the dot needs `@nimbus-ds/styles` 9.83.0 or later, or it falls back to the logo size. ([#744](https://github.com/TiendaNube/nimbus-design-system/pull/744) by [@noecondoleo](https://github.com/noecondoleo))
- Avatar: added the `outlined` prop: a 1px ring in the page background inside the circle, to set it apart from a surface of the same color, such as a selected conversation row; it needs `@nimbus-ds/styles` 9.83.0 or later. ([#744](https://github.com/TiendaNube/nimbus-design-system/pull/744) by [@noecondoleo](https://github.com/noecondoleo))

#### 💡 Others

- Avatar: updated the look to match the Nuvem Chat design: `primary` has no border, the `badge` on `medium` grows from 12px to 16px, and it takes a full-bleed logo that fills it (an `svg` or `img` passed straight, or the `svg` directly inside one wrapper such as `Icon`; deeper content, such as a small image inside a wrapper, keeps its own size), is clipped to its circle, sits 5px past the avatar's right edge with its center on the edge, and has a 1px ring instead of 2px (with `@nimbus-ds/styles` 9.83.0 or later; 9.82.0 shows the earlier look and older versions no badge). ([#744](https://github.com/TiendaNube/nimbus-design-system/pull/744) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-18 `5.75.0`

#### 🛠 Breaking changes

- Avatar: `medium`, the default size, grows from 24px to 32px in every theme, with a 20px icon. Where a 24px avatar was intended, use `size="small"` (20px). Released as `minor` under a scoped exception to the base invariance gate, since Avatar has no `medium` consumers yet. ([#741](https://github.com/TiendaNube/nimbus-design-system/pull/741) by [@noecondoleo](https://github.com/noecondoleo))

#### 🎉 New features

- Avatar: Adds the `primary` appearance and the `badge` prop. Needs `@nimbus-ds/styles` 9.82.0 or later. ([#741](https://github.com/TiendaNube/nimbus-design-system/pull/741) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-14 `5.74.0`

#### 🎉 New features

- SplitButton: In `next-norteui` and `next-norteui-dark` the SplitButton follows the Norte UI design, with 28px tall buttons, the 6px Button radius, tighter padding, a 2px `neutral.interactive` focus ring with a darker 1px border, and the disabled primary Button fill. The Norte UI look needs `@nimbus-ds/styles` 9.80.0 or later. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the look of the previous SplitButton. ([#733](https://github.com/TiendaNube/nimbus-design-system/pull/733) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-11 `5.73.0`

#### 🎉 New features

- Table: In `next-norteui` and `next-norteui-dark` follows the Norte UI design: a `neutral.surface` head row, lighter row dividers, vertically centered cells, and links in the body that are `neutral.textHigh` and underlined on hover. The pressed row is `neutral-surfaceDisabled` instead of `primary-surface`, also when `Table.Row` gets a `backgroundColor` per state without a pressed color; an explicit pressed color, or a single color for every state, is kept. `Table.Row` accepts `backgroundColor="neutral-surfaceDisabled"`, meant for a selected row. The look in `base`, `dark`, `next` and `next-dark` does not change. Needs `@nimbus-ds/styles` 9.79.0 or later. ([#723](https://github.com/TiendaNube/nimbus-design-system/pull/723) by [@noecondoleo](https://github.com/noecondoleo))
- TimePicker: In `next-norteui` and `next-norteui-dark` follows the Norte UI design with a 12px padded scroll panel and a thin `neutral.interactiveHover` outline, 236px columns of 32px options without the colon between them, and 12px options in `neutral.textHigh` with a neutral hover and current time. The selected option has no hover. The look in `base`, `dark`, `next` and `next-dark` does not change, and the dropdown mode keeps its height and padding but shares the new panel shadow and option look. The panel now renders inside the `ThemeProvider` root, as Modal and Tooltip do, so it reads the active theme. ([#717](https://github.com/TiendaNube/nimbus-design-system/pull/717) by [@noecondoleo](https://github.com/noecondoleo))
- Tabs: In `next-norteui` and `next-norteui-dark` follows the Norte UI design with a 37px row over a 1px divider, a lighter inactive label, neutral hover and pressed backgrounds with rounded top corners, an active indicator as wide as the tab content with rounded top corners, and a darker border on keyboard focus. The props and the look in `base`, `dark`, `next` and `next-dark` do not change. The Norte UI look needs `@nimbus-ds/styles` 9.79.0 or later. ([#711](https://github.com/TiendaNube/nimbus-design-system/pull/711) by [@noecondoleo](https://github.com/noecondoleo))
- SegmentedControl: In `next-norteui` and `next-norteui-dark` follows the Norte UI design: a 28px control (32px when full width) with a bordered `neutral.surfaceDisabled` container, 20px segments (24px when full width) with caption text, a `neutral.background` selected segment (with a soft shadow in `next-norteui`), background changes on hover and pressed, and the Input focus ring (2px `neutral.interactiveHover` in `next-norteui`). `SegmentedControl.ButtonSkeleton` defaults to the regular segment height (20px, also when the control is full width) and radius. The API and the look in `base`, `dark`, `next` and `next-dark` do not change, except that a `base` theme nested inside Norte UI still gets the whole Norte UI look (container, segments and skeleton), because `base` adds no theme class. In forced-colors mode, where box shadows are dropped, the focused segment gets a 2px `Highlight` outline and the selected segment an inner one, in every theme. Under a Norte UI theme the container rule wins over a `padding` or `backgroundColor` prop passed to `SegmentedControl`. The Norte UI look needs `@nimbus-ds/styles` 9.79.0 or later; with an older version the control and the skeleton keep their previous look. ([#710](https://github.com/TiendaNube/nimbus-design-system/pull/710) by [@noecondoleo](https://github.com/noecondoleo))
- Pagination: In `next-norteui` and `next-norteui-dark` the default buttons and spacing follow the Norte UI design, with a new hover fill on the pages that are not the current one, while other themes look the same (needs `@nimbus-ds/styles` 9.79.0 or later). ([#712](https://github.com/TiendaNube/nimbus-design-system/pull/712) by [@noecondoleo](https://github.com/noecondoleo))

#### 🐛 Bug fixes

- Button: In `next-norteui` and `next-norteui-dark` the focused Button follows the Norte UI Figma with a 2px `neutral.interactive` ring (`aiGenerative.surfaceHighlight` on the AI appearances) and a darker 1px border, which needs `@nimbus-ds/styles` 9.79.0 or later and leaves `base`, `dark`, `next` and `next-dark` unchanged. ([#724](https://github.com/TiendaNube/nimbus-design-system/pull/724) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-09 `5.72.0`

#### 🎉 New features

- Stepper: In `next-norteui` and `next-norteui-dark` the Stepper follows the Norte UI design, with 8px rounded square steps, a plain check on completed steps, higher contrast pending steps and a focus ring that follows the step, while other themes look the same. The Norte UI look needs `@nimbus-ds/styles` 9.78.0 or later. ([#709](https://github.com/TiendaNube/nimbus-design-system/pull/709) by [@noecondoleo](https://github.com/noecondoleo))

#### 🐛 Bug fixes

- Stepper: Pending steps and the current step are no longer in the tab order, because activating them does nothing. Pending steps get `aria-disabled="true"` and the current step gets `aria-current="step"`. Applies to every theme. ([#709](https://github.com/TiendaNube/nimbus-design-system/pull/709) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-04 `5.71.0`

#### 🎉 New features

- Card: Follows the Norte UI design with a 12px radius and a smaller `Card.Header` title that sits in one row with the header children, wrapping to a second line when they do not fit; `next-norteui` also gets a lighter shadow, while `next-norteui-dark` keeps the current one. No change in other themes, where a custom `Card.Header` layout keeps working. `@nimbus-ds/card` now declares `@nimbus-ds/styles` as a peer dependency. ([#691](https://github.com/TiendaNube/nimbus-design-system/pull/691) by [@noecondoleo](https://github.com/noecondoleo))
- Modal: In `next-norteui` and `next-norteui-dark` follows the Norte UI design with a 16px radius, a smaller `Modal.Header` title, a 28px close button aligned with the title and a divider above `Modal.Footer`. `next-norteui` also gets a `neutral.textLow` shadow and a softer overlay, while `next-norteui-dark` keeps the current shadow and overlay. The look in `base`, `dark`, `next` and `next-dark` does not change, and in those themes a custom `Modal.Footer` padding keeps working. A heading in the `tag` slot keeps its own typography in every theme. `@nimbus-ds/modal` now declares `@nimbus-ds/styles` as a peer dependency. ([#698](https://github.com/TiendaNube/nimbus-design-system/pull/698) by [@noecondoleo](https://github.com/noecondoleo))
- Accordion: Follows the Norte UI design with a more compact header, a smaller title closer to its description, the icon in a rounded gray box, a lighter chevron, no line above the first item, dividers in the Norte UI neutral color, and an open item that keeps the component background instead of turning gray; a long word in the title now breaks instead of pushing the chevron out of a narrow Accordion. No change in other themes. `@nimbus-ds/accordion` now declares `@nimbus-ds/styles` as a peer dependency. ([#705](https://github.com/TiendaNube/nimbus-design-system/pull/705) by [@noecondoleo](https://github.com/noecondoleo))

#### 🐛 Bug fixes

- Modal: The close button now shows its focus ring with `:focus-visible`, which browsers typically match on keyboard focus, so it usually no longer looks focused when the Modal is opened with the mouse. Focus still moves to the first tabbable control of the Modal on open: the first one in the content (a form field or an action that can be reached with Tab), or the close button when the content has none and the button is rendered (`onDismiss` is set and `renderDismissButton` is not `false`). ([#698](https://github.com/TiendaNube/nimbus-design-system/pull/698) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-01 `5.70.0`

#### 🎉 New features

- Slider: In `next-norteui` and `next-norteui-dark` the Slider now matches the Norte UI Figma, with a neutral track and a thumb that takes the color of its appearance, while other themes look the same. ([#680](https://github.com/TiendaNube/nimbus-design-system/pull/680) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-27 `5.69.0`

#### 🎉 New features

- Avatar: Adds the new `Avatar` atomic component to show the identity of a store, a person or an AI assistant with an initial or an icon inside a circle, in `small` (20px), `medium` (24px) and `large` (40px) sizes and `neutral` and `ai` appearances, with `Avatar.Skeleton`. It follows the current themes and Norte UI. ([#674](https://github.com/TiendaNube/nimbus-design-system/pull/674) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-27 `5.68.1`

#### 🐛 Bug fixes

- Button: In `next-norteui-dark` the pressed `danger` label now reaches 7.00:1 (WCAG AA), up from 2.62:1. Other themes are unchanged. ([#676](https://github.com/TiendaNube/nimbus-design-system/pull/676) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-20 `5.68.0`

#### 🛠 Breaking changes

- FileUploader: Visual change for screens rendered with `next-norteui` or `next-norteui-dark`, to match the Norte UI Figma:

  - The border width of the container and of `FileUploader.Overlay` (`overlay__content`) changes from `2px` to `1px`.
  - The container padding changes from none to `8px` (`spacing[2]`), and the container uses `box-sizing: border-box`, so padding and border stay inside `width` and `height` (for example, `height="3rem"` renders 48px tall instead of 52px, and `width="100%"` no longer overflows its parent).
  - The container background changes from `primary.surface` to `neutral.surface`, and the border from `primary.interactive` to `neutral.interactiveHover` (`next-norteui` reuses the Input rest border).
  - A hover state is added (`primary.surface` background, `primary.interactiveHover` border), and dragging uses it instead of `primary.surfaceHighlight` with a `primary.textHigh` border.
  - The icon changes from `20px` to `16px`, the placeholder from bold to regular, and the disabled icon and placeholder from `neutral.interactive` to `neutral.textDisabled`.

  Props and the look in `base`, `dark`, `next` and `next-dark` are unchanged (verified by `yarn check:base-invariance`). Ships as `minor`: Norte UI themes are opt-in and this aligns FileUploader with its Figma contract. ([#657](https://github.com/TiendaNube/nimbus-design-system/pull/657) by [@noecondoleo](https://github.com/noecondoleo))

#### 🎉 New features

- FileUploader: Follows the Norte UI design in `next-norteui` and `next-norteui-dark`: 1px dashed `neutral.interactiveHover` border, `neutral.surface` background, `8px` padding inside `width` and `height`, a new hover state, dragging that looks like hover, a 16px icon, regular placeholder text and `neutral.textDisabled` when disabled; `FileUploader.Overlay` uses a 1px border. Props are unchanged, and so is the look in `base`, `dark`, `next` and `next-dark`. ([#657](https://github.com/TiendaNube/nimbus-design-system/pull/657) by [@noecondoleo](https://github.com/noecondoleo))
- List: In `next-norteui` and `next-norteui-dark` the numbers and bullets use `neutral.textDisabled`, through `@nimbus-ds/styles` theme values. Props are unchanged, and so is the look in other themes. ([#658](https://github.com/TiendaNube/nimbus-design-system/pull/658) by [@noecondoleo](https://github.com/noecondoleo))
- ProgressBar: In `next-norteui` and `next-norteui-dark` the default track uses `neutral.surfaceHighlight`, through `@nimbus-ds/styles` theme values. Props are unchanged, and so is the look in other themes. ([#658](https://github.com/TiendaNube/nimbus-design-system/pull/658) by [@noecondoleo](https://github.com/noecondoleo))
- Textarea: In `next-norteui` the Textarea follows the Norte UI Figma (6px radius, 6px by 8px padding, 20px lines and the Input borders, hover and focus); `next-norteui-dark` takes the same measurements with its current colors, and the API and `base`, `dark`, `next` and `next-dark` are unchanged. ([#655](https://github.com/TiendaNube/nimbus-design-system/pull/655) by [@noecondoleo](https://github.com/noecondoleo))
- Select: In `next-norteui` the Select follows the Norte UI Figma (28px medium, 24px small, 6px radius and the Input borders, hover and focus); `next-norteui-dark` takes the same measurements with its current colors, and the API and `base`, `dark`, `next` and `next-dark` are unchanged. ([#655](https://github.com/TiendaNube/nimbus-design-system/pull/655) by [@noecondoleo](https://github.com/noecondoleo))
- IconButton: `IconButton` and `IconButton.Skeleton` follow the Norte UI design in `next-norteui` and `next-norteui-dark`: `1.75rem` default size, `6px` radius, no border, `neutral.surfaceHighlight` fill with new hover, pressed, disabled and focus states; `backgroundColor="transparent"` and `backgroundColor="ai-generativeSurface"` get their Norte UI states. Props are unchanged and explicit values keep working, except that under Norte UI the default, `transparent` and `ai-generativeSurface` fills own the border, so `borderColor` does not apply with them. With `ai-generativeSurface` and no `color`, the icon uses the AI color. Pressed `ai-generative` uses the `aiGenerativePressed` gradient. Other themes are unchanged. ([#642](https://github.com/TiendaNube/nimbus-design-system/pull/642) by [@noecondoleo](https://github.com/noecondoleo))
- Popover: Follows the Norte UI design with a smaller radius, lighter shadow and tighter default padding, with no change in other themes. ([#637](https://github.com/TiendaNube/nimbus-design-system/pull/637) by [@noecondoleo](https://github.com/noecondoleo))
- Checkbox, Radio and Toggle: Follow the Norte UI Figma in `next-norteui` (states, a 12px label, a darker focus border and a 2px focus ring), with the same props. `next-norteui-dark` takes the 12px label and keeps the current colors, and `base`, `dark`, `next` and `next-dark` are unchanged (opt-in `minor` under Decision 0081). ([#649](https://github.com/TiendaNube/nimbus-design-system/pull/649) by [@noecondoleo](https://github.com/noecondoleo))
- Combobox: Adds the new `Combobox` composite component to choose one or several values by typing, with instant creation, enriched options and hierarchies of up to six levels. ([#636](https://github.com/TiendaNube/nimbus-design-system/pull/636) by [@claude](https://github.com/apps/claude))
- Chip: Adds the optional `removeLabel` prop to name the remove button; its default is unchanged. ([#636](https://github.com/TiendaNube/nimbus-design-system/pull/636) by [@claude](https://github.com/apps/claude))
- Link: Follows the Norte UI Link design in `next-norteui`. The props are unchanged. Visual change for screens rendered with `next-norteui`: the neutral hover goes from `neutral.textDisabled` to `neutral.textHigh`, so it darkens instead of looking disabled. The disabled `Link` keeps `neutral.textDisabled` in every appearance. Not a breaking change under Decision 0081: Norte UI ships as `minor` because the theme is opt-in, and `base`, `dark`, `next` and `next-dark` keep their token and theme values (verified by `yarn check:base-invariance`). `nimbus-link.spec.ts` checks that the neutral hover stays `neutral.textDisabled` in every theme except `next-norteui`. ([#630](https://github.com/TiendaNube/nimbus-design-system/pull/630) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))
- Button: Adds `appearance="success"` and `appearance="warning"` (optional; the default stays `neutral`). In `next-norteui` and `next-norteui-dark` they are filled buttons like `danger`; in other themes they follow the danger Button of that theme with their own tone, with a darker label when pressed. Their label stays at or above 4.5:1 (WCAG AA) at rest, on hover and when pressed in every theme. Visual change for screens rendered with `next-norteui` or `next-norteui-dark`: the `transparent` hover goes from `neutral.surface` to `neutral.surfaceHighlight` and pressed from `neutral.surfaceHighlight` to `neutral.interactive`. `base`, `dark`, `next` and `next-dark` are unchanged (opt-in `minor` under Decision 0081). ([#673](https://github.com/TiendaNube/nimbus-design-system/pull/673) by [@noecondoleo](https://github.com/noecondoleo))
- Declares `@nimbus-ds/styles` as a peer dependency at the version it is released with. The components read styles from that package at runtime, so an older `@nimbus-ds/styles` without the new classes or theme values (for example, without the Button `success` and `warning` classes) is now reported at install time instead of rendering unstyled components. ([#673](https://github.com/TiendaNube/nimbus-design-system/pull/673) by [@noecondoleo](https://github.com/noecondoleo))

#### 🐛 Bug fixes

- Popover: Renders its content inside its own `ThemeProvider` when a page has several of them, instead of in the first one. ([#636](https://github.com/TiendaNube/nimbus-design-system/pull/636) by [@claude](https://github.com/apps/claude))

## 2026-11-17 `5.67.0`

#### 🎉 New features

- Input: In `next-norteui` the Input is 28px tall with a 6px radius, with a white background in every appearance, semantic borders in `interactivePressed` at rest and `textLow` on hover and focus for stronger contrast and a 2px `neutral.interactiveHover` focus ring, through `@nimbus-ds/styles` theme values. `Input.Skeleton` follows the same size. `next-norteui-dark` takes the same height, padding, radius and `Input.Skeleton` size and keeps the current colors. The props are unchanged, and so is the look in `base`, `dark`, `next` and `next-dark`. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the exact previous Input (verified by `yarn check:base-invariance`). ([#634](https://github.com/TiendaNube/nimbus-design-system/pull/634) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-12 `5.66.0`

#### 🎉 New features

- AI gradients: Uses the Norte UI AI gradients in `next-norteui` and `next-norteui-dark` (radial for fills, linear for borders and icons) through `@nimbus-ds/styles` theme values. Other themes are unchanged. ([#622](https://github.com/TiendaNube/nimbus-design-system/pull/622) by [@noecondoleo](https://github.com/noecondoleo))
- Button: Follows the Norte UI Button design in `next-norteui` and `next-norteui-dark`. The props are unchanged. Visual change for screens rendered with `next-norteui` or `next-norteui-dark`: heights go from `1.75rem` / `2rem` / `2.75rem` to `1.5rem` / `1.75rem` / `2rem` (small / medium / large); radius goes from `8px` (`12px` in large) to `6px`; padding goes to `4px 8px` (small) and `4px 12px` (medium and large); the large gap goes from `8px` to `4px`; danger becomes a filled button (`danger.interactive` background, `danger.textHigh` text); the focus ring becomes `2px` `neutral.textLow`; primary and neutral disabled colors change; transparent loses its hover and pressed border; ai-secondary uses AI text and surface colors and a lighter hover glow. `Button.Skeleton` follows the medium Button in the same themes: height `2rem` → `1.75rem`, radius `0.5rem` → `6px`. Pressed `ai-primary` and `ai-secondary` use the `aiGenerativePressed` gradient (unchanged look outside Norte UI). Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the exact previous Button (verified by `yarn check:base-invariance`). ([#628](https://github.com/TiendaNube/nimbus-design-system/pull/628) by [@noecondoleo](https://github.com/noecondoleo))
- Spinner: Adds the `warning-textLow` and `ai-generativeTextLow` values to the `color` prop, used by the Norte UI Spinner `warning` and `AI` colors. Existing colors and the default are unchanged. ([#631](https://github.com/TiendaNube/nimbus-design-system/pull/631) by [@noecondoleo](https://github.com/noecondoleo))

#### 💡 Others

- Icon: The `ai-generative` color reads its SVG gradient stops from `gradients.aiGenerativeLinearInteractive`. ([#622](https://github.com/TiendaNube/nimbus-design-system/pull/622) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-05 `5.65.0`

#### 🎉 New features

- Next: Adds the `@nimbus-ds/components/next` subpath export (`packages/react/next`) for coexisting next-generation component evolutions. ([#597](https://github.com/TiendaNube/nimbus-design-system/pull/597) by [@harrytiendanube](https://github.com/harrytiendanube))
- Icon: Adds the `ai-generativeTextLow` color, used by the Norte UI `AI` icon in `surface` mode. ([#616](https://github.com/TiendaNube/nimbus-design-system/pull/616) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))
- Badge: Adds the `ai-generative` appearance, and uses the Norte UI Figma colors in the `next-norteui` theme: stronger `surface` backgrounds, tone `surface` backgrounds in `light`, and `interactivePressed` dots for `success`, `warning`, `danger` and `ai-generative`. Other themes are unchanged. ([#623](https://github.com/TiendaNube/nimbus-design-system/pull/623) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

#### 💡 Others

- Title: Uses the theme `fontWeight.title` token (`600` in existing themes, `500` in Norte UI) when no `fontWeight` prop is passed, keeping existing themes unchanged. ([#617](https://github.com/TiendaNube/nimbus-design-system/pull/617) by [@noecondoleo](https://github.com/noecondoleo))
- Thumbnail: The background now uses `components.thumbnail.background` (`neutral.surfaceHighlight` in `next-norteui`, `neutral.surfaceDisabled` in the existing themes, which stay unchanged), aligned with the Norte UI Figma. ([#619](https://github.com/TiendaNube/nimbus-design-system/pull/619) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))
- Divider: Uses the theme `components.divider.color` token (`neutral.interactive` in Norte UI, `neutral.surfaceHighlight` in existing themes). ([#620](https://github.com/TiendaNube/nimbus-design-system/pull/620) by [@noecondoleo](https://github.com/noecondoleo))
- Tag: Removes the borders and uses lighter tone backgrounds in the `next-norteui` theme, aligned with the Norte UI Figma. Other themes are unchanged. ([#621](https://github.com/TiendaNube/nimbus-design-system/pull/621) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))
- Chip: Aligns `Chip` styles with the Norte UI Figma in the `next-norteui` theme via `components.chip` theme values while keeping existing themes unchanged. ([#624](https://github.com/TiendaNube/nimbus-design-system/pull/624) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

## 2026-11-04 `5.64.0`

#### 🎉 New features

- Pagination: Adds the `showInput` prop for a "go to page" input that only accepts digits and takes an out-of-range number to the nearest page, the `labels` prop to translate its texts, a `<nav>` landmark, `aria-current="page"` on the current page, and a compact first / previous / go-to-page / next / last layout below the `md` breakpoint when `pageCount` is 6 or more. Existing consumers with a `pageCount` of 6 or more will see the compact layout on screens narrower than 672px. Fixes the input being overwritten while typing when `activePage` changes externally. ([#585](https://github.com/TiendaNube/nimbus-design-system/pull/585) by [@claude[bot]](https://github.com/apps/claude))
- Icons: Adds the `chevron-first` and `chevron-last` icons, used by `Pagination`. ([#585](https://github.com/TiendaNube/nimbus-design-system/pull/585) by [@claude[bot]](https://github.com/apps/claude))

#### 🐛 Bug fixes

- Restores the complete aggregate JavaScript and declaration artifacts after the incomplete `5.63.1` publication. Pagination from #585 did not ship in aggregate `5.63.0`; this recovery is its first intended stable aggregate release. ([#609](https://github.com/TiendaNube/nimbus-design-system/pull/609) by [@prescillahurbin-tiendanube](https://github.com/prescillahurbin-tiendanube))
- Restores the Accordion rounded-corner fix in the complete aggregate: the first header and last header or body inherit the parent Card radius. ([#605](https://github.com/TiendaNube/nimbus-design-system/pull/605) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

#### 💡 Others

- Behavior change: Existing `Pagination` instances with a `pageCount` of 6 or more now show the compact first / previous / go-to-page / next / last layout below the `md` breakpoint (672px) instead of the page numbers, without any code change; the list is now also wrapped in a `<nav>` element. The API is unchanged. ([#585](https://github.com/TiendaNube/nimbus-design-system/pull/585) by [@claude[bot]](https://github.com/apps/claude))

## 2026-11-04 `5.63.1`

#### 🐛 Bug fixes

- Accordion: Fixes the first header and the last header or body covering the rounded corners of a parent `Card`: they now inherit the container's border radius. ([#605](https://github.com/TiendaNube/nimbus-design-system/pull/605) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

## 2026-08-31 `5.63.0`

#### 🎉 New features

- Select: Adds a `small` size variant. ([#530](https://github.com/TiendaNube/nimbus-design-system/pull/530) by [@noecondoleo](https://github.com/noecondoleo))
- Select: Adds a `size` prop (`medium` | `small`) to `Select.Skeleton` to match the small `Select`. ([#530](https://github.com/TiendaNube/nimbus-design-system/pull/530) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-08-12 `5.62.0`

#### 🛠 Reverted changes

- Title: Reverts the `Text` color palette added in [#496](https://github.com/TiendaNube/nimbus-design-system/pull/496); `color` is again limited to heading-appropriate values, dropping `currentColor`, every `*-surface`, `success-interactive`, `success-interactivePressed`, `neutral-interactive` and `neutral-textDisabled`. The documented default returns to `neutral-textLow`. ([#515](https://github.com/TiendaNube/nimbus-design-system/pull/515) by [@lichademarchi](https://github.com/lichademarchi))

## 2026-08-12 `5.61.1`

#### 🐛 Bug fixes

- Input: Fixes a type error when spreading a shared `Input`-shaped props object (including `prefix`) onto `Input.Password` or `Input.Search`: since [#487](https://github.com/TiendaNube/nimbus-design-system/pull/487) widened `prefix` to a `ReactNode`, `InputBaseProps` was no longer assignable to them. As on `Input`, these subcomponents no longer accept the native RDFa `prefix` attribute. ([#509](https://github.com/TiendaNube/nimbus-design-system/pull/509) by [@claude[bot]](https://github.com/apps/claude))

## 2026-08-07 `5.61.0`

#### 🎉 New features

- Title: Adds support for the `Text` color palette, except `ai-generative`, and corrects the documented default `color` to `neutral-textHigh`. ([#496](https://github.com/TiendaNube/nimbus-design-system/pull/496) by [@lichademarchi](https://github.com/lichademarchi))

#### 🐛 Bug fixes

- Text: Fixes `color="success-interactive"`, which resolved to the `success-textLow` token since [#110](https://github.com/TiendaNube/nimbus-design-system/pull/110). ([#496](https://github.com/TiendaNube/nimbus-design-system/pull/496) by [@lichademarchi](https://github.com/lichademarchi))

## 2026-05-04 `5.59.0`

#### 🎉 New features

- Badge: Adds type="dot" variant. ([#462](https://github.com/TiendaNube/nimbus-design-system/pull/462) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-05-04 `5.57.0` and `5.58.0`

#### 🎉 New features

- Modal: `renderDismissButton` and `zIndex` support. ([#460](https://github.com/TiendaNube/nimbus-design-system/pull/460) by [@joacotornello](https://github.com/joacotornello))

## 2026-03-04 `5.56.0`

#### 🎉 New features

- `ProgressBar`: Added `boxShadow`, `height`, and `backgroundColor` props for enhanced customization. ([#441](https://github.com/TiendaNube/nimbus-design-system/pull/441) by [@joacotornello](https://github.com/joacotornello))

## 2026-03-02 `5.55.1`

#### 🐛 Bug fixes

- `Popover`: Matches FloatingArrow tip radius with Figma design. ([#439](https://github.com/TiendaNube/nimbus-design-system/pull/439) by [@joacotornello](https://github.com/joacotornello))

## 2026-03-02 `5.55.0`

#### 🎉 New features

- `Divider`: Added `primary` appearance variant. ([#438](https://github.com/TiendaNube/nimbus-design-system/pull/438) by [@joacotornello](https://github.com/joacotornello))

## 2026-02-25 `5.54.1`

#### 🐛 Bug fixes

- `Table`: Fixed sticky scrollbar scroll indicators not updating when table columns are dynamically added or removed. ([#435](https://github.com/TiendaNube/nimbus-design-system/pull/435) by [@joacotornello](https://github.com/joacotornello))

## 2026-02-24 `5.54.0`

#### 🎉 New features

- `Toast`: Added `behavior` prop to `ToastProvider` to control how multiple toasts are handled. Use `"single"` to replace the current toast instead of stacking. ([#434](https://github.com/TiendaNube/nimbus-design-system/pull/434) by [@joacotornello](https://github.com/joacotornello))

## 2026-02-23 `5.53.0`

#### 🎉 New features

- Added `success-interactivePressed` color property to `Icon` and `Text` components. ([`#433`](https://github.com/TiendaNube/nimbus-design-system/pull/433) by [`@jetchart-tiendanube`](https://github.com/jetchart-tiendanube))

## 2026-02-12 `5.52.0`

#### 🎉 New features

- Enabled `className` prop forwarding across all atomic and composite components, allowing consumers to pass custom CSS classes. ([#426](https://github.com/TiendaNube/nimbus-design-system/pull/426) by [@joacotornello](https://github.com/joacotornello))

## 2026-02-09 `5.51.0`

#### 🎉 New features

- `ScrollPane`: Added `scrollContainerRef` property to allow passing a ref to the scroll container. ([#414](https://github.com/TiendaNube/nimbus-design-system/pull/414) by [@joacotornello](https://github.com/joacotornello))
- `TimePicker`: New `TimePicker` component for time selection with scroll and dropdown modes, 12h and 24h formats, AM/PM toggle, time constraints, step intervals, keyboard navigation, and full accessibility support. ([#414](https://github.com/TiendaNube/nimbus-design-system/pull/414) by [@joacotornello](https://github.com/joacotornello))

## 2026-02-03 `5.50.0`

#### 🎉 New features

- `Toast`: Added `offset` prop to `ToastProvider` to control vertical positioning from the bottom. Use `"high"` for mobile apps with bottom navigation bars. ([#416](https://github.com/TiendaNube/nimbus-design-system/pull/416) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-23 `5.49.1`

#### 🐛 Bug fixes

- `Table`: Fixed sticky column shadows to only display when content is scrolled underneath them, improving visual consistency during horizontal scrolling. ([#411](https://github.com/TiendaNube/nimbus-design-system/pull/411) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-23 `5.49.0`

#### 🎉 New features

- `Table`: Added `stickyScrollbar` prop to show a sticky scrollbar at the bottom of the viewport when the table overflows horizontally. ([#411](https://github.com/TiendaNube/nimbus-design-system/pull/411) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-21 `5.48.0`

#### 🎉 New features

- Added new `Slider` component for range value selection with dual-thumb interaction, number inputs, keyboard navigation, and full accessibility support. ([#400](https://github.com/TiendaNube/nimbus-design-system/pull/400) by [@vinniimiranda](https://github.com/vinniimiranda))

## 2026-01-19 `5.47.0`

#### 🎉 New features

- `Accordion`: Added `interactive` prop to allow render the Accordion as a static div. ([#409](https://github.com/TiendaNube/nimbus-design-system/pull/409) by [@Pfurno-TN](https://github.com/Pfurno-TN))

## 2026-01-15 `5.46.1`

#### 🐛 Bug fixes

- Fixed DTS generation command to include `--no-check` flag. ([#407](https://github.com/TiendaNube/nimbus-design-system/pull/407) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-14 `5.46.0`

#### 🎉 New features

- Added support for React 19 in peer dependencies. ([#404](https://github.com/TiendaNube/nimbus-design-system/pull/404) by [@joacotornello](https://github.com/joacotornello))

#### 📚 3rd party library updates

- Updated `@floating-ui/react@0.27.5`. ([#403](https://github.com/TiendaNube/nimbus-design-system/pull/403) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-08 `5.45.0`

#### 🎉 New features

- `Modal`: Added `tag` property to `Modal.Header` component to display a tag next to the title. ([#401](https://github.com/TiendaNube/nimbus-design-system/pull/401) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-23 `5.44.0`

#### 🎉 New features

- `Table`: Allow table layout to support fixed columns. ([#399](https://github.com/TiendaNube/nimbus-design-system/pull/399) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-23 `5.43.0`

#### 🎉 New features

- `Table`: Added `minWidth` and `maxWidth` props to `Table` component to allow setting the minimum and maximum width of the table. ([#398](https://github.com/TiendaNube/nimbus-design-system/pull/398) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-15 `5.42.0`

#### 🎉 New features

- `Table`: Added `columnLayout` prop to allow column width and grow constraints. ([#393](https://github.com/TiendaNube/nimbus-design-system/pull/393) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-11 `5.41.0`

#### 🎉 New features

- `List`: Added `padding` property to set the padding of the list. ([#390](https://github.com/TiendaNube/nimbus-design-system/pull/390) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-12 `5.40.2`

#### 🐛 Bug fixes

- Fixes `FileUploaderOverlay` component to use the correct text alignment. ([#392](https://github.com/TiendaNube/nimbus-design-system/pull/392) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-11 `5.40.1`

#### 🐛 Bug fixes

- Fixes `FileUploader` to use `asOverlay` property to render a custom overlay when dragging files over the uploader. Better API usage. ([#388](https://github.com/TiendaNube/nimbus-design-system/pull/388) by [@joacotornello](https://github.com/joacotornello))
- Fixes `FileUploaderOverlay` component to use the correct background color and border color. ([#388](https://github.com/TiendaNube/nimbus-design-system/pull/388) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-09 `5.40.0`

#### 🎉 New features

- `FileUploader`: Added `dragOverlay` property to render a custom overlay when dragging files over the uploader. ([#387](https://github.com/TiendaNube/nimbus-design-system/pull/387) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-02 `5.39.0`

#### 🎉 New features

- `Checkbox`: Added `aiGenerated` property to highlight the checkbox with gradient border and AI-specific focus ring when its value was generated by AI. ([#386](https://github.com/TiendaNube/nimbus-design-system/pull/386) by [@jffs](https://github.com/jffs))

## 2025-12-01 `5.38.1`

#### 🐛 Bug fixes

- `ScrollPane`: Fixed focus ring styles to match design system. ([#385](https://github.com/TiendaNube/nimbus-design-system/pull/385) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-12 `5.38.0`

#### 🎉 New features

- `ScrollPane`: Added `enableGrabScroll` property to enable grab scroll functionality. ([#382](https://github.com/TiendaNube/nimbus-design-system/pull/382) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-13 `5.37.0`

#### 🎉 New features

- Added `large` size to `Button` component. ([#380](https://github.com/TiendaNube/nimbus-design-system/pull/380) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-11 `5.36.0`

#### 🎉 New features

- `Accordion`: Added controlled mode support allowing external state management of accordion selection. ([#381](https://github.com/TiendaNube/nimbus-design-system/pull/381) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-11 `5.35.1`

#### 🐛 Bug fixes

- `Box`: Fixed `active` dynamic property getting overridden by `hover` property. ([#379](https://github.com/TiendaNube/nimbus-design-system/pull/379) by [@joacotornello](https://github.com/joacotornello))
- `Box`: Improved accessibility of `Box` component when rendered as `button`. ([#379](https://github.com/TiendaNube/nimbus-design-system/pull/379) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-11 `5.35.0`

#### 🎉 New features

- `FileUploader`: Adds drag and drop support to the component. ([#378](https://github.com/TiendaNube/nimbus-design-system/pull/378) by [@joacotornello](https://github.com/joacotornello))
- `FileUploader`: Adds `onDrop`, `onDropReject` and `onDropSuccess` callbacks to the component. ([#378](https://github.com/TiendaNube/nimbus-design-system/pull/378) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-10 `5.34.0`

#### 🎉 New features

- `Text`: Added `textOverflow`, `whiteSpace`, and `overflow` properties to `Text` component. ([#376](https://github.com/TiendaNube/nimbus-design-system/pull/376) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-10 `5.33.0`

#### 🎉 New features

- `Icon`: Added `ai-gradientPurpleHigh` color to the colors. ([#375](https://github.com/TiendaNube/nimbus-design-system/pull/375) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-03 `5.32.2`

#### 🐛 Bug fixes

- `Popover`: Fixed `onVisibility` callback to properly trigger when popover visibility changes. ([#373](https://github.com/TiendaNube/nimbus-design-system/pull/373) by [@joacotornello](https://github.com/joacotornello))

## 2025-10-22 `5.32.1`

#### 🐛 Bug fixes

- `Tooltip`: Fixed tooltip arrow color to match the design system ([#368](https://github.com/TiendaNube/nimbus-design-system/pull/368) by [@joacotornello](https://github.com/joacotornello))

## 2025-10-21 `5.32.0`

#### 🎉 New features

- Added `SplitButton` composite component with primary button and dropdown menu. ([#367](https://github.com/TiendaNube/nimbus-design-system/pull/367) by [@joacotornello](https://github.com/joacotornello))

## 2025-10-17 `5.31.0`

#### 🎉 New features

- `Button`: Added `size` property with support for `small` and `medium` sizes to provide more flexible button sizing options. ([#365](https://github.com/TiendaNube/nimbus-design-system/pull/365) by [@joacotornello](https://github.com/joacotornello))

## 2025-10-02 `5.30.0`

#### 🎉 New features

- `Textarea`: Added boolean prop `aiGenerated` to highlight AI-filled values without changing APIs. It applies the AI generative border, white background and a pink focus ring. ([#364](https://github.com/TiendaNube/nimbus-design-system/pull/364) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-26 `5.29.0`

#### 🎉 New features

- `Text`: Added `ai-generative` appearance to highlight AI-generated content using Nimbus AI gradient style. ([#363](https://github.com/TiendaNube/nimbus-design-system/pull/363) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-25 `5.28.0`

#### 🎉 New features

- Added `ai-generative` appearance and `aiGenerated` property to `Select` component to match Nimbus AI gradient style. ([#361](https://github.com/TiendaNube/nimbus-design-system/pull/361) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-23 `5.27.0`

#### 🎉 New features

- Added `autoGrow` property to `Textarea` component, which allows the textarea to grow with content up to the new `maxLines` limit (if provided) and then scroll. Also added `minLines` property to set the minimum height of the textarea to the given number of lines. ([#357](https://github.com/TiendaNube/nimbus-design-system/pull/357) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-23 `5.26.0`

#### 🎉 New features

- Created `divider` new atomic component. ([#356](https://github.com/TiendaNube/nimbus-design-system/pull/356) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-22 `5.25.0`

#### 🎉 New features

- Added `ai-generative` appearance to `Tag` component to match Nimbus AI gradient style. ([#355](https://github.com/TiendaNube/nimbus-design-system/pull/355) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-17 `5.24.0`

#### 🎉 New features

- Added `ai-generative` appearance to `IconButton` component to match Nimbus AI gradient style. ([#353](https://github.com/TiendaNube/nimbus-design-system/pull/353) by [@joacotornello](https://github.com/joacotornello))
- Added `ai-generative` appearance to `Button` component to match Nimbus AI gradient style. ([#353](https://github.com/TiendaNube/nimbus-design-system/pull/353) by [@joacotornello](https://github.com/joacotornello))
- Several components received `:hover` and `:active` properties to improve hover and active states. ([#353](https://github.com/TiendaNube/nimbus-design-system/pull/353) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-16 `5.23.0`

#### 🎉 New features

- `Box`: Added `ai-generative-interactive` and `ai-generative-interactive-border` options to `background` property, and `aiFocus` option to `boxShadow` property. ([#352](https://github.com/TiendaNube/nimbus-design-system/pull/352) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-15 `5.22.0`

#### 🎉 New features

- Added `ai-generative` appearance to `Textarea` component. ([#351](https://github.com/TiendaNube/nimbus-design-system/pull/351) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-15 `5.21.3`

#### 🐛 Bug fixes

- Improved `Toggle` styles to match design requirements. ([#330](https://github.com/TiendaNube/nimbus-design-system/pull/330) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-15 `5.21.2`

#### 🐛 Bug fixes

- Restored `FloatingOverlay` to be a sibling of the content, to avoid breaking consumers that were modifying via custom styling the component. This will be reverted in the next major version, or when consumers fixes their custom styling. ([#349](https://github.com/TiendaNube/nimbus-design-system/pull/349) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-10 `5.21.1`

#### 💡 Others

- `ScrollPane`: Added support for flex container props and grid display. ([#347](https://github.com/TiendaNube/nimbus-design-system/pull/347) by [@mrolando-tn](https://github.com/mrolando-tn))

## 2025-08-21 `5.21.0`

#### 🎉 New features

- `IconButton`: Added optional `color` prop (defaults to `neutral-textHigh`) to customize inner `Icon` color. ([#334](https://github.com/TiendaNube/nimbus-design-system/pull/334) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-04 `5.20.0`

#### 🎉 New features

- `Chip`: Added `aiGenerated` boolean prop to highlight AI-generated content using Nimbus AI gradient border and AI focus ring, aligned with `Input` behavior. ([#339](https://github.com/TiendaNube/nimbus-design-system/pull/339) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-25 `5.19.0`

#### 🎉 New features

- `Modal` and `Sidebar`: Add optional `root` prop to scope portal and backdrop rendering to a provided element. ([#336](https://github.com/TiendaNube/nimbus-design-system/pull/336) by [@joacotornello](https://github.com/joacotornello))
- `Modal` and `Sidebar`: Add `ignoreAttributeName` prop to allow customizing the attribute name used to ignore outside clicks. Also added `closeOnOutsidePress`, a function that receives the event and returns a boolean to determine if the event should be ignored. ([#336](https://github.com/TiendaNube/nimbus-design-system/pull/336) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-20 `5.18.0`

#### 🎉 New features

- `Input`: Added new `ai-generative` appearance to align with Nimbus AI gradient visuals. ([#333](https://github.com/TiendaNube/nimbus-design-system/pull/333) by [@joacotornello](https://github.com/joacotornello))
- `Input`: Added `aiGenerated` boolean prop to highlight AI-filled values without changing existing focus behavior. ([#333](https://github.com/TiendaNube/nimbus-design-system/pull/333) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-14 `5.17.3`

#### 💡 Others

- `Popover`: Added Storybook examples for controlled usage with `visible` and `onVisibility`, including a table pattern to ensure only one Popover is open at a time. Clarifies recommended approach related to [Issue #251](https://github.com/TiendaNube/nimbus-design-system/issues/251). ([#331](https://github.com/TiendaNube/nimbus-design-system/pull/331) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-12 `5.17.2`

#### 🐛 Bug fixes

- Added `disabled` state to `Toggle` component. ([#330](https://github.com/TiendaNube/nimbus-design-system/pull/330) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-04 `5.17.1`

#### 🐛 Bug fixes

- Rename `ai-interactive` to `ai-generative` in `Icon` component. ([#327](https://github.com/TiendaNube/nimbus-design-system/pull/327) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-04 `5.17.0`

#### 🎉 New features

- Added `fullWidth` property to the `Button` component. ([#322](https://github.com/TiendaNube/nimbus-design-system/pull/322) by [@joacotornello](https://github.com/joacotornello))

## 2025-07-31 `5.16.0`

#### 🎉 New features

- Created new component ProgressBar. ([#323](https://github.com/TiendaNube/nimbus-design-system/pull/323) by [@joacotornello](https://github.com/joacotornello))

## 2025-07-30 `5.15.0`

#### 🎉 New features

- Added `ai-interactive` appearance to `Icon` component. ([#321](https://github.com/TiendaNube/nimbus-design-system/pull/321) by [@joacotornello](https://github.com/joacotornello))

## 2025-07-28 `5.14.0`

#### 🎉 New features

- Created `ScrollPane` new composite component with gradient overlays, optional navigation arrows, scroll-to-item functionality, support for both horizontal and vertical scrolling, scrollbar control, full accessibility support, and responsive design. ([#319](https://github.com/TiendaNube/nimbus-design-system/pull/319) by [@joacotornello](https://github.com/joacotornello))
- `SegmentedControl`: Improved scalability by adding a new context system without breaking the existing API. Enhanced internal architecture for better performance and maintainability. ([#319](https://github.com/TiendaNube/nimbus-design-system/pull/319) by [@joacotornello](https://github.com/joacotornello))

## 2025-07-24 `5.13.0`

#### 🎉 New features

- `Popover`: Added `renderOverlay` property to render an invisible overlay that prevents accidental clicks on elements behind the popover when enabled. This improves UX by providing click protection without visual interference. ([#316](https://github.com/TiendaNube/nimbus-design-system/pull/316) by [@harrytiendanube](https://github.com/harrytiendanube))

## 2025-07-10 `5.12.1`

#### 🐛 Bug fixes

- `Button`: Adjusted button height from `2.125rem` to `2rem` to match design specifications. ([#310](https://github.com/TiendaNube/nimbus-design-system/pull/310) by [@joacotornello](https://github.com/joacotornello))

## 2025-06-09 `5.12.0`

#### 🎉 New features

- Created `Stepper` new composite component. ([#297](https://github.com/TiendaNube/nimbus-design-system/pull/297) by [@joacotornello](https://github.com/joacotornello))

## 2025-06-04 `5.11.1`

#### 🎉 New features

- Mapped `component-props.json` bundle file to the build output in webpack configuration file. ([#296](https://github.com/TiendaNube/nimbus-design-system/pull/296) by [@joacotornello](https://github.com/joacotornello))

## 2025-05-12 `5.11.0`

#### 🎉 New features

- Created `SegmentedControl` new composite component. ([#290](https://github.com/TiendaNube/nimbus-design-system/pull/290) by [@joacotornello](https://github.com/joacotornello))

## 2025-05-09 `5.10.1`

#### 🐛 Bug fixes

- `Thumbnail.Skeleton`: `width` support is extended to include percentages and 100% is defined as default, just like `Thumbnail`. ([Issue](https://github.com/TiendaNube/nimbus-design-system/discussions/248)) ([#289](https://github.com/TiendaNube/nimbus-design-system/pull/289) by [@harrytiendanube](https://github.com/harrytiendanube))

## 2025-04-03 `5.10.0`

#### 🎉 New features

- `Tabs`: Adds Controlled component support, with the new `selected` and `onTabSelect` props. ([#282](https://github.com/TiendaNube/nimbus-design-system/pull/282) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-25 `5.9.0`

#### 🎉 New features

- Added `textDecoration` property to `Text` component. ([#279](https://github.com/TiendaNube/nimbus-design-system/pull/279) by [@guidobotta](https://github.com/guidobotta))
- Added `line-through` option to `textDecoration` property. ([#279](https://github.com/TiendaNube/nimbus-design-system/pull/279) by [@guidobotta](https://github.com/guidobotta))

## 2025-03-20 `5.8.1` and `5.8.2`

#### 🐛 Bug fixes

- Rebuild after failed release. ([#277](https://github.com/TiendaNube/nimbus-design-system/pull/277) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-18 `5.8.0`

#### 🎉 New features

- Adds `use-client` directive to the build output in order to support NextJS applications. ([#276](https://github.com/TiendaNube/nimbus-design-system/pull/276) by [@joacotornello](https://github.com/joacotornello))

- Implemented new webpack configuration to move useful files into the build output directory and inject the `use client` directive. ([#276](https://github.com/TiendaNube/nimbus-design-system/pull/276) by [@joacotornello](https://github.com/joacotornello))

### 💡 Others

- Rebuild after build process changes to add support for modular imports and Server Components. ([#276](https://github.com/TiendaNube/nimbus-design-system/pull/276) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-07 `5.7.2`

#### 💡 Others

#### 🐛 Bug fixes

- Docgen process won't break if some of the builds fails in between ([#272](https://github.com/TiendaNube/nimbus-design-system/pull/272) by [@joacotornello](https://github.com/joacotornello))

#### 💡 Others

- Added docs. ([#272](https://github.com/TiendaNube/nimbus-design-system/pull/272) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-03 `5.7.1`

### 🎉 New features

- The `renderItem` property is added to the `Pagination` component, to be able to have the link functionality in the buttons. ([#269](https://github.com/TiendaNube/nimbus-design-system/pull/269) by [@hrchioest](https://github.com/hrchioest))

## 2025-02-27 `5.5.6`

#### 🐛 Bug fixes

- Fixed `Tooltip` overflow when screen size is small enough. ([#268](https://github.com/TiendaNube/nimbus-design-system/pull/268) by [@joacotornello](https://github.com/joacotornello))

#### 🐛 New features

- `Tooltip`: Adds support for maxWidth prop. ([#268](https://github.com/TiendaNube/nimbus-design-system/pull/268) by [@joacotornello](https://github.com/joacotornello))

## 2024-12-18 `5.5.5`

#### 🐛 Bug fixes

- We detected that the content of the Tabs, when set to full, was not centered but aligned to the left. ([#261](https://github.com/TiendaNube/nimbus-design-system/pull/261) by [@harrytiendanube](https://github.com/harrytiendanube) )
- Made `onDismiss` property optional for `Modal` component. If `onDismiss` is not provided, the modal can no longer be closed by clicking outside or pressing the close button
- Removed the close button (X) from `Modal` component when `onDismiss` is not provided. ([#246](https://github.com/TiendaNube/nimbus-design-system/pull/246) by [@dommirr](https://github.com/dommirr))

## 2024-04-22 `5.5.4`

### 💡 Others

- Trigger `onClick` only when close icon is pressed on `Chip` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/240) by [@nachozullo](https://github.com/nachozullo))
- Added `lockScroll` to prevent scroll outside of the body of `Sidebar` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/240) by [@nachozullo](https://github.com/nachozullo))

## 2024-03-18 `5.5.3`

### 🐛 Bug fixes

- Added `RemoveScroll` component from `react-remove-scroll` library to prevent scroll resetting on the body of the `Sidebar` component. ([#233](https://github.com/TiendaNube/nimbus-design-system/pull/233) by [@juanchigallego](https://github.com/juanchigallego))
- Added `needRemoveScroll` optional prop to `Sidebar` component. ([#233](https://github.com/TiendaNube/nimbus-design-system/pull/233) by [@juanchigallego](https://github.com/juanchigallego))
- Fixed type bug on expected icon and text color values on `Toast` component. ([#233](https://github.com/TiendaNube/nimbus-design-system/pull/233) by [@juanchigallego](https://github.com/juanchigallego))

### 📚 3rd party library updates

- Added `react-remove-scroll@2.5.7` to `Sidebar` component. ([#233](https://github.com/TiendaNube/nimbus-design-system/pull/233) by [@juanchigallego](https://github.com/juanchigallego))

## 2024-03-01 `5.4.2`

### 🎉 New features

- Add `neutral-background` option to `color` properties on `Title` component. ([#224](https://github.com/TiendaNube/nimbus-design-system/pull/224) by [@juanchigallego](https://github.com/juanchigallego))

## 2024-02-07 `5.4.1`

### 🐛 Bug fixes

- Added `lineClamp` and `wordBreak` properties to `Chip` Text to allow overflowing text to hide instead of breaking into lines. ([#220](https://github.com/TiendaNube/nimbus-design-system/pull/220) by [@juanchigallego](https://github.com/juanchigallego))

## 2024-01-18 `5.4.0`

### 🎉 New features

- Add `labelContent` prop to `Tabs.Item` subcomponent to include a child node on the tab button. ([#216](https://github.com/TiendaNube/nimbus-design-system/pull/216) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-12-22 `5.3.2`

#### 🎉 New features

- Update `Checkbox`, `Chip`, `IconButton`, `Radio`, `Toggle` and `Alert` packages with new color tokens from `@nimbus-ds/tokens` package. ([#215](https://github.com/TiendaNube/nimbus-design-system/pull/215) by [@juanchigallego](https://github.com/juanchigallego))
- Changed default color to `neutral-textHigh` and default weight to `bold` on `Title` component. ([#215](https://github.com/TiendaNube/nimbus-design-system/pull/215) by [@juanchigallego](https://github.com/juanchigallego))
- Changed default title size to `h4` on `CardHeader` and `ModalHeader` components. ([#215](https://github.com/TiendaNube/nimbus-design-system/pull/215) by [@juanchigallego](https://github.com/juanchigallego))
- Changed default title size to `h2` on `SidebarHeader` component. ([#215](https://github.com/TiendaNube/nimbus-design-system/pull/215) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-12-15 `5.3.1`

#### 🐛 Bug fixes

- Fixed bug where value was not being updated.([#203](https://github.com/TiendaNube/nimbus-design-system/pull/212) by [@vrlopess](https://github.com/vrlopess))

## 2023-10-30 `5.3.0`

#### 🎉 New features

- Added new `MultiSelect` component. ([#203](https://github.com/TiendaNube/nimbus-design-system/pull/203) by [@juniorconquista](https://github.com/juniorconquista))

#### 🐛 Bug fixes

- Fixed bug where the theme change did not reflect the color change in the component `Popover`.([#203](https://github.com/TiendaNube/nimbus-design-system/pull/203) by [@juniorconquista](https://github.com/juniorconquista))
- Fixed bug where the theme change did not reflect the color change in the component `Tooltip`.([#203](https://github.com/TiendaNube/nimbus-design-system/pull/203) by [@juniorconquista](https://github.com/juniorconquista))
- Fixed bug where the theme change did not reflect the color change in the component `Modal`.([#203](https://github.com/TiendaNube/nimbus-design-system/pull/203) by [@juniorconquista](https://github.com/juniorconquista))
- Fixed bug where the theme change did not reflect the color change in the component `Sidebar`.([#203](https://github.com/TiendaNube/nimbus-design-system/pull/203) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-10-13 `5.2.1`

#### 🎉 New features

- Added `arrow` property to the Component `Tooltip` API. ([#196](https://github.com/TiendaNube/nimbus-design-system/pull/196) by [@juniorconquista](https://github.com/juniorconquista))
- Added `maxWidth` and `matchReferenceWidth` properties to the Component `Popover` API. ([#196](https://github.com/TiendaNube/nimbus-design-system/pull/196) by [@juniorconquista](https://github.com/juniorconquista))

#### 🐛 Bug fixes

- Fixed bug where the maximum width of the popover exceeded the maximum size of a screen to the Component `Popover`. ([#196](https://github.com/TiendaNube/nimbus-design-system/pull/196) by [@juniorconquista](https://github.com/juniorconquista))
- Removed fixed minimum width so that the minimum width respects the content of the popover to the Component `Popover`. ([#196](https://github.com/TiendaNube/nimbus-design-system/pull/196) by [@juniorconquista](https://github.com/juniorconquista))
- Fixed arrow positioning to the Component `Popover`. ([#196](https://github.com/TiendaNube/nimbus-design-system/pull/196) by [@juniorconquista](https://github.com/juniorconquista))
- Fixed the positioning of the popover so that if it does not fit in the chosen position, it automatically moves to a position that has positioning space to the Component `Popover`. ([#196](https://github.com/TiendaNube/nimbus-design-system/pull/196) by [@juniorconquista](https://github.com/juniorconquista))

#### 📚 3rd party library updates

- Updated `@floating-ui/react@0.26.0`. ([#195](https://github.com/TiendaNube/nimbus-design-system/pull/195) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-08-04 `5.2.0`

#### 🎉 New features

- Added `fontSize` property to the Component `Box` API. ([#184](https://github.com/TiendaNube/nimbus-design-system/pull/184) by [@juniorconquista](https://github.com/juniorconquista))
- Added `fontWeight` property to the Component `Box` API. ([#184](https://github.com/TiendaNube/nimbus-design-system/pull/184) by [@juniorconquista](https://github.com/juniorconquista))
- Added `lineHeight` property to the Component `Box` API. ([#184](https://github.com/TiendaNube/nimbus-design-system/pull/184) by [@juniorconquista](https://github.com/juniorconquista))
- Added `textAlign` property to the Component `Box` API. ([#184](https://github.com/TiendaNube/nimbus-design-system/pull/184) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-07-11 `5.1.1`

#### 🎉 New features

- Added `ref` property to `Select` component API. ([#180](https://github.com/TiendaNube/nimbus-design-system/pull/180) by [@juniorconquista](https://github.com/juniorconquista)).
- Added `ref` property to `Textarea` component API. ([#180](https://github.com/TiendaNube/nimbus-design-system/pull/180) by [@juniorconquista](https://github.com/juniorconquista)).

#### 🐛 Bug fixes

- Adding extra right padding to the modal title to prevent the title from getting overlaid by the close button. ([#179](https://github.com/TiendaNube/nimbus-design-system/pull/179) by [@juniorconquista](https://github.com/juniorconquista))

#### 📚 3rd party library updates

- Updated `@floating-ui/react@0.24.6`. ([#179](https://github.com/TiendaNube/nimbus-design-system/pull/179) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-06-13 `5.1.0`

### 🎉 New features

- Added `Padding` property to the Component `Card.Header`. ([#169](https://github.com/TiendaNube/nimbus-design-system/pull/169) by [@juniorconquista](https://github.com/juniorconquista))
- Added `Padding` property to the Component `Card.Footer`. ([#169](https://github.com/TiendaNube/nimbus-design-system/pull/169) by [@juniorconquista](https://github.com/juniorconquista))
- Added `Padding` property to the Component `Modal.Header`. ([#169](https://github.com/TiendaNube/nimbus-design-system/pull/169) by [@juniorconquista](https://github.com/juniorconquista))
- Added `Padding` property to the Component `Modal.Footer`. ([#169](https://github.com/TiendaNube/nimbus-design-system/pull/169) by [@juniorconquista](https://github.com/juniorconquista))
- Added `wordBreak` property to the Component `Text` API. ([#169](https://github.com/TiendaNube/nimbus-design-system/pull/169) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-05-23 `5.0.0`

#### 🛠 Breaking changes

- Changed the dynamic sending option of the `zIndex` property to use `zIndex` in the `Popover` component API. ([#162](https://github.com/TiendaNube/nimbus-design-system/pull/162) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-05-22 `4.4.0`

### 🎉 New features

- Added new `lineClamp` property on `Text` component. ([#157](https://github.com/TiendaNube/nimbus-design-system/pull/157) by [@juanchigallego](https://github.com/juanchigallego))

### 🐛 Bug fixes

- Fixes a bug on `Modal` component where focus wasn't correctly moved to the modal dialog when pressing tab key. ([#157](https://github.com/TiendaNube/nimbus-design-system/pull/157) by [@juanchigallego](https://github.com/juanchigallego))

### 📚 3rd party library updates

- Removed `@floating-ui/react-dom-interactions`. ([#157](https://github.com/TiendaNube/nimbus-design-system/pull/157) by [@juanchigallego](https://github.com/juanchigallego))
- Added `@floating-ui/react`. ([#157](https://github.com/TiendaNube/nimbus-design-system/pull/157) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-05-08 `4.3.0`

### 🎉 New features

- Added `padding` property to the Component `Accordion.Body`. ([#156](https://github.com/TiendaNube/nimbus-design-system/pull/156) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-05-02 `4.2.1`

### 🎉 New features

- Added responsive conditions to `Title` component properties. ([#152](https://github.com/TiendaNube/nimbus-design-system/pull/152) by [@juanchigallego](https://github.com/juanchigallego))

#### 🐛 Bug fixes

- Omit `content` HTML prop on `Popover` API. ([#152](https://github.com/TiendaNube/nimbus-design-system/pull/152) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-04-24 `4.2.0`

#### 🎉 New features

- Added `ref` property to `Input` component API. ([#151](https://github.com/TiendaNube/nimbus-design-system/pull/151) by [@juniorconquista](https://github.com/juniorconquista)).
- Added `ref` property to `Input.Password` component API. ([#151](https://github.com/TiendaNube/nimbus-design-system/pull/151) by [@juniorconquista](https://github.com/juniorconquista)).
- Added `ref` property to `Input.Search` component API. ([#151](https://github.com/TiendaNube/nimbus-design-system/pull/151) by [@juniorconquista](https://github.com/juniorconquista)).

## 2023-04-13 `4.1.1`

#### 🎉 New features

- Added renderProps functionality to the component `Popover` so that it is possible to obtain the internal state of the popover in the component's children. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))
- Added responsive conditions to `Text` component properties. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))

#### 🐛 Bug fixes

- Removed additional margin generated in component `Card` when using subcomponent `Card.Header` without a `Card.Footer`. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))
- Removed hover effect on `IconButton` component when disabled. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))
- Added side spacing to `Modal` component. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))
- Fixed bug in `Select` component where clicking on arrow icon didn't work. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-04-10 `4.1.0`

#### 💡 Others

- Changed `maxWidth` type description to reflect on prop documentation `Modal` component. ([#141](https://github.com/TiendaNube/nimbus-design-system/pull/141) by [@diegopsilverio](https://github.com/diegopsilverio))

## 2023-04-03 `4.0.0`

#### 🛠 Breaking changes

- Refactored shadow tokens in components. ([#139](https://github.com/TiendaNube/nimbus-design-system/pull/139) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-03-31 `3.2.0`

### 🎉 New features

- Added `textDecoration` property to `Box` component API. ([#136](https://github.com/TiendaNube/nimbus-design-system/pull/106) by

### 🐛 Bug fixes

- Add missing dependency for `@nimbus-ds/icon` external package on `Select` component. ([#136](https://github.com/TiendaNube/nimbus-design-system/pull/136) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-03-24 `3.1.0`

### 🐛 Bug fixes

- Adjusted internal spacing of components when the alert does not have the removal function. ([#134](https://github.com/TiendaNube/nimbus-design-system/pull/134) by [@juniorconquista](https://github.com/juniorconquista))

### 💡 Others

- Adjusted the `Box` component properties interface to use `ComponentPropsWithRef` and include the `as` prop in the output interface. ([#134](https://github.com/TiendaNube/nimbus-design-system/pull/134) by [@juniorconquista](https://github.com/juniorconquista))
- Adjusted the `Button` component properties interface to use `ComponentPropsWithRef` and include the `as` prop in the output interface. ([#134](https://github.com/TiendaNube/nimbus-design-system/pull/134) by [@juniorconquista](https://github.com/juniorconquista))
- Adjusted the `Link` component properties interface to use `ComponentPropsWithRef` and include the `as` prop in the output interface. ([#134](https://github.com/TiendaNube/nimbus-design-system/pull/134) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-03-27 `3.0.1`

### 🐛 Bug fixes

- Fixes bug where `Select.Option` subcomponent would not render the HTML option elements on IOS devices. ([#129](https://github.com/TiendaNube/nimbus-design-system/pull/129) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-03-10 `3.0.0`

### 🛠 Breaking changes

- Changed the `backgroundColor` properties to `primary-interactive`, `primary-surface`, `primary-surfaceHighlight`, `primary-textLow`, `success-interactive`, `success-surface`, `success-surfaceHighlight`, `success-textLow`, `warning-interactive`, `warning-surface`, `warning-surfaceHighlight`, `warning-textLow`, `danger-interactive`, `danger-surface`, `danger-surfaceHighlight`, `danger-textLow`, `neutral-background`, `neutral-interactive`, `neutral-surface`, `neutral-surfaceHighlight`, `neutral-surfaceDisabled` and `neutral-textLow` on `Box` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `color` properties to `primary-interactive`, `primary-surface`, `primary-surfaceHighlight`, `primary-textLow`, `success-interactive`, `success-surface`, `success-surfaceHighlight`, `success-textLow`, `warning-interactive`, `warning-surface`, `warning-surfaceHighlight`, `warning-textLow`, `danger-interactive`, `danger-surface`, `danger-surfaceHighlight`, `danger-textLow`, `neutral-background`, `neutral-interactive`, `neutral-surface`, `neutral-surfaceHighlight`, `neutral-surfaceDisabled` and `neutral-textLow` on `Box` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `borderColor` properties to `primary-interactive`, `primary-surface`, `primary-surfaceHighlight`, `success-interactive`, `success-surface`, `success-surfaceHighlight`, `warning-interactive`, `warning-surface`, `warning-surfaceHighlight`, `danger-interactive`, `danger-surface`, `danger-surfaceHighlight`, `neutral-interactive`, `neutral-surface` and `neutral-surfaceHighlight` on `Box` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `color` properties to `primary-interactive`, `primary-surface`, `primary-textLow`, `success-textLow`, `success-surface`, `warning-interactive`, `warning-surface`, `warning-textLow`, `danger-interactive`, `danger-surface`, `danger-textLow`, `neutral-background`, `neutral-interactive`, `neutral-surface`, `neutral-textLow`, `currentColor`, `success-interactive`, `primary-textHigh`, `success-textHigh`, `warning-textHigh`, `danger-textHigh`, `neutral-textDisabled` and `neutral-textHigh` on `Icon` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `borderColor` properties to `neutral-surface`, `neutral-interactive` and `neutral-surfaceHighlight` on `IconButton` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `backgroundColor` properties to `neutral-interactive`, `neutral-interactiveHover`, `neutral-interactivePressed` and `primary-interactive` on `IconButton` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed appearance property from `neutral.background` to `neutral-background` on `Link` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `backgroundColor` properties to `primary-surfaceHighlight`, `primary-interactiveHover`, `success-surfaceHighlight`, `danger-surfaceHighlight`, `neutral-surfaceHighlight` and `warning-surfaceHighlight` on `Popover` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `color` properties to `primary-surfaceHighlight`, `primary-interactiveHover`, `success-surfaceHighlight`, `danger-surfaceHighlight`, `neutral-surfaceHighlight` and `warning-surfaceHighlight` on `Popover` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `color` properties to `primary-interactive`, `primary-surface`, `primary-textLow`, `success-textLow`, `success-surface`, `danger-interactive`, `danger-surface`, `danger-textLow`, `neutral-background`, `neutral-interactive`, `neutral-surface`, `neutral-textLow`, `currentColor` and `success-interactive` on `Spinner` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `color` properties to `primary-interactive`, `primary-surface`, `primary-textLow`, `success-textLow`, `success-surface`, `warning-interactive`, `warning-surface`, `warning-textLow`, `danger-interactive`, `danger-surface`, `danger-textLow`, `neutral-background`, `neutral-interactive`, `neutral-surface`, `neutral-textLow`, `success-interactive`, `primary-textHigh`, `success-textHigh`, `warning-textHigh`, `danger-textHigh`, `neutral-textDisabled` and `neutral-textHigh` on `Text` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `color` properties to `primary-textLow`,`success-textLow`,`warning-textLow`,`danger-textLow`,`neutral-textLow`,`primary-textHigh`,`success-textHigh`,`warning-textHigh`,`danger-textHigh` and `neutral-textHigh` on `Title` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `backgroundColor` properties to `primary-surface`, `primary-surfaceHighlight`, `success-surface`, `success-surfaceHighlight`, `warning-surface`, `warning-surfaceHighlight`, `danger-surface`, `danger-surfaceHighlight`, `neutral-background`, `neutral-surface` and `neutral-surfaceHighlight` on `Card` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `backgroundColor` properties to `neutral-background`, `neutral-surface`, `neutral-surfaceHighlight`, `primary-surface` and `primary-surfaceHighlight` on `Table.Cell` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Changed the `backgroundColor` properties to `neutral-background`, `neutral-surface`, `neutral-surfaceHighlight`, `primary-surface` and `primary-surfaceHighlight` on `Table.Row` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))

### 💡 Others

- Refactored style classes to have more semantic names on `Checkbox` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Chip` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `FileUploader` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Icon` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `IconButton` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Input` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Link` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `List` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Popover` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Radio` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Select` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Spinner` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Skeleton` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Tag` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Text` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Thumbnail` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Title` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Toast` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Toggle` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Tooltip` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Accordion` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Alert` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Card` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Modal` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored style classes to have more semantic names on `Sidebar` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Checkbox` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Chip` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `FileUploader` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Input` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Select` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Thumbnail` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Toast` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Toggle` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Tooltip` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Accordion` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Alert` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Card` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Modal` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Refactored use of `color tokens` in internal components by removing `.` per `-` on `Sidebar` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-24 `2.10.0`

### 🎉 New features

- Added `fontSize`, `fontWeight` and `lineHeight` properties to `Title` component API. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Changed `cursor` property default value to `inherit` on `Icon` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `zIndex`, `minHeight`, `minWidth`, `flexGrow`, `order` and `alignSelf` property to `Box` component API. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `"border-box"` as default value for `boxSizing` property on `Box` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `backgroundImage`, `backgroundPosition`, `backgroundBlendMode`, `backgroundRepeat`, `backgroundSize`, `color`, `minWidth` and `minHeight` properties to `Box` component API. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Changed `fontSize` default value to `base` on `Text` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Changed `lineHeight` default value to `base` on `Text` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Changed `color` default value to `neutral.textLow` on `Text` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `as` prop on `Table.Cell` subcomponente API. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Replaced `size` property with `fontSize` on `Link` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `lineHeight` property to `Link` component API. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `backgroundColor`, `color`, `zIndex`, `height` and `width` property to `Popover` component API. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juniorconquista](https://github.com/juniorconquista))

### 💡 Others

- Replaced font size and line height on `Text` component on `Badge` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Reset font size and line height values on `Text` component to default values on `Checkbox` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Reset color value on `Text` component to default value on `Chip` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Add `lineHeight caption` property on `Text` component on `Chip` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Add `fontSize caption` property on `Text` component on `FileUploader` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Adjust `fontSize` and `color` properties in `Text` component on stories documentation on `Link` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Adjust `fontSize` and `lineHeight` properties in `Text` component on stories documentation on `Tag` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Adjust `Text` component default values on `Toggle` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Adjust `Text` component default values on `Accordion` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Adjust `Text` component default values in stories documentation on `Accordion` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Adjust `fontSize` and `lineHeight` properties in `Text` component on stories documentation on `Card` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Adjust `fontSize` and `lineHeight` properties in `Text` component on stories documentation on `Modal` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Adjust `fontSize` and `lineHeight` properties in `Text` component on stories documentation on `Sidebar` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))

### 🐛 Bug fixes

- Fixed a bug where `rest` condition selector sprinkle would not work in `Table` component. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Fixed a bug where `Pagination` component was not being exported in the package. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-23 `2.9.0`

### 🎉 New features

- Added server side-rendering support to component `Badge`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Box`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Button`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Checkbox`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Chip`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `FileUploader`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Icon`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `IconButton`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Input`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Label`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `List`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Popover`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Radio`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Select`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Skeleton`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Spinner`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Tag`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Text`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Textarea`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Thumbnail`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Tilte`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Toast`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Toggle`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Tooltip`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Accordion`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Alert`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Card`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Modal`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Pagination`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Sidebar`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Table`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))
- Added server side-rendering support to component `Tabs`. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-16 `2.8.0`

### 🎉 New features

- Removed external dependency from `@tiendanube/icons` package to now use inner package `@nimbus-ds/icons` in packages `@nimbus-ds/button`, `@nimbus-ds/chip`, `@nimbus-ds /file-uploader`, `@nimbus-ds/icon`, `@nimbus-ds/icon-button`, `@nimbus-ds/input`, `@nimbus-ds/label`, `@nimbus-ds/link`, `@nimbus-ds/tag`, `@nimbus-ds/thumbnail` and `@nimbus-ds/toast`. ([#94](https://github.com/TiendaNube/nimbus-design-system/pull/#94) by [@juniorconquista](https://github.com/juniorconquista))

### 📚 3rd party library updates

- Removed `@tiendanube/icons@0.3.1`. ([#94](https://github.com/TiendaNube/nimbus-design-system/pull/#94) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-13 `2.7.0`

### 🎉 New features

- Added polymorphic typing support to component `Button`. ([#89](https://github.com/TiendaNube/nimbus-design-system/pull/89) by [@juniorconquista](https://github.com/juniorconquista))
- Added `as` property to the Component `Button`. ([#89](https://github.com/TiendaNube/nimbus-design-system/pull/89) by [@juniorconquista](https://github.com/juniorconquista))
- Added polymorphic typing support to component `Lnk`. ([#89](https://github.com/TiendaNube/nimbus-design-system/pull/89) by [@juniorconquista](https://github.com/juniorconquista))
- Added `as` property to the Component `Lnk`. ([#89](https://github.com/TiendaNube/nimbus-design-system/pull/89) by [@juniorconquista](https://github.com/juniorconquista))

### 💡 Others

- Removed subcomponent `Link.Button`. [#89](https://github.com/TiendaNube/nimbus-design-system/pull/#89) by [@juniorconquista](https://github.com/juniorconquista))
- Removed subcomponent `Button.Link`. [#89](https://github.com/TiendaNube/nimbus-design-system/pull/#89) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-09 `2.3.0`

### 🎉 New features

- Added properties present in the `@nimbus-ds/stack` package to the box component package. ([#83](https://github.com/TiendaNube/nimbus-design-system/pull/83) by [@juniorconquista](https://github.com/juniorconquista))

### 💡 Others

- Deprecated package `@nimbus-ds/stack`. ([#83](https://github.com/TiendaNube/nimbus-design-system/pull/83) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-08 `2.2.0`

### 🎉 New features

- Added polymorphic typing support to component `Box`. ([#81](https://github.com/TiendaNube/nimbus-design-system/pull/81) by [@juniorconquista](https://github.com/juniorconquista))
- Added `as` property to the Component `Box`. ([#81](https://github.com/TiendaNube/nimbus-design-system/pull/81) by [@juniorconquista](https://github.com/juniorconquista))
- Added `auto` margin properties to the Component `Box`. ([#81](https://github.com/TiendaNube/nimbus-design-system/pull/81) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-07 `2.4.0`

### 🎉 New features

- Added new composite `Accordion` component. ([#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-01 `2.3.0`

### 🎉 New features

- Added new composite `Modal` component. ([#77](https://github.com/TiendaNube/nimbus-design-system/pull/77) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-01-27 `2.2.0`

### 🎉 New features

- Added new options to `appearance` property on `Popover` component. ([#76](https://github.com/TiendaNube/nimbus-design-system/pull/76) by [@juanchigallego](https://github.com/juanchigallego))
- Added new options to `appearance` property on `Link` component. ([#76](https://github.com/TiendaNube/nimbus-design-system/pull/76) by [@juanchigallego](https://github.com/juanchigallego))
- Added new properties to `Box` component. ([#76](https://github.com/TiendaNube/nimbus-design-system/pull/76) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-01-09 `2.1.0`

### 🎉 New features

- Added new composite `Table` component. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))

## 2022-12-22 `2.0.0`

### 💡 Others

- Removed direct dependency on package 'nimbus-ds/styles' from compilation of all components. ([#69](https://github.com/TiendaNube/nimbus-design-system/pull/69) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-12-20 `1.1.0`

### 🎉 New features

- Added new composite `Pagination` component. ([#68](https://github.com/TiendaNube/nimbus-design-system/pull/68) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-12-15 `1.0.2`

### 🐛 Bug fixes

- Fixed bug in the `textDecoration` property where the `none` option was not applied when the link contained the `href` property. ([#66](https://github.com/TiendaNube/nimbus-design-system/pull/66) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-12-07 `1.0.0`

### 📚 3rd party library updates

- Added `webpack@5.75.0`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
