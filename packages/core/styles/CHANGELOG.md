# Changelog

Nimbus Styles deprive all styles needed to build nimbus components.

## 2026-12-21 `9.83.0`

#### 🎉 New features

- Avatar: added the `badgeDot` classes for a smaller dot badge without a glyph, 8px on `medium` and 10px on `large` (`components.avatar.badge.<size>.iconSize`), centered on the avatar's edge at the bottom-right, with the same 1px ring. ([#744](https://github.com/TiendaNube/nimbus-design-system/pull/744) by [@noecondoleo](https://github.com/noecondoleo))
- Avatar: added the `outlined` class, a 1px ring in the page background (`components.avatar.badge.ring`) inside the circle, to set it apart from a surface of the same color, such as a selected conversation row. ([#744](https://github.com/TiendaNube/nimbus-design-system/pull/744) by [@noecondoleo](https://github.com/noecondoleo))

#### 🛠 Breaking changes

- Avatar: `components.avatar.badge.medium.size` grows from 12px (`spacing[3]`) to 16px (`spacing[4]`), the same as `large`, so the channel reads at a glance in the Nuvem Chat list. ([#744](https://github.com/TiendaNube/nimbus-design-system/pull/744) by [@noecondoleo](https://github.com/noecondoleo))
- Avatar: the badge content now fills the badge (`width` and `height` 100%) on `medium` and `large` and is clipped to its circle, instead of an icon centered at `components.avatar.badge.<size>.iconSize` (8px or 10px). An svg or img straight in the badge, or the svg inside one wrapper such as `Icon`, takes the full 16px; deeper svgs keep their own size. The ring is 1px instead of 2px, and the logo badge moves to 5px past the avatar's right edge (1px below the bottom edge on `medium`, 1px above it on `large`), so its center sits on the circle's edge. This matches the Nuvem Chat design, where the channel's colored logo fills the badge: pass a full-bleed logo. `iconSize` now sets the size of the new dot badge. Released as `minor` with the dot badge below; the badge shipped in 9.82.0 the same day and has no consumers yet. ([#744](https://github.com/TiendaNube/nimbus-design-system/pull/744) by [@noecondoleo](https://github.com/noecondoleo))

#### 🐛 Bug fixes

- Avatar: `appearance="primary"` no longer draws the 1px `primary.surfaceHighlight` ring, to match the Nuvem Chat design. `components.avatar.primary.borderColor` stays in the theme contract but is no longer used. ([#744](https://github.com/TiendaNube/nimbus-design-system/pull/744) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-18 `9.82.0`

#### 🛠 Breaking changes

- Avatar: `components.avatar.medium` changes in every theme: `size` from `spacing[6]` to `spacing[8]` (24px to 32px), `iconSize` from `spacing[4]` to `spacing[5]` (16px to 20px) and `fontSize` from `body.base` to `body.highlight`. Norte UI drops its 14px `medium` initial override, so the initial is 16px there too. Where a 24px avatar was intended, use `size="small"` (20px). Released as `minor` under a scoped exception to the base invariance gate, since Avatar has no `medium` consumers yet. ([#741](https://github.com/TiendaNube/nimbus-design-system/pull/741) by [@noecondoleo](https://github.com/noecondoleo))

#### 🎉 New features

- Avatar: Adds the `primary` appearance and the corner badge in every theme. `primary` content is `primary.interactive` in the light themes and `primary.textLow` in `dark`, `next-dark` and `next-norteui-dark`, so initials reach 4.5:1 everywhere. ([#741](https://github.com/TiendaNube/nimbus-design-system/pull/741) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-15 `9.81.0`

#### 🎉 New features

- Alert: In `next-norteui` and `next-norteui-dark` the Alert follows the Norte UI design, with no border, tighter spacing, larger corners and smaller text, plus new background colors in `next-norteui`, while other themes look the same. ([#692](https://github.com/TiendaNube/nimbus-design-system/pull/692) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

## 2026-12-14 `9.80.0`

#### 🎉 New features

- SplitButton: Adds the `components.splitButton` theme values (height, padding of each button, focus ring and border, and disabled colors). In `next-norteui` and `next-norteui-dark` both buttons are 28px tall with the 6px Button radius, the primary button uses the Norte UI padding, the focus is a 2px `neutral.interactive` ring outside the button with a 1px `primary.interactivePressed` border, and disabled uses the disabled primary Button fill with no separator. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the look of the previous SplitButton. ([#733](https://github.com/TiendaNube/nimbus-design-system/pull/733) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-11 `9.79.0`

#### 🎉 New features

- Table: Adds the `components.table` theme values (row divider color and cell vertical alignment), `neutral-surfaceDisabled` as a row `backgroundColor`, and rules that only match under a Norte UI theme and follow the closest theme class, as in Card and Modal. A `base` theme adds no class, so one nested inside Norte UI still gets these rules. In `base`, `dark`, `next` and `next-dark` outside a Norte UI theme the values reference the current Table ones and the rules match nothing, so the Table looks exactly as before. In `next-norteui` and `next-norteui-dark` the row dividers are `neutral.surfaceHighlight`, cell content is centered vertically, and the head row is always `neutral.surface`: it has no hover or pressed color and wins over the `backgroundColor` passed to the head row. Also under Norte UI, every enabled `Link` inside the table body is `neutral.textHigh` whatever `appearance` it asks for, a `Text` inside that link takes the link color instead of its own `color`, and the link is underlined on hover and when pressed even with `textDecoration="none"`. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in. `dark`, `next` and `next-dark` keep the exact previous Table, and `base` does too unless a Norte UI theme wraps it. ([#723](https://github.com/TiendaNube/nimbus-design-system/pull/723) by [@noecondoleo](https://github.com/noecondoleo))
- TimePicker: Adds the `components.timePicker` theme values (panel padding and shadow, column height and gap, the colon between the columns, and the option width, padding, text size, text color, hover, current and selected look). In `base`, `dark`, `next` and `next-dark` they reference the current TimePicker values, so the TimePicker looks exactly as before. In `next-norteui` and `next-norteui-dark` the scroll panel has 12px of padding and a 2px `neutral.interactiveHover` outline, each column is 236px tall with 32px options, 2px between them, and no colon, and the options use the 12px caption size with `neutral.textHigh`, a `neutral.surfaceHighlight` hover, a `neutral.surfaceDisabled` chip without a border for the current time and a regular weight when selected, which has no hover or pressed color and keeps the default cursor. The dropdown mode keeps its own height and padding but shares the panel shadow, the option look and the AM/PM gap. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the exact previous TimePicker. ([#717](https://github.com/TiendaNube/nimbus-design-system/pull/717) by [@noecondoleo](https://github.com/noecondoleo))
- Tabs: Adds the `components.tabs` theme values (divider width and color, and the tab height, padding, radius, label color and hover, pressed and focus styles). In `base`, `dark`, `next` and `next-dark` they reference the current Tabs values, so the Tabs look exactly as before. In `next-norteui` and `next-norteui-dark` the row is 37px tall (a 36px tab over a 1px `neutral.interactive` divider), the tabs have 16px side padding and a 20px line height, the inactive label is `neutral.textLow` and turns `neutral.textHigh` on hover, and the hover and pressed backgrounds are `neutral.surfaceDisabled` and `neutral.surfaceHighlight` with 4px top corners. The active indicator sits on the divider, is as wide as the tab without its padding and has 2px top corners; on hover, pressed and keyboard focus the active label and the indicator use `primary.interactiveHover` (`primary.interactivePressed` in `next-norteui-dark`, which keeps the label above 4.5:1 on the dark hover and pressed backgrounds). Keyboard focus (`:focus-visible`) shows a 2px `neutral.textLow` border inside the tab and a 2px `neutral.interactiveHover` ring, and a tab clicked with the mouse shows no ring. In forced-colors mode the focused tab shows a `Highlight` outline instead. The line height, hover color, focus and indicator rules only match under a Norte UI theme and follow the closest theme, as in Card and Modal. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the exact previous Tabs. ([#711](https://github.com/TiendaNube/nimbus-design-system/pull/711) by [@noecondoleo](https://github.com/noecondoleo))
- SegmentedControl: Adds the `components.segmentedControl` theme values (segment height, padding, radius, border width, typography, focus ring, full-width size, the background of each state, the selected shadow and text, and the skeleton size) and a container class whose rule only matches under a Norte UI theme and follows the closest theme, as in Card and Modal: a `dark`, `next` or `next-dark` theme nested inside Norte UI keeps its own look, while a nested `base` theme still gets the Norte UI rule, because `base` adds no theme class. The rule covers up to three nested Norte UI levels. In `base`, `dark`, `next` and `next-dark` the values reference the current SegmentedControl ones and the container class declares nothing, so it looks exactly as before. In `next-norteui` and `next-norteui-dark` the container has a `neutral.surfaceDisabled` background, a 1px `neutral.surfaceHighlight` border and 4px around the segments; segments are 20px tall (24px when full width) with a 4px radius, caption text and no border; the selected segment is a `neutral.background` pill with `primary.interactive` text; hover and pressed change the background instead of the border; and the focus ring is the Input one (2px `neutral.interactiveHover` in `next-norteui`). In `next-norteui` the selected segment also has the level 2 shadow in `neutral.interactiveHover`; `next-norteui-dark` has no shadow. In forced-colors mode, where box shadows are dropped, the focused segment gets a 2px `Highlight` outline and the selected segment an inner one, in every theme. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the exact previous SegmentedControl. ([#710](https://github.com/TiendaNube/nimbus-design-system/pull/710) by [@noecondoleo](https://github.com/noecondoleo))
- Pagination: In `next-norteui` and `next-norteui-dark` the default buttons and spacing follow the Norte UI design, with a new hover fill on the pages that are not the current one, while other themes look the same. ([#712](https://github.com/TiendaNube/nimbus-design-system/pull/712) by [@noecondoleo](https://github.com/noecondoleo))

#### 🐛 Bug fixes

- Button: In `next-norteui` and `next-norteui-dark` the focused Button follows the Norte UI Figma with a 2px `neutral.interactive` ring (`aiGenerative.surfaceHighlight` on the AI appearances) and a darker 1px border, through new `components.button` focus theme values that keep `base`, `dark`, `next` and `next-dark` unchanged. ([#724](https://github.com/TiendaNube/nimbus-design-system/pull/724) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-09 `9.78.0`

#### 🎉 New features

- Stepper: Adds the `components.stepper` theme values (step radius, pending background and colors, completed color and its hover color, focus ring) and rules that only match under a Norte UI theme: the item drops the browser outline, every focused step draws the ring on its icon (an outline in forced-colors mode), a hovered or pressed completed step takes the hover check color and the current label is medium weight. Other themes look the same. ([#709](https://github.com/TiendaNube/nimbus-design-system/pull/709) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-04 `9.77.0`

#### 🎉 New features

- Card: Adds the `components.card` theme values (radius, shadow and `base` padding) and the `Card.Header` classes for the title size and the title row, whose rules only match under a Norte UI theme. They follow the closest theme: a `dark`, `next` or `next-dark` theme nested inside Norte UI keeps its own header, and Norte UI nested inside those gets the Norte UI header again; a nested `base` theme still gets the Norte UI rules, because `base` adds no theme class. In `base`, `dark`, `next` and `next-dark` they reference the current Card values, so the Card looks exactly as before. In `next-norteui` and `next-norteui-dark` the radius is 12px and the `base` padding stays at 16px; in `next-norteui` the shadow is level 2 with the Norte UI `neutral.interactiveHover`, and `next-norteui-dark` keeps the current shadow. In both Norte UI themes the `Card.Header` title uses the h5 size and wraps long words, and a header with `title` and `children` puts them in one row 16px apart, moving the children to a second line when they do not fit. In the other themes those classes declare nothing, so a custom header layout keeps working. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the exact previous Card (verified by `yarn check:base-invariance`). ([#691](https://github.com/TiendaNube/nimbus-design-system/pull/691) by [@noecondoleo](https://github.com/noecondoleo))
- Modal: Adds the `components.modal` theme values (radius, shadow, overlay color, `Modal.Header` title size, close button position and size, and the divider above `Modal.Footer`). In `base`, `dark`, `next` and `next-dark` they reference the current Modal values, so the Modal looks exactly as before. In `next-norteui` and `next-norteui-dark` the radius is 16px, the `Modal.Header` title uses the h5 size, the close button is 28px and centered on the title line, and `Modal.Footer` has a `neutral.interactive` divider above it with 16px under it. The divider follows the edges of the Modal even when the footer is inside a wrapper, such as a positioned form. The title size is a new class on the title `Modal.Header` renders, so a heading passed in `tag` keeps its own typography. The title and footer rules only match under a Norte UI theme and follow the closest theme, as in Card; in the other themes they declare nothing, so a custom `Modal.Footer` padding keeps working. In `next-norteui` the shadow is the Figma level 6 (12px offset and 16px blur in `neutral.textLow`) and the overlay is `neutral.textHigh` at 60%; `next-norteui-dark` keeps the current shadow and overlay. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the exact previous Modal. ([#698](https://github.com/TiendaNube/nimbus-design-system/pull/698) by [@noecondoleo](https://github.com/noecondoleo))
- Accordion: Adds the `components.accordion` theme values so the Accordion follows the Norte UI design in `next-norteui` and `next-norteui-dark`, while other themes look the same. ([#705](https://github.com/TiendaNube/nimbus-design-system/pull/705) by [@noecondoleo](https://github.com/noecondoleo))

#### 🐛 Bug fixes

- Modal: The close button now shows its focus ring with `:focus-visible`, which browsers typically match on keyboard focus, so it usually no longer looks focused when the Modal is opened with the mouse. Focus still moves to the first tabbable control of the Modal on open: the first one in the content (a form field or an action that can be reached with Tab), or the close button when the content has none and the button is rendered (`onDismiss` is set and `renderDismissButton` is not `false`). ([#698](https://github.com/TiendaNube/nimbus-design-system/pull/698) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-12-01 `9.76.0`

#### 🎉 New features

- Slider: In `next-norteui` and `next-norteui-dark` the Slider now matches the Norte UI Figma, with a neutral track and a thumb that takes the color of its appearance, while other themes look the same. ([#680](https://github.com/TiendaNube/nimbus-design-system/pull/680) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-27 `9.75.0`

#### 🎉 New features

- Avatar: Adds the styles and theme values for the new Avatar component in every theme, without changing existing ones. ([#674](https://github.com/TiendaNube/nimbus-design-system/pull/674) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-27 `9.74.1`

#### 🐛 Bug fixes

- Button: In `next-norteui-dark` the pressed danger label goes from `danger.textHigh` (white) to `danger.surface`, because white on the light pressed danger fill was 2.62:1; it is now 7.00:1 (WCAG AA). `base`, `dark`, `next`, `next-dark` and `next-norteui` are unchanged. ([#676](https://github.com/TiendaNube/nimbus-design-system/pull/676) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-20 `9.74.0`

#### 🛠 Breaking changes

- FileUploader: Visual change for screens rendered with `next-norteui` or `next-norteui-dark`, to match the Norte UI Figma:

  - The border width of the container and of `FileUploader.Overlay` (`overlay__content`) changes from `2px` to `1px`.
  - The container padding changes from none to `8px` (`spacing[2]`), and the container uses `box-sizing: border-box`, so padding and border stay inside `width` and `height` (for example, `height="3rem"` renders 48px tall instead of 52px, and `width="100%"` no longer overflows its parent).
  - The container background changes from `primary.surface` to `neutral.surface`, and the border from `primary.interactive` to `neutral.interactiveHover` (`next-norteui` reuses the Input rest border).
  - A hover state is added (`primary.surface` background, `primary.interactiveHover` border), and dragging uses it instead of `primary.surfaceHighlight` with a `primary.textHigh` border.
  - The icon changes from `20px` to `16px`, the placeholder from bold to regular, and the disabled icon and placeholder from `neutral.interactive` to `neutral.textDisabled`.

  Props and the look in `base`, `dark`, `next` and `next-dark` are unchanged (verified by `yarn check:base-invariance`). Ships as `minor`: Norte UI themes are opt-in and this aligns FileUploader with its Figma contract. ([#657](https://github.com/TiendaNube/nimbus-design-system/pull/657) by [@noecondoleo](https://github.com/noecondoleo))

#### 🎉 New features

- FileUploader: Adds the `components.fileUploader` theme values (border width, padding, background and border at rest, hover, dragging and disabled, and the overlay border width). In `base`, `dark`, `next` and `next-dark` they reference the current FileUploader values (hover keeps the rest colors), so the FileUploader looks exactly as before. In `next-norteui` the border is 1px and reuses the Input rest and disabled borders, the background is `neutral.surface`, padding is `8px`, and hover and dragging use `primary.surface` with a `primary.interactiveHover` border, aligned with the Norte UI Figma. `next-norteui-dark` uses the same color roles on the dark palette. Verified by `yarn check:base-invariance`. Adds the `norteui` class (`box-sizing: border-box`), which the FileUploader applies only in `next-norteui` and `next-norteui-dark`; other themes declare no `box-sizing`, so the host rule still applies. ([#657](https://github.com/TiendaNube/nimbus-design-system/pull/657) by [@noecondoleo](https://github.com/noecondoleo))
- List: Adds the `components.list.markerColor` theme value for the numbers and bullets. In `base`, `dark`, `next` and `next-dark` it keeps `neutral.surfaceHighlight`; in `next-norteui` and `next-norteui-dark` they use `neutral.textDisabled`, aligned with the Norte UI Figma. ([#658](https://github.com/TiendaNube/nimbus-design-system/pull/658) by [@noecondoleo](https://github.com/noecondoleo))
- ProgressBar: Adds the `components.progressBar.background` theme value for the default track. In `base`, `dark`, `next` and `next-dark` it keeps `neutral.surfaceDisabled`; in `next-norteui` and `next-norteui-dark` the track uses `neutral.surfaceHighlight`, aligned with the Norte UI Figma. ([#658](https://github.com/TiendaNube/nimbus-design-system/pull/658) by [@noecondoleo](https://github.com/noecondoleo))
- Textarea: In `next-norteui` the Textarea follows the Norte UI Figma (6px radius, 6px by 8px padding, 20px lines and the Input borders, hover and focus); `next-norteui-dark` takes the same measurements with its current colors, and the API and `base`, `dark`, `next` and `next-dark` are unchanged. ([#655](https://github.com/TiendaNube/nimbus-design-system/pull/655) by [@noecondoleo](https://github.com/noecondoleo))
- Select: In `next-norteui` the Select follows the Norte UI Figma (28px medium, 24px small, 6px radius and the Input borders, hover and focus); `next-norteui-dark` takes the same measurements with its current colors, and the API and `base`, `dark`, `next` and `next-dark` are unchanged. ([#655](https://github.com/TiendaNube/nimbus-design-system/pull/655) by [@noecondoleo](https://github.com/noecondoleo))
- IconButton: Adds the Norte UI IconButton classes (`norteui`, `norteuiNoBorder`, `norteuiNeutral`, `norteuiTransparent`, `norteuiAiSurface`, `norteuiAiGenerative`): `6px` radius, no border, `neutral.surfaceHighlight` fill (hover `neutral.interactive`, pressed `neutral.interactiveHover`), transparent and AI surface states, and `2px` focus rings. The IconButton applies them only in `next-norteui` and `next-norteui-dark`, so `base`, `dark`, `next` and `next-dark` are unchanged. Pressed `ai-generative` IconButton uses `gradients.aiGenerativePressed` (flat `aiGenerative.textLow` outside Norte UI, as before). ([#642](https://github.com/TiendaNube/nimbus-design-system/pull/642) by [@noecondoleo](https://github.com/noecondoleo))
- Popover: Adds Norte UI theme values so the Popover gets a smaller radius, lighter shadow and tighter default padding in Norte UI, with no change in other themes. ([#637](https://github.com/TiendaNube/nimbus-design-system/pull/637) by [@noecondoleo](https://github.com/noecondoleo))
- Checkbox, Radio and Toggle: Adds the `components.checkbox`, `components.radio` and `components.toggle` theme values, so in `next-norteui` the three components follow the Norte UI Figma (hover, pressed, checked, disabled and AI-generated states, a 12px label, a darker focus border and a 2px focus ring). `next-norteui-dark` takes the 12px label and keeps the current colors, and `base`, `dark`, `next` and `next-dark` are unchanged (opt-in `minor` under Decision 0081). ([#649](https://github.com/TiendaNube/nimbus-design-system/pull/649) by [@noecondoleo](https://github.com/noecondoleo))
- Combobox: Adds the `combobox` styles (field layout, list, rows, back control, level title, selected path and the always-visible thin scrollbar of the list) for the new `@nimbus-ds/combobox` package. ([#636](https://github.com/TiendaNube/nimbus-design-system/pull/636) by [@claude](https://github.com/apps/claude))
- Toast: Adds the `components.toast` theme values (`borderRadius`, `gap`, `paddingInlineEnd`, `boxShadow` and `primary.background`). In `base`, `dark`, `next` and `next-dark` they reference the current Toast values, so the Toast looks exactly as before. ([#644](https://github.com/TiendaNube/nimbus-design-system/pull/644) by [@noecondoleo](https://github.com/noecondoleo))
- Toast: Visual change for screens rendered with `next-norteui` or `next-norteui-dark`:

  - The gap between icon and text changes from `4px` to `6px`.
  - The end padding changes from `8px` to `12px`.
  - The border radius changes from `8px` to fully rounded (`radius.full`).
  - `next-norteui` adds a box shadow (`neutral.surfaceHighlight` and `neutral.interactiveHover`).
  - `next-norteui` changes the `primary` background from `primary.textLow` to `primary.interactiveHover`.

  `base`, `dark`, `next` and `next-dark` keep the exact previous Toast. ([#644](https://github.com/TiendaNube/nimbus-design-system/pull/644) by [@noecondoleo](https://github.com/noecondoleo))

- Link: Adds the `components.link.neutral.hoverColor` theme value for the neutral Link hover. In `base`, `dark`, `next`, `next-dark` and `next-norteui-dark` it references `neutral.textDisabled`, so the hover looks exactly as before. In `next-norteui` it uses `neutral.textHigh`, so the hover darkens instead of looking disabled. The disabled Link keeps `neutral.textDisabled` in every appearance. ([#630](https://github.com/TiendaNube/nimbus-design-system/pull/630) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))
- Button: Adds the `components.button.success` and `components.button.warning` theme values (same shape as `danger`) and the `success` and `warning` appearance classes. In `next-norteui` and `next-norteui-dark` they are filled buttons (`interactive` background, tone hover, pressed and `surfaceDisabled`), as in the Norte UI Figma, with a `textHigh` label in `next-norteui` and a tone `surface` label in `next-norteui-dark`; in `base`, `dark`, `next` and `next-dark` they follow the danger Button of those themes with their own tone. Adds `pressedText` to the danger, success and warning Button values (danger keeps its current label color): pressed success and warning use `textHigh` in `base` and `next` and the tone `surface` in `dark` and `next-dark`, so their label stays at or above 4.5:1 in every state and theme. Adds `components.button.transparent.hoverBackground` and `pressedBackground`: `base`, `dark`, `next` and `next-dark` keep `neutral.surface` and `neutral.surfaceHighlight`; `next-norteui` and `next-norteui-dark` use `neutral.surfaceHighlight` and `neutral.interactive`. Existing Button styles in `base`, `dark`, `next` and `next-dark` are unchanged (verified by `yarn check:base-invariance`). ([#673](https://github.com/TiendaNube/nimbus-design-system/pull/673) by [@noecondoleo](https://github.com/noecondoleo))

#### 🐛 Bug fixes

- Input, Select and Textarea: The AI-generative hover in `next-norteui` keeps its border gradient in browsers without `color-mix()` support. ([#655](https://github.com/TiendaNube/nimbus-design-system/pull/655) by [@noecondoleo](https://github.com/noecondoleo))
- Scrollbar: `thinScrollbarAlways` sets the standard `scrollbar-width` and `scrollbar-color` only where `::-webkit-scrollbar` is not supported (Firefox). In Chromium they replaced the thin WebKit scrollbar, so with macOS overlay scrollbars the bar of the Combobox list stayed hidden until the person scrolled. ([#636](https://github.com/TiendaNube/nimbus-design-system/pull/636) by [@claude](https://github.com/apps/claude))

## 2026-11-17 `9.73.0`

#### 🎉 New features

- Input: Adds the `components.input` theme values (field height and padding, radius, background, border, hover and focus per appearance, AI hover overlay and focus rings, disabled border and skeleton size). In `base`, `dark`, `next` and `next-dark` they reference the current Input values, so the Input looks exactly as before. In `next-norteui` the Input is 28px tall with a 6px radius, `success`, `warning` and `danger` use a white background, the borders of `success`, `warning` and `danger` use `interactivePressed` at rest and `textLow` on hover and focus for stronger contrast, and focus shows a 2px `neutral.interactiveHover` ring, aligned with the Norte UI Figma. `next-norteui-dark` takes the Norte UI measurements and keeps the current colors. Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the exact previous Input (verified by `yarn check:base-invariance`). ([#634](https://github.com/TiendaNube/nimbus-design-system/pull/634) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-12 `9.72.0`

#### 🎉 New features

- Themes: Adds the `gradients.aiGenerative` (`interactive`, `hover`, `pressed`, `disabled`) and `gradients.aiGenerativeLinear` theme values. In `base`, `dark`, `next` and `next-dark` they hold the current linear AI gradients, so those themes look exactly as before. In `next-norteui` and `next-norteui-dark` the AI gradient is radial, with the blue layer above the purple one, and the linear version for borders and icons goes `to bottom left` (purple, blue, pink). Also adds the Norte UI `aiGradient` colors. ([#622](https://github.com/TiendaNube/nimbus-design-system/pull/622) by [@noecondoleo](https://github.com/noecondoleo))
- Gradients: `aiGenerativeInteractive`, `aiGenerativeHover` and `aiGenerativeDisabled` now return the theme values as CSS variables, and the new `aiGenerativePressed` and `aiGenerativeLinearInteractive`, `aiGenerativeLinearHover` and `aiGenerativeLinearDisabled` exports are available. `createBorderGradient` uses the linear version of the AI gradients for borders. Code that reads the gradient string to extract colors should use the `aiGenerativeLinear*` exports. ([#622](https://github.com/TiendaNube/nimbus-design-system/pull/622) by [@noecondoleo](https://github.com/noecondoleo))
- Button: Adds the `components.button` theme values (sizes, padding, radius, gap, focus ring, and primary, neutral, transparent, danger and ai-secondary colors). Visual change for screens rendered with `next-norteui` or `next-norteui-dark`: heights go from `1.75rem` / `2rem` / `2.75rem` to `1.5rem` / `1.75rem` / `2rem` (small / medium / large); radius goes from `8px` (`12px` in large) to `6px`; padding goes to `4px 8px` (small) and `4px 12px` (medium and large); the large gap goes from `8px` to `4px`; danger becomes a filled button (`danger.interactive` background, `danger.textHigh` text); the focus ring becomes `2px` `neutral.textLow`; primary and neutral disabled colors change; transparent loses its hover and pressed border; ai-secondary uses AI text and surface colors and a lighter hover glow. Pressed `ai-primary` and `ai-secondary` use the `aiGenerativePressed` gradient (unchanged look outside Norte UI). Not a breaking change under Decision 0081: Norte UI ships as `minor` because both themes are opt-in, and `base`, `dark`, `next` and `next-dark` keep the exact previous Button (verified by `yarn check:base-invariance`). ([#628](https://github.com/TiendaNube/nimbus-design-system/pull/628) by [@noecondoleo](https://github.com/noecondoleo))
- Spinner: Adds the `warning-textLow` and `ai-generativeTextLow` colors, used by the Norte UI Spinner `warning` and `AI` colors. ([#631](https://github.com/TiendaNube/nimbus-design-system/pull/631) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-11-05 `9.71.0`

#### 🎉 New features

- Themes: Adds the `next-norteui` and `next-norteui-dark` themes in `ThemeProvider` and exports `useNextThemeWarning`. ([#597](https://github.com/TiendaNube/nimbus-design-system/pull/597) by [@harrytiendanube](https://github.com/harrytiendanube))
- Themes: Maps Norte UI semantic color palettes (`primary`, `success`, `warning`, `danger`, `neutral`, `aiGenerative`) and `surfaceDisabled` tone colors in `next-norteui`, while `next-norteui-dark` applies the `13px` `body.base` font size, the `Title` `500` weight and the Norte UI `Divider` over the existing dark palette. ([#610](https://github.com/TiendaNube/nimbus-design-system/pull/610), [#611](https://github.com/TiendaNube/nimbus-design-system/pull/611), [#613](https://github.com/TiendaNube/nimbus-design-system/pull/613) by [@FedeTrevi-se](https://github.com/FedeTrevi-se) and [@noecondoleo](https://github.com/noecondoleo))
- Icon: Adds the `ai-generativeTextLow` color, used by the Norte UI `AI` icon in `surface` mode. ([#616](https://github.com/TiendaNube/nimbus-design-system/pull/616) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))
- Title: Adds the `fontWeight.title` theme token (`bold` by default, `medium` in Norte UI) and `title.classnames.defaultFontWeight`. ([#617](https://github.com/TiendaNube/nimbus-design-system/pull/617) by [@noecondoleo](https://github.com/noecondoleo))
- Divider: Adds the `components.divider.color` theme value (`neutral.surfaceHighlight` in existing themes, `neutral.interactive` in Norte UI). ([#620](https://github.com/TiendaNube/nimbus-design-system/pull/620) by [@noecondoleo](https://github.com/noecondoleo))
- Tag: Adds the `components.tag` theme values. In `base`, `dark`, `next`, `next-dark` and `next-norteui-dark` they reference the current Tag colors, so the Tag looks exactly as before. In `next-norteui` the borders are removed, the tones use `surfaceDisabled` as the background, `neutral` uses `surfaceHighlight` with `neutral.textLow` as the content color, and `ai-generative` uses `aiGenerative.surfaceDisabled` with the `aiGenerativeInteractive` gradient border and `aiGenerative.textLow` as the content color, aligned with the Norte UI Figma. ([#621](https://github.com/TiendaNube/nimbus-design-system/pull/621) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))
- Badge: Adds the `components.badge` theme values for the `surface`, `light` and `dot` variants. In `base`, `dark`, `next`, `next-dark` and `next-norteui-dark` they reference the current Badge colors, so the Badge looks exactly as before. In `next-norteui` they follow the Norte UI Figma. Also adds the `ai-generative` appearance. ([#623](https://github.com/TiendaNube/nimbus-design-system/pull/623) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))
- Chip: Adds the `components.chip` theme values (radius, neutral and `aiGenerative` backgrounds, borders, content color and focus rings per state). In `base`, `dark`, `next`, `next-dark` and `next-norteui-dark` they reference the current Chip values, so the Chip looks exactly as before. In `next-norteui` they follow the Norte UI Figma. `aiInteractiveBorder` accepts an optional overlay color and a new `aiHoverBorder` helper paints the `aiGenerativeHover` gradient border. ([#624](https://github.com/TiendaNube/nimbus-design-system/pull/624) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

#### 💡 Others

- Thumbnail: Adds the `components.thumbnail.background` theme value (`neutral.surfaceHighlight` in `next-norteui`, `neutral.surfaceDisabled` in the existing themes, which stay unchanged), aligned with the Norte UI Figma. ([#619](https://github.com/TiendaNube/nimbus-design-system/pull/619) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

## 2026-11-04 `9.70.0`

#### 💡 Others

- Reissues Pagination styles alongside the recovered `@nimbus-ds/components@5.64.0` aggregate. These styles first shipped in `9.69.1`, not `9.69.0`. ([#609](https://github.com/TiendaNube/nimbus-design-system/pull/609) by [@prescillahurbin-tiendanube](https://github.com/prescillahurbin-tiendanube))

## 2026-11-03 `9.69.1`

#### 🐛 Bug fixes

- Radio: Changes the checked indicator size from `0.563rem` to `0.5rem` (8px), so it stays centered inside the radio on 1x pixel density screens instead of shifting by a subpixel. ([#599](https://github.com/TiendaNube/nimbus-design-system/pull/599) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))
- Accordion: Adds the `container` class and makes the first header and the last header or body inherit the parent's border radius, so they no longer cover the rounded corners of a `Card`. ([#605](https://github.com/TiendaNube/nimbus-design-system/pull/605) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

#### 🎉 New features

- Pagination: Adds the styles for the "go to page" input and the compact layout shown below the `md` breakpoint when `pageCount` is 6 or more; the input width follows its content. ([#585](https://github.com/TiendaNube/nimbus-design-system/pull/585) by [@claude[bot]](https://github.com/apps/claude))

#### 💡 Others

- Behavior change: Existing `Pagination` instances with a `pageCount` of 6 or more now show the compact first / previous / go-to-page / next / last layout below the `md` breakpoint (672px) instead of the page numbers, without any code change; the list is now also wrapped in a `<nav>` element. The API is unchanged. ([#585](https://github.com/TiendaNube/nimbus-design-system/pull/585) by [@claude[bot]](https://github.com/apps/claude))

## 2026-08-31 `9.69.0`

#### 🎉 New features

- Select: Adds a `small` size style variant. ([#530](https://github.com/TiendaNube/nimbus-design-system/pull/530) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-09-08 `9.68.1`

#### 🐛 Bug fixes

- Adds `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale` globally, so Geist renders at the same visual weight in the browser as it does in Figma on macOS. ([#556](https://github.com/TiendaNube/nimbus-design-system/pull/556) by [@FedeTrevi-se](https://github.com/FedeTrevi-se))

## 2026-08-12 `9.68.0`

#### 🛠 Reverted changes

- Reverts [#496](https://github.com/TiendaNube/nimbus-design-system/pull/496): the `title` sprinkle `color` is again limited to heading-appropriate values, dropping `currentColor`, every `*-surface`, `success-interactive`, `success-interactivePressed`, `neutral-interactive` and `neutral-textDisabled`. The documented default returns to `neutral-textLow`. ([#515](https://github.com/TiendaNube/nimbus-design-system/pull/515) by [@lichademarchi](https://github.com/lichademarchi))
- Removes the `typographyColorProperties` and `typographyAiColors` exports: Text and Title each own their color map again, so a change to one can no longer alter the other. Text's palette is unchanged. ([#515](https://github.com/TiendaNube/nimbus-design-system/pull/515) by [@lichademarchi](https://github.com/lichademarchi))

## 2026-08-07 `9.67.0`

#### 🎉 New features

- Title: Adds the `Text` color palette to the `title` sprinkle, except `ai-generative`, via a new shared `typographyColorProperties` map. ([#496](https://github.com/TiendaNube/nimbus-design-system/pull/496) by [@lichademarchi](https://github.com/lichademarchi))

#### 🐛 Bug fixes

- Text: Fixes `color="success-interactive"`, which resolved to the `success-textLow` token since [#110](https://github.com/TiendaNube/nimbus-design-system/pull/110). ([#496](https://github.com/TiendaNube/nimbus-design-system/pull/496) by [@lichademarchi](https://github.com/lichademarchi))

## 2026-05-04 `9.63.0`

#### 🎉 New features

- Badge: Adds type="dot" variant. ([#462](https://github.com/TiendaNube/nimbus-design-system/pull/462) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-05-04 `9.62.0`

#### 🎉 New features

- Improved styles for modal. ([#460](https://github.com/TiendaNube/nimbus-design-system/pull/460) by [@joacotornello](https://github.com/joacotornello))

## 2026-03-02 `9.60.1`

#### 🐛 Bug fixes

- `Popover`: Updated content border radius to match design specifications. ([#439](https://github.com/TiendaNube/nimbus-design-system/pull/439) by [@joacotornello](https://github.com/joacotornello))

## 2026-03-02 `9.60.0`

#### 🎉 New features

- `Divider`: Added `primary` appearance variant using `primary.textLow` color token. ([#438](https://github.com/TiendaNube/nimbus-design-system/pull/438) by [@joacotornello](https://github.com/joacotornello))

## 2026-03-02 `9.59.0`

#### 🎉 New features

- `Divider`: Added CSS variable-driven `customWidth`, `customMarginLeft` and `customMarginRight` classes and shared `marginLeft`/`marginRight` vars. ([#437](https://github.com/TiendaNube/nimbus-design-system/pull/437) by [@joacotornello](https://github.com/joacotornello))

## 2026-03-02 `9.58.0`

#### 🎉 New features

- `Textarea`: Added thin scrollbar styling for better visual consistency. ([#430](https://github.com/TiendaNube/nimbus-design-system/pull/430) by [@karemcarvalho-hue](https://github.com/karemcarvalho-hue))
- `ScrollPane`: Added thin scrollbar variant. ([#430](https://github.com/TiendaNube/nimbus-design-system/pull/430) by [@karemcarvalho-hue](https://github.com/karemcarvalho-hue))

## 2026-02-13 `9.57.0`

#### 🎉 New features

- `Table`: Added wrapper sprinkle with `borderRadius` property to control the table wrapper's border radius via design tokens. ([#435](https://github.com/TiendaNube/nimbus-design-system/pull/435) by [@jffs](https://github.com/jffs))

## 2026-02-12 `9.56.1`

#### 🐛 Bug fixes

- `Button`: Adjusted medium button padding from `8px 16px` to `6px 12px` to match design specifications. ([#428](https://github.com/TiendaNube/nimbus-design-system/pull/428) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-02-09 `9.56.0`

#### 🎉 New features

- `TimePicker`: Added `TimePicker` component for time selection with scroll and dropdown modes, 12h and 24h formats, AM/PM toggle, time constraints, step intervals, keyboard navigation, and full accessibility support. ([#414](https://github.com/TiendaNube/nimbus-design-system/pull/414) by [@joacotornello](https://github.com/joacotornello))

## 2026-02-04 `9.55.1`

#### 🐛 Bug fixes

- `Slider`: Updated track height from 8px to 4px according to Figma specs. ([#417](https://github.com/TiendaNube/nimbus-design-system/pull/417) by [@noecondoleo](https://github.com/noecondoleo))
- `Slider`: Updated thumb design to white background with 2px blue border (was solid blue). ([#417](https://github.com/TiendaNube/nimbus-design-system/pull/417) by [@noecondoleo](https://github.com/noecondoleo))
- `Slider`: Updated disabled thumb to white background with 2px gray border. ([#417](https://github.com/TiendaNube/nimbus-design-system/pull/417) by [@noecondoleo](https://github.com/noecondoleo))
- `Slider`: Updated disabled fill color to neutral.surfaceHighlight for better contrast. ([#417](https://github.com/TiendaNube/nimbus-design-system/pull/417) by [@noecondoleo](https://github.com/noecondoleo))
- `Slider`: Updated spacing between slider track and bottom labels to 12px. ([#417](https://github.com/TiendaNube/nimbus-design-system/pull/417) by [@noecondoleo](https://github.com/noecondoleo))
- `Slider`: Fixed disabled fill not rendering correctly by properly extending baseFill styles. ([#417](https://github.com/TiendaNube/nimbus-design-system/pull/417) by [@noecondoleo](https://github.com/noecondoleo))

## 2026-02-04 `9.55.0`

#### 🎉 New features

- `Toast`: Added `offset` style variants to support different vertical positioning for mobile apps with bottom navigation bars. ([#416](https://github.com/TiendaNube/nimbus-design-system/pull/416) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-29 `9.54.2`

#### 🐛 Bug fixes

- `Input`: Add missing focus ring to all appearance variants. ([#413](https://github.com/TiendaNube/nimbus-design-system/pull/413) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-23 `9.54.1`

#### 🐛 Bug fixes

- `Table`: Fixed sticky column shadows to only display when content is scrolled underneath them, improving visual consistency during horizontal scrolling. ([#411](https://github.com/TiendaNube/nimbus-design-system/pull/411) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-23 `9.54.0`

#### 🎉 New features

- `Table`: Added `stickyScrollbar` prop to show a sticky scrollbar at the bottom of the viewport when the table overflows horizontally. ([#411](https://github.com/TiendaNube/nimbus-design-system/pull/411) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-21 `9.53.0`

#### 🎉 New features

- `Slider`: Added new `Slider` component for range value selection with dual-thumb interaction, number inputs, keyboard navigation, and full accessibility support. ([#400](https://github.com/TiendaNube/nimbus-design-system/pull/400) by [@vinniimiranda](https://github.com/vinniimiranda))

## 2026-01-20 `9.52.0`

#### 🎉 New features

- `Accordion`: Added `interactive` prop to allow render the Accordion as a static div. ([#409](https://github.com/TiendaNube/nimbus-design-system/pull/409) by [@Pfurno-TN](https://github.com/Pfurno-TN))

## 2026-01-19 `9.51.0`

#### 🎉 New features

- `Box`: Added AI generative color token (`ai-generative-interactiveHover`) to `borderColor` property. ([#408](https://github.com/TiendaNube/nimbus-design-system/pull/408) by [@jffs](https://github.com/jffs))

## 2026-01-15 `9.50.1`

#### 🐛 Bug fixes

- `Table`: Fixed table borders not being displayed correctly. ([#406](https://github.com/TiendaNube/nimbus-design-system/pull/406) by [@joacotornello](https://github.com/joacotornello))

## 2026-01-08 `9.50.0`

#### 🎉 New features

- `Modal`: Added `tag` property to `Modal.Header` component to display a tag next to the title. ([#401](https://github.com/TiendaNube/nimbus-design-system/pull/401) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-23 `9.49.0`

#### 🎉 New features

- `Table`: Allow table layout to support fixed columns. ([#399](https://github.com/TiendaNube/nimbus-design-system/pull/399) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-23 `9.48.0`

#### 🎉 New features

- `Table`: Added `minWidth` and `maxWidth` props to `Table` component to allow setting the minimum and maximum width of the table. ([#398](https://github.com/TiendaNube/nimbus-design-system/pull/398) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-15 `9.47.0`

#### 🎉 New features

- `Table`: Allow table layout to be controlled by the column layout. ([#393](https://github.com/TiendaNube/nimbus-design-system/pull/393) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-19 `9.46.1`

#### 🐛 Bug fixes

- Fixes `Tabs` item element border rendering above left element. ([#395](https://github.com/TiendaNube/nimbus-design-system/pull/395) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-22 `9.46.0`

#### 🎉 New features

- `Box`: Added `scrollbarWidth` property to set the width of the scrollbar. ([#397](https://github.com/TiendaNube/nimbus-design-system/pull/397) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-11 `9.45.0`

#### 🎉 New features

- `List`: Added `padding` property to set the padding of the list. ([#390](https://github.com/TiendaNube/nimbus-design-system/pull/390) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-12 `9.44.2`

#### 🐛 Bug fixes

- Fixes `FileUploader` overlay padding. ([#391](https://github.com/TiendaNube/nimbus-design-system/pull/391) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-11 `9.44.1`

#### 🐛 Bug fixes

- Fixes `FileUploader` overlay styles to use the correct background color and border color. ([#388](https://github.com/TiendaNube/nimbus-design-system/pull/388) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-09 `9.44.0`

#### 🎉 New features

- `FileUploader`: Added styles for the overlay component. ([#387](https://github.com/TiendaNube/nimbus-design-system/pull/387) by [@joacotornello](https://github.com/joacotornello))

## 2025-12-02 `9.43.0`

#### 🎉 New features

- `Checkbox`: Added `aiGenerated` state with gradient border and AI-specific focus ring to highlight when the checkbox value was generated by AI. ([#386](https://github.com/TiendaNube/nimbus-design-system/pull/386) by [@jffs](https://github.com/jffs))

## 2025-12-01 `9.42.0`

### 🐛 Bug fixes

- `ScrollPane`: Fixed focus ring styles to match design system. ([#385](https://github.com/TiendaNube/nimbus-design-system/pull/385) by [@joacotornello](https://github.com/joacotornello))
- `SegmentedControl`: Fixed focus ring styles to match design system. ([#385](https://github.com/TiendaNube/nimbus-design-system/pull/385) by [@joacotornello](https://github.com/joacotornello))
- `Link`: Fixed focus ring styles to match design system. ([#385](https://github.com/TiendaNube/nimbus-design-system/pull/385) by [@joacotornello](https://github.com/joacotornello))
- `IconButton`: Fixed focus ring styles to match design system. ([#385](https://github.com/TiendaNube/nimbus-design-system/pull/385) by [@joacotornello](https://github.com/joacotornello))
- `Checkbox`: Fixed focus ring styles to match design system, movingthe focus ring to the checkbox square instead of the parent container and displaying it only when needed. ([#385](https://github.com/TiendaNube/nimbus-design-system/pull/385) by [@joacotornello](https://github.com/joacotornello))
- `Input`: Fixed focus ring styles to match design system. ([#385](https://github.com/TiendaNube/nimbus-design-system/pull/385) by [@joacotornello](https://github.com/joacotornello))
- `Radio`: Fixed focus ring styles to match design system, moving the focus ring to the radio circle instead of the parent container and displaying it only when needed. Also fixes Radio As Button focus not being applied. ([#385](https://github.com/TiendaNube/nimbus-design-system/pull/385) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-13 `9.41.0`

#### 🎉 New features

- `Button`: Added `large` size to the component. ([#383](https://github.com/TiendaNube/nimbus-design-system/pull/383) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-11 `9.40.1`

#### 🐛 Bug fixes

- `Box`: Fixed `active` dynamic property getting overridden by `hover` property. ([#380](https://github.com/TiendaNube/nimbus-design-system/pull/380) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-11 `9.40.0`

#### 🎉 New features

- `FileUploader`: Adds drag and drop support to the component. ([#378](https://github.com/TiendaNube/nimbus-design-system/pull/378) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-10 `9.39.0`

#### 🎉 New features

- `Text`: Added `textOverflow`, `whiteSpace`, and `overflow` properties support. ([#376](https://github.com/TiendaNube/nimbus-design-system/pull/376) by [@joacotornello](https://github.com/joacotornello))

## 2025-11-10 `9.38.0`

#### 🎉 New features

- `Icon`: Added `ai-gradientPurpleHigh` color to the colors. ([#375](https://github.com/TiendaNube/nimbus-design-system/pull/375) by [@jffs](https://github.com/jffs))

## 2025-10-31 `9.37.1`

#### 🐛 Bug fixes

- `Button`: Fixed hover effect to the AI secondary appearance using boxShadows. ([#372](https://github.com/TiendaNube/nimbus-design-system/pull/372) by [@jffs](https://github.com/jffs))

## 2025-10-23 `9.37.0`

#### 🎉 New features

- `Button`: Added gradient glow effect on hover to the AI secondary appearance. ([#371](https://github.com/TiendaNube/nimbus-design-system/pull/371) by [@jffs](https://github.com/jffs))

## 2025-10-23 `9.36.2`

#### 🐛 Bug fixes

- `SplitButton`: Fixed border right width to match design system. ([#369](https://github.com/TiendaNube/nimbus-design-system/pull/369) by [@joacotornello](https://github.com/joacotornello))

## 2025-10-22 `9.36.1`

#### 🐛 Bug fixes

- `Box`: Adds support for `neutral-textHigh` color in `nimbus-box` component. ([#368](https://github.com/TiendaNube/nimbus-design-system/pull/368) by [@joacotornello](https://github.com/joacotornello))

## 2025-10-21 `9.36.0`

#### 🎉 New features

- Style definitions for the `SplitButton` composite component. ([#367](https://github.com/TiendaNube/nimbus-design-system/pull/367) by [@joacotornello](https://github.com/joacotornello))

## 2025-10-20 `9.35.0`

#### 🎉 New features

- `Button`: Added `:hover` effect to the AI secondary appearance. ([#366](https://github.com/TiendaNube/nimbus-design-system/pull/366) by [@jffs](https://github.com/jffs))

## 2025-10-17 `9.34.0`

#### 🎉 New features

- `Button`: Added `size` style variants with support for `small` and `medium` sizes. ([#365](https://github.com/TiendaNube/nimbus-design-system/pull/365) by [@joacotornello](https://github.com/joacotornello))

## 2025-10-02 `9.33.0`

#### 🎉 New features

- `Textarea`: Added `aiGenerated` CSS class that combines `ai-generative` appearance with AI focus ring box shadow. ([#364](https://github.com/TiendaNube/nimbus-design-system/pull/364) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-26 `9.32.0`

#### 🎉 New features

- `Text`: Added `ai-generative` appearance using Nimbus AI interactive gradient with text gradient treatment. ([#363](https://github.com/TiendaNube/nimbus-design-system/pull/363) by [@joacotornello](https://github.com/joacotornello))
- Added `createTextGradient` utility function to gradient builder for creating text gradient styles. ([#363](https://github.com/TiendaNube/nimbus-design-system/pull/363) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-25 `9.31.0`

#### 🎉 New features

- `Select`: Added `ai-generative` appearance and `aiGenerated` property using Nimbus AI interactive gradient. ([#361](https://github.com/TiendaNube/nimbus-design-system/pull/361) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-23 `9.30.0`

#### 🎉 New features

- Created `divider` new atomic component styles. ([#357](https://github.com/TiendaNube/nimbus-design-system/pull/357) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-23 `9.29.0`

#### 🎉 New features

- Created `divider` new atomic component styles. ([#356](https://github.com/TiendaNube/nimbus-design-system/pull/356) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-22 `9.28.0`

#### 🎉 New features

- `Tag`: Added `ai-generative` appearance using Nimbus AI interactive gradient. ([#355](https://github.com/TiendaNube/nimbus-design-system/pull/355) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-17 `9.27.0`

#### 🎉 New features

- Introduced and improved new tokens for Nimbus AI gradient style. ([#353](https://github.com/TiendaNube/nimbus-design-system/pull/353) by [@joacotornello](https://github.com/joacotornello))
- Added `:hover` and `:active` properties to `Button` component AI State to improve hover and active states. ([#353](https://github.com/TiendaNube/nimbus-design-system/pull/353) by [@joacotornello](https://github.com/joacotornello))
- Added `ai-primary` and `ai-secondary` appearances to `Button` component to match Nimbus AI gradient style. ([#353](https://github.com/TiendaNube/nimbus-design-system/pull/353) by [@joacotornello](https://github.com/joacotornello))
- Added `:hover` and `:active` properties to `Chip` component AI State to improve hover and active states. ([#353](https://github.com/TiendaNube/nimbus-design-system/pull/353) by [@joacotornello](https://github.com/joacotornello))

#### 🐛 Bug fixes

- Fix `Link` style when `active` and `disabled`. ([#353](https://github.com/TiendaNube/nimbus-design-system/pull/353) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-16 `9.26.0`

#### 🎉 New features

- Added `ai-generative-interactive` and `ai-generative-interactive-border` options to `background` property, and `aiFocus` option to `boxShadow` property. ([#352](https://github.com/TiendaNube/nimbus-design-system/pull/352) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-15 `9.25.0`

#### 🎉 New features

- Added `ai-generative` appearance to `Textarea` component. ([#351](https://github.com/TiendaNube/nimbus-design-system/pull/351) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-15 `9.24.2`

#### 🐛 Bug fixes

- Improved `Toggle` styles to match design requirements. ([#330](https://github.com/TiendaNube/nimbus-design-system/pull/330) by [@joacotornello](https://github.com/joacotornello))

## 2025-09-10 `9.24.1`

#### 💡 Others

- `ScrollPane`: Adjusted padding / margin values (arrow & container alignment) to better match design spacing guidelines. ([#347](https://github.com/TiendaNube/nimbus-design-system/pull/347) by [@mrolando-tn](https://github.com/mrolando-tn))
- `SegmentedControl`: Tweaked internal padding and gap values to improve visual balance. ([#347](https://github.com/TiendaNube/nimbus-design-system/pull/347) by [@mrolando-tn](https://github.com/mrolando-tn))

## 2025-09-04 `9.24.0`

#### 🎉 New features

- `Chip`: Added `ai-generative` appearance to highlight AI-generated chips. ([#339](https://github.com/TiendaNube/nimbus-design-system/pull/339) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-25 `9.23.0`

#### 🎉 New features

- `Modal` and `Sidebar`: Add optional `root` prop to scope portal and backdrop rendering to a provided element. ([#336](https://github.com/TiendaNube/nimbus-design-system/pull/336) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-20 `9.22.0`

#### 🎉 New features

- `Input`: Added `ai-generative` appearance using Nimbus AI interactive gradient with border gradient treatment. ([#333](https://github.com/TiendaNube/nimbus-design-system/pull/333) by [@joacotornello](https://github.com/joacotornello))
- Theme: Added `aiGenerative.surface-highlight` token and applied to Input AI focus ring. ([#333](https://github.com/TiendaNube/nimbus-design-system/pull/333) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-12 `9.21.3`

#### 🎉 New features

- Added `disabled` state to `Toggle` component. ([#330](https://github.com/TiendaNube/nimbus-design-system/pull/330) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-07 `9.21.2`

#### 🐛 Bug fixes

- `Toast`: Align progress variant background with Figma by using `neutral.textHigh`. ([#333](https://github.com/TiendaNube/nimbus-design-system/pull/333) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-04 `9.21.1`

#### 🐛 Bug fixes

- Rename `ai-interactive` to `ai-generative` in `Icon` classnames. ([#327](https://github.com/TiendaNube/nimbus-design-system/pull/327) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-04 `9.21.0`

#### 🎉 New features

- Added `fullWidth` property to the `Button` component. ([#322](https://github.com/TiendaNube/nimbus-design-system/pull/322) by [@joacotornello](https://github.com/joacotornello))

## 2025-08-01 `9.20.0`

#### 🎉 New features

- Added `progress-bar` new atomic component styles. ([#325](https://github.com/TiendaNube/nimbus-design-system/pull/325) by [@joacotornello](https://github.com/joacotornello))

## 2025-07-30 `9.19.0`

#### 🎉 New features

- Added generic gradient builder to support gradient styles in components and SVG Icons. ([#321](https://github.com/TiendaNube/nimbus-design-system/pull/321) by [@joacotornello](https://github.com/joacotornello))
- Added `ai-interactive` appearance to `Icon` component. ([#321](https://github.com/TiendaNube/nimbus-design-system/pull/321) by [@joacotornello](https://github.com/joacotornello))

## 2025-07-28 `9.18.0`

#### 🎉 New features

- Added `scroll-pane` new composite component styles with gradient overlays, navigation arrows, scroll area management, and responsive animations for both horizontal and vertical scrolling directions. ([#319](https://github.com/TiendaNube/nimbus-design-system/pull/319) by [@joacotornello](https://github.com/joacotornello))

## 2025-07-24 `9.17.0`

#### 🎉 New features

- Added transparent overlay styles for `Popover` component to support invisible click protection functionality. The overlay provides full-screen coverage with transparent background and proper z-index stacking. ([#316](https://github.com/TiendaNube/nimbus-design-system/pull/316) by [@harrytiendanube](https://github.com/harrytiendanube))

## 2025-07-10 `9.16.2`

#### 🐛 Bug fixes

- `Button`: Adjusted button height from `2.125rem` to `2rem` to match design specifications. ([#310](https://github.com/TiendaNube/nimbus-design-system/pull/310) by [@joacotornello](https://github.com/joacotornello))

## 2025-06-17 `9.16.1`

#### 🐛 Bug fixes

- `Stepper`: Fixed width of the line. ([#300](https://github.com/TiendaNube/nimbus-design-system/pull/300) by [@joacotornello](https://github.com/joacotornello))

## 2025-06-09 `9.16.0`

#### 🎉 New features

- Added `stepper` new composite component styles. ([#297](https://github.com/TiendaNube/nimbus-design-system/pull/297) by [@joacotornello](https://github.com/joacotornello))

## 2025-05-12 `9.15.0`

#### 🎉 New features

- Added `segmented-control` new composite component styles. ([#290](https://github.com/TiendaNube/nimbus-design-system/pull/290) by [@joacotornello](https://github.com/joacotornello))

## 2025-05-09 `9.14.1`

#### 🐛 Bug fixes

- `Thumbnail.Skeleton`: `width` support is extended to include percentages and 100% is defined as default, just like `Thumbnail`. ([Issue](https://github.com/TiendaNube/nimbus-design-system/discussions/248)) ([#289](https://github.com/TiendaNube/nimbus-design-system/pull/289) by [@harrytiendanube](https://github.com/harrytiendanube))

## 2025-03-25 `9.14.0`

#### 🎉 New features

- Added `textDecoration` property to `Text` component. ([#279](https://github.com/TiendaNube/nimbus-design-system/pull/279) by [@guidobotta](https://github.com/guidobotta))
- Added `line-through` option to `textDecoration` property. ([#279](https://github.com/TiendaNube/nimbus-design-system/pull/279) by [@guidobotta](https://github.com/guidobotta))

## 2025-03-18 `9.13.1`

#### 🐛 Bug fixes

- Rebuild after failed release. ([#277](https://github.com/TiendaNube/nimbus-design-system/pull/277) by [@joacotornello](https://github.com/joacotornello))

## 2025-03-18 `9.13.0`

#### 🎉 New features

- Adds `use-client` directive to the build output in order to support NextJS applications. ([#276](https://github.com/TiendaNube/nimbus-design-system/pull/276) by [@joacotornello](https://github.com/joacotornello))

### 💡 Others

- Rebuild after build process changes to add support for modular imports and Server Components. ([#276](https://github.com/TiendaNube/nimbus-design-system/pull/276) by [@joacotornello](https://github.com/joacotornello))

## 2025-02-27 `9.12.0`

#### 🐛 New features

- `Tooltip`: Adds support for maxWidth prop. ([#268](https://github.com/TiendaNube/nimbus-design-system/pull/268) by [@joacotornello](https://github.com/joacotornello))

## 2025-01-09 `9.11.7`

#### 🐛 Bug fixes

- We detected that when the radio component, when displayed as a button, didn't match the [Figma](https://www.figma.com/design/TDwgeblsVNeHKKRvoDRk7n/%E2%98%81%EF%B8%8F-Nimbus-v2.0?node-id=2609-46017&p=f&t=4qBwkk1Tk4JoHDsS-0) specified colors for both **disabled** and **checked** enabled attributes at the same time. ([#264](https://github.com/TiendaNube/nimbus-design-system/pull/264) by [@joacotornello](https://github.com/joacotornello))

## 2024-12-18 `9.11.6`

#### 🐛 Bug fixes

- We detected that the content of the Tabs, when set to full, was not centered but aligned to the left. ([#261](https://github.com/TiendaNube/nimbus-design-system/pull/261) by [@harrytiendanube](https://github.com/harrytiendanube) )

## 2024-04-22 `9.11.5`

#### 💡 Others

- Added `chip_close_icon_container` class for `Chip` component. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/240) by [@nachozullo](https://github.com/nachozullo))

## 2024-02-29 `9.11.0`

#### 🎉 New features

- Add `neutral-background` as option for `Title` style properties. ([#223](https://github.com/TiendaNube/nimbus-design-system/pull/223) by [@juanchigallego](https://github.com/juanchigallego))

## 2024-01-18 `9.10.0`

- Update style package of `Tabs` component. ([#216](https://github.com/TiendaNube/nimbus-design-system/pull/216) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-12-22 `9.9.0`

#### 🎉 New features

- Update style packages of various components to update new font and color values from tokens package. ([#215](https://github.com/TiendaNube/nimbus-design-system/pull/215) by [@juanchigallego](https://github.com/juanchigallego))

#### 🐛 Bug fixes

- Remove `overflow: hidden` property from `Card` component style package.

## 2023-11-20 `9.8.0`

#### 🎉 New features

- Update style packages of various components to update new font values from tokens package. ([#204](https://github.com/TiendaNube/nimbus-design-system/pull/204) by [@juanchigallego](https://github.com/juanchigallego))

#### 🐛 Bug fixes

- Fix next dark theme colors to use dark mode color tokens. ([#204](https://github.com/TiendaNube/nimbus-design-system/pull/204) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-10-30 `9.7.0`

#### 🎉 New features

- Added new style pack for `MultiSelect` pattern. ([#203](https://github.com/TiendaNube/nimbus-design-system/pull/203) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-10-17 `9.6.0`

#### 🎉 New features

- Added new style pack for `Editor` pattern. ([#197](https://github.com/TiendaNube/nimbus-design-system/pull/197) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-10-13 `9.5.1`

#### 🎉 New features

- Added `maxWidth` property to `Popover` component sprinkles. ([#196](https://github.com/TiendaNube/nimbus-design-system/pull/196) by [@juniorconquista](https://github.com/juniorconquista))

#### 💡 Others

- Removed static arrow positioning from `Popover` component. ([#196](https://github.com/TiendaNube/nimbus-design-system/pull/196) by [@juniorconquista](https://github.com/juniorconquista))
- Removed static arrow positioning from `Tooltip` component. ([#196](https://github.com/TiendaNube/nimbus-design-system/pull/196) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-09-26 `9.5.0`

#### 🎉 New features

- Updated vanilla extract to new version. ([#193](https://github.com/TiendaNube/nimbus-design-system/pull/#193) by [@juniorconquista](https://github.com/juniorconquista))

#### 📚 3rd party library updates

- Updated `@vanilla-extract/css"@.13.0`. ([#193](https://github.com/TiendaNube/nimbus-design-system/pull/#193) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@vanilla-extract/recipes@0.5.0`. ([#193](https://github.com/TiendaNube/nimbus-design-system/pull/#193) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@vanilla-extract/sprinkles@1.6.1`. ([#193](https://github.com/TiendaNube/nimbus-design-system/pull/#193) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-09-25 `9.4.0`

#### 🎉 New features

- Added new style pack for `Calendar` pattern. ([#191](https://github.com/TiendaNube/nimbus-design-system/pull/191) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-09-04 `9.3.0`

#### 🎉 New features

- Created new `next` theme. ([#185](https://github.com/TiendaNube/nimbus-design-system/pull/185) by [@juanchigallego](https://github.com/juanchigallego))
- Added new `next` theme option to ThemeProvider component. ([#185](https://github.com/TiendaNube/nimbus-design-system/pull/185) by [@juanchigallego](https://github.com/juanchigallego))
- Created new `next-dark` theme. ([#185](https://github.com/TiendaNube/nimbus-design-system/pull/185) by [@juanchigallego](https://github.com/juanchigallego))
- Added new `next-dark` theme option to ThemeProvider component. ([#185](https://github.com/TiendaNube/nimbus-design-system/pull/185) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-08-04 `9.2.0`

#### 🎉 New features

- Added new fontSize prop in Box component style pack. ([#184](https://github.com/TiendaNube/nimbus-design-system/pull/184) by [@juniorconquista](https://github.com/juniorconquista))
- Added new fontWeight prop in Box component style pack. ([#184](https://github.com/TiendaNube/nimbus-design-system/pull/184) by [@juniorconquista](https://github.com/juniorconquista))
- Added new lineHeight prop in Box component style pack. ([#184](https://github.com/TiendaNube/nimbus-design-system/pull/184) by [@juniorconquista](https://github.com/juniorconquista))
- Added new textAlign prop in Box component style pack. ([#184](https://github.com/TiendaNube/nimbus-design-system/pull/184) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-06-13 `9.1.1`

#### 🐛 Bug fixes

- Adding extra right padding to the modal title to prevent the title from getting overlaid by the close button. ([#179](https://github.com/TiendaNube/nimbus-design-system/pull/179) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-06-13 `9.1.0`

#### 🎉 New features

- Added new wordbreak prop in Text component style pack. ([#169](https://github.com/TiendaNube/nimbus-design-system/pull/169) by [@juniorconquista](https://github.com/juniorconquista))

#### 💡 Others

- Spacing adjustments in Card, Modal and Sidebar component style packs. ([#169](https://github.com/TiendaNube/nimbus-design-system/pull/169) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-05-18 `9.0.0`

#### 🛠 Breaking changes

- Removed the dynamic shipping option from the `zIndex` property to use the new `zIndex` tokens in the `Sidebar` component. ([#162](https://github.com/TiendaNube/nimbus-design-system/pull/162) by [@juniorconquista](https://github.com/juniorconquista))
- Removed the dynamic shipping option from the `zIndex` property to use the new `zIndex` tokens in the `Popover` component. ([#162](https://github.com/TiendaNube/nimbus-design-system/pull/162) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `sys` and `ref` prefixes from `colors` and `typrography` tokens. ([#162](https://github.com/TiendaNube/nimbus-design-system/pull/162) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `level-` prefix from `boxShadow` tokens of `Box` component. ([#162](https://github.com/TiendaNube/nimbus-design-system/pull/162) by [@juniorconquista](https://github.com/juniorconquista))
- Changed `spacing` token separator prefix from `,` to `-`. ([#162](https://github.com/TiendaNube/nimbus-design-system/pull/162) by [@juniorconquista](https://github.com/juniorconquista))
- Removed the dynamic shipping option from the `borderRadius` property to use the new `shape` tokens in the `Box` component. ([#162](https://github.com/TiendaNube/nimbus-design-system/pull/162) by [@juniorconquista](https://github.com/juniorconquista))
- Removed the dynamic shipping option from the `borderWidth` property to use the new `shape` tokens in the `Box` component. ([#162](https://github.com/TiendaNube/nimbus-design-system/pull/162) by [@juniorconquista](https://github.com/juniorconquista))
- Usage tokens for `sizes` have been removed and moved to `spacing` tokens. ([#162](https://github.com/TiendaNube/nimbus-design-system/pull/162) by [@juniorconquista](https://github.com/juniorconquista))

#### 🎉 New features

- Added new `zIndex` tokens to components. ([#162](https://github.com/TiendaNube/nimbus-design-system/pull/162) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `spacing` tokens to `padding`, `margin` and `gaps` properties of `Box` component. ([#162](https://github.com/TiendaNube/nimbus-design-system/pull/162) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-05-22 `8.3.0`

#### 🎉 New features

- Added `lineClamp` property to `Text` component sprinkles. ([#157](https://github.com/TiendaNube/nimbus-design-system/pull/157) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-05-08 `8.2.0`

#### 🎉 New features

- Added `padding` to `Accordion.Body` component sprinkles. ([#156](https://github.com/TiendaNube/nimbus-design-system/pull/156) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-05-02 `8.1.1`

#### 🐛 Bug fixes

- Added disabled background color to `Input` component with append icon. ([#152](https://github.com/TiendaNube/nimbus-design-system/pull/152) by [@juanchigallego](https://github.com/juanchigallego))
- Remove focus styles from `Tabs` content. ([#152](https://github.com/TiendaNube/nimbus-design-system/pull/152) by [@juanchigallego](https://github.com/juanchigallego))

#### 🎉 New features

- Added responsive conditions to `Title` component properties. ([#152](https://github.com/TiendaNube/nimbus-design-system/pull/152) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-04-13 `8.1.0`

#### 🎉 New features

- Added boxSizing property as content-box in `Table.Cell` component styles package. ([#151](https://github.com/TiendaNube/nimbus-design-system/pull/151) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-07-11 `8.0.2`

### 🐛 Bug fixes

- Adding extra right padding to the modal title to prevent the title from getting overlaid by the close button. ([#179](https://github.com/TiendaNube/nimbus-design-system/pull/179) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-04-13 `8.0.1`

#### 🎉 New features

- Added opacity property to `Link` style pack when component is disabled. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))
- Added responsive conditions to `Text` component properties. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))

#### 🐛 Bug fixes

- Removed additional margin generated in component `Card` when using subcomponent `Card.Header` without a `Card.Footer`. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))
- Removed hover effect in `IconButton` package when component is disabled. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))
- Added side spacing to `Modal` component package. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))
- Added the pointerEvents property to none to the arrow icon in the `Select` component package. ([#149](https://github.com/TiendaNube/nimbus-design-system/pull/149) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-04-02 `8.0.0`

#### 🎉 New features

- Added new shape tokens to components. ([#139](https://github.com/TiendaNube/nimbus-design-system/pull/139) by [@juniorconquista](https://github.com/juniorconquista))

#### 🛠 Breaking changes

- Refactored shadow tokens in components. ([#139](https://github.com/TiendaNube/nimbus-design-system/pull/139) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-03-31 `7.1.0`

#### 🎉 New features

- Added `textDecoration` to `Box` component sprinkles. ([#136](https://github.com/TiendaNube/nimbus-design-system/pull/136) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-03-27 `7.0.1`

#### 🐛 Bug fixes

- Adjusted internal spacing of components when the alert does not have the removal function. ([#134](https://github.com/TiendaNube/nimbus-design-system/pull/134) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-24 `7.0.0`

#### 🛠 Breaking changes

- Refactored color tokens by removing `.` separator to `-`. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))

#### 🎉 New features

- Created new css file that contains all nimbus utility classes. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))
- Added `focusWithin` state to `Box` conditions. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))

#### 💡 Others

- Refactored style classes to have more semantic names. ([#110](https://github.com/TiendaNube/nimbus-design-system/pull/110) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-24 `6.13.0`

#### 🎉 New features

- Added `table-layout: fixed` css property to `Table` styles. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added breakpoint and state conditions to `width`, `maxWidth` and `minWidth` properties on `Table` sprinkles. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Remove background color from `Table` header. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `zIndex` property to `Box` sprinkles. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added support for new `xl` breakpoint on conditions. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `fontWeight`, `fontSize` and `lineHeight` properties to `Title` component sprinkles. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `sizeProperties` tokens to `Title` component sprinkles. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `inherit` to `cursor` property values. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `backgroundImage`, `backgroundPosition`, `backgroundBlendMode`, `backgroundRepeat`, `backgroundSize`, `color`, `minWidth` and `minHeight` properties to `Box` sprinkles. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `fontSize` and `lineHeight` properties to `Link` component sprinkles. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `backgroundColor`, `color`, `zIndex`, `height` and `width` properties to `Popover` component sprinkles. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juniorconquista](https://github.com/juniorconquista))
- Added breakpoint and state conditions to `minHeight`, `minWidth`, `flexGrow`, `order`and `alignSelf` properties on`Box` sprinkles. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juniorconquista](https://github.com/juniorconquista))

#### 🐛 Bug fixes

- Added 100% width on `Input` container. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))
- Added `overflowY: auto` on `Sidebar` container. ([#106](https://github.com/TiendaNube/nimbus-design-system/pull/106) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-23 `6.12.0`

#### 🎉 New features

- Added server side-rendering support in style packs. ([#105](https://github.com/TiendaNube/nimbus-design-system/pull/105) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-15 `6.11.0`

#### 🎉 New features

- Added `backgroundColor` to `Table` component sprinkles. ([#94](https://github.com/TiendaNube/nimbus-design-system/pull/94) by [@juanchigallego](https://github.com/juanchigallego))

#### 🐛 Bug fixes

- Fix sprinkles properties naming bug on `Table` and `IconButton` components. ([#94](https://github.com/TiendaNube/nimbus-design-system/pull/94) by [@juanchigallego](https://github.com/juanchigallego))

#### 💡 Others

- Correct line-height property on `Select` component. ([#94](https://github.com/TiendaNube/nimbus-design-system/pull/94) by [@juanchigallego](https://github.com/juanchigallego))
- Remove default margin on `Pagination` component. ([#94](https://github.com/TiendaNube/nimbus-design-system/pull/94) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-10 `6.10.0`

#### 🎉 New features

- Added `none` as option in `display` sprinkles type. ([#88](https://github.com/TiendaNube/nimbus-design-system/pull/88) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-09 `6.9.0`

#### 🎉 New features

- Added `boxShadow`, `transitionDuration`, `transitionDelay`, `transitionTimingFunction` and `transitionProperty` to `Box` component sprinkles. ([#87](https://github.com/TiendaNube/nimbus-design-system/pull/87) by [@juanchigallego](https://github.com/juanchigallego))
- Added `not-allowed` and `grab` options to `cursor` property. ([#87](https://github.com/TiendaNube/nimbus-design-system/pull/87) by [@juanchigallego](https://github.com/juanchigallego))
- Added `disabled` state to `Box` conditions. ([#87](https://github.com/TiendaNube/nimbus-design-system/pull/87) by [@juanchigallego](https://github.com/juanchigallego))
- Added `transparent` option to `backgroundColor` and `borderColor` sprinkles in `Box` component. ([#87](https://github.com/TiendaNube/nimbus-design-system/pull/87) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-09 `6.8.0`

#### 🎉 New features

- Added properties present in the `@nimbus-ds/stack` package sprinkle to the component because `Stack` has been deprecated. ([#83](https://github.com/TiendaNube/nimbus-design-system/pull/83) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-08 `6.7.0`

#### 🎉 New features

- Added `auto` margin properties from sprinkle box. ([#81](https://github.com/TiendaNube/nimbus-design-system/pull/81) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-07 `6.6.0`

#### 🎉 New features

- Added new style pack for accordion component. [#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added overflow hidden property to card component. [#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))
- Added `pointerEvents` property in box sprinkle. ([#80](https://github.com/TiendaNube/nimbus-design-system/pull/80) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-02-06 `6.5.0`

#### 🎉 New features

- Added styles for `Link.Button` subcomponent. [#78](https://github.com/TiendaNube/nimbus-design-system/pull/#78) by [@juanchigallego](https://github.com/juanchigallego))
- Added styles for `Button.Link` subcomponent. [#78](https://github.com/TiendaNube/nimbus-design-system/pull/#78) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-02-01 `6.4.0`

#### 🎉 New features

- Added new style pack for modal component. [#77](https://github.com/TiendaNube/nimbus-design-system/pull/#77) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-01-27 `6.3.0`

#### 🎉 New features

- Rename color sprinkles on `Popover` component to `neutral.background`, `primary.surfaceHighlight`, `success.surfaceHighlight`, `warning.surfaceHighlight`, `danger.surfaceHighlight` and `neutral.surfaceHighlight`. ([#76](https://github.com/TiendaNube/nimbus-design-system/pull/76) by [@juanchigallego](https://github.com/juanchigallego))
- Add `primary.interactiveHover` option to `Popover` sprinkles. ([#76](https://github.com/TiendaNube/nimbus-design-system/pull/76) by [@juanchigallego](https://github.com/juanchigallego))
- Add `neutral.background` option to `Link` styles. ([#76](https://github.com/TiendaNube/nimbus-design-system/pull/76) by [@juanchigallego](https://github.com/juanchigallego))
- Add `overflow`, `position`, `maxHeight`, `maxWidth`, `top`, `bottom`, `left` and `right` properties to `Box` sprinkles. ([#76](https://github.com/TiendaNube/nimbus-design-system/pull/76) by [@juanchigallego](https://github.com/juanchigallego))
- Add `gridArea` property to `Stack` sprinkles. ([#76](https://github.com/TiendaNube/nimbus-design-system/pull/76) by [@juanchigallego](https://github.com/juanchigallego))

## 2023-01-26 `6.2.0`

#### 🎉 New features

- Added `currentColor` color properties from sprinkle icon. ([#74](https://github.com/TiendaNube/nimbus-design-system/pull/74) by [@juniorconquista](https://github.com/juniorconquista))
- Added `currentColor` color properties from sprinkle spinner. ([#74](https://github.com/TiendaNube/nimbus-design-system/pull/74) by [@juniorconquista](https://github.com/juniorconquista))

## 2023-01-09 `6.1.0`

#### 🎉 New features

- Added new style pack for table component. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))
- Added "small" as a new padding property. ([#72](https://github.com/TiendaNube/nimbus-design-system/pull/72) by [@juanchigallego](https://github.com/juanchigallego))

## 2022-12-23 `6.0.2`

#### 🎉 New features

- Update color rules on danger button variant. ([#71](https://github.com/TiendaNube/nimbus-design-system/pull/71) by [@juanchigallego](https://github.com/juanchigallego))

#### 🐛 Bug fixes

- Correct background color on sidebar component. ([#71](https://github.com/TiendaNube/nimbus-design-system/pull/71) by [@juanchigallego](https://github.com/juanchigallego))

## 2022-12-22 `6.0.1`

#### 🎉 New features

- Adjusted shadow tokens for dark theme support. ([#70](https://github.com/TiendaNube/nimbus-design-system/pull/70) by [@juanchigallego](https://github.com/juanchigallego))

## 2022-12-20 `6.0.0`

#### 🎉 New features

- Adjusted color tokens for dark theme. [#69](https://github.com/TiendaNube/nimbus-design-system/pull/#69) by [@juniorconquista](https://github.com/juniorconquista))
- Created new `ThemeProvider` component. ([#69](https://github.com/TiendaNube/nimbus-design-system/pull/69) by [@juniorconquista](https://github.com/juniorconquista))
- Added `theme` property to the Component `ThemeProvider`. ([#69](https://github.com/TiendaNube/nimbus-design-system/pull/69) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-12-20 `5.3.0`

#### 🎉 New features

- Added new style pack for pagination component. [#68](https://github.com/TiendaNube/nimbus-design-system/pull/#68) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-12-16 `5.2.0`

#### 🎉 New features

- Add `focus` ring utility to base theme. ([#67](https://github.com/TiendaNube/nimbus-design-system/pull/67) by [@juanchigallego](https://github.com/juanchigallego))
- Add new color sprinkles for `surface` colors on `Icon`, `Spinner` and `Text` components. ([#67](https://github.com/TiendaNube/nimbus-design-system/pull/67) by [@juanchigallego](https://github.com/juanchigallego))
- Add new font weight `medium`. ([#67](https://github.com/TiendaNube/nimbus-design-system/pull/67) by [@juanchigallego](https://github.com/juanchigallego))
- Update styles on `Button`, `Badge`, `Checkbox`, `Chip`, `IconButton`, `Input`, `Link`, `Radio`, `Title`, `Toast`, `Toggle`, `Alert` and `Tabs` components. ([#67](https://github.com/TiendaNube/nimbus-design-system/pull/67) by [@juanchigallego](https://github.com/juanchigallego))

## 2022-12-15 `5.1.0`

### 🎉 New features

- Added `none` and `underline` options in `textDecoration` property in sprinkle link. ([#66](https://github.com/TiendaNube/nimbus-design-system/pull/66) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-12-07 `5.0.0`

### 🎉 New features

- Restructuring folders and organizing style packs. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Changed build build to consume inner package `@nimbus-ds/webpack`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))

### 📚 3rd party library updates

- Added `@types/glob@8`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Added `glob@8.0.3`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Added `ts-node@10.9.1`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `@vanilla-extract/webpack-plugin@2.0.0`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `mini-css-extract-plugin@2.7.0`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `ts-loader@9.4.1`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `webpack-cli@4.10.0`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `webpack@5.74.0`. ([#63](https://github.com/TiendaNube/nimbus-design-system/pull/63) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-12-02 `4.20.0`

#### 🐛 Bug fixes

- Fixed minimum package size of checkbox and radio components. ([#62](https://github.com/TiendaNube/nimbus-design-system/pull/62) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-12-01 `4.19.0`

#### 🎉 New features

- Added `zIndex` property in sidebar sprinkle. ([#61](https://github.com/TiendaNube/nimbus-design-system/pull/61) by [@juniorconquista](https://github.com/juniorconquista))
- Added `size`, `backgroundColor` and `borderColor` properties in iconButton sprinkle. ([#61](https://github.com/TiendaNube/nimbus-design-system/pull/61) by [@juniorconquista](https://github.com/juniorconquista))

#### 💡 Others

- Refactored link component style pack. ([#61](https://github.com/TiendaNube/nimbus-design-system/pull/61) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-11-24 `4.18.0`

#### 🎉 New features

- Added `border-box` and `content-box` boxSizing properties in box sprinkle. ([#58](https://github.com/TiendaNube/nimbus-design-system/pull/58) by [@juniorconquista](https://github.com/juniorconquista))
- Added `maxWidth` property in sidebar sprinkle. ([#58](https://github.com/TiendaNube/nimbus-design-system/pull/58) by [@juniorconquista](https://github.com/juniorconquista))

### 🎉 New features

## 2022-11-18 `4.17.0`

### 📚 3rd party library updates

- Updated `@vanilla-extract/css@1.9.2`. ([#57](https://github.com/TiendaNube/nimbus-design-system/pull/#57) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@vanilla-extract/recipes@0.3.0`. ([#57](https://github.com/TiendaNube/nimbus-design-system/pull/#57) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@vanilla-extract/sprinkles@1.5.1`. ([#57](https://github.com/TiendaNube/nimbus-design-system/pull/#57) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@vanilla-extract/webpack-plugin@2.2.0`. ([#57](https://github.com/TiendaNube/nimbus-design-system/pull/#57) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `mini-css-extract-plugin@2.7.0`. ([#57](https://github.com/TiendaNube/nimbus-design-system/pull/#57) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `rainbow-sprinkles@0.14.0`. ([#57](https://github.com/TiendaNube/nimbus-design-system/pull/#57) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `ts-loader@9.4.1`. ([#57](https://github.com/TiendaNube/nimbus-design-system/pull/#57) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `webpack@5.75.0`. ([#57](https://github.com/TiendaNube/nimbus-design-system/pull/#57) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `webpack-cli@5.0.0`. ([#57](https://github.com/TiendaNube/nimbus-design-system/pull/#57) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-11-16 `4.16.0`

### 🎉 New features

- Added new style pack for sidebar component. ([#56](https://github.com/TiendaNube/nimbus-design-system/pull/#56) by [@juniorconquista](https://github.com/juniorconquista))

#### 🐛 Bug fixes

- Added `box-sizing` to box component styling. ([#56](https://github.com/TiendaNube/nimbus-design-system/pull/#56) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-11-14 `4.15.0`

### 🎉 New features

- Added new style pack for tabs component. [#54](https://github.com/TiendaNube/nimbus-design-system/pull/#54) by [@juanchigallego](https://github.com/juanchigallego))

## 2022-11-09 `4.14.1`

#### 🐛 Bug fixes

- Fixed typing of box and stack packages. ([#53](https://github.com/TiendaNube/nimbus-design-system/pull/#53) by [@juniorconquista](https://github.com/juniorconquista))

### 🎉 New features

- Added `auto` and `pointer` cursor properties in icon sprinkle. ([#53](https://github.com/TiendaNube/nimbus-design-system/pull/53) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-11-02 `4.14.0`

### 🎉 New features

- Added new style pack for card component. ([#52](https://github.com/TiendaNube/nimbus-design-system/pull/#52) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-10-28 `4.13.0`

### 🎉 New features

- Added new style pack for file uploader component. ([#51](https://github.com/TiendaNube/nimbus-design-system/pull/51) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-10-26 `4.12.0` - `4.11.0`

### 🎉 New features

- Added new style pack for alert component. ([#50](https://github.com/TiendaNube/nimbus-design-system/pull/50) by [@juanchigallego](https://github.com/juanchigallego))
- Added new colors `primary.textLow`, `success.textLow`, `warning.textLow`, `danger.textLow` and `neutral.textLow` to title component. ([#50](https://github.com/TiendaNube/nimbus-design-system/pull/50) by [@juanchigallego](https://github.com/juanchigallego))
- Added new style pack for thumbnail component. ([#49](https://github.com/TiendaNube/nimbus-design-system/pull/49) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-10-21 `4.10.0`

### 🎉 New features

- Added new styles for positioning the arrow in positions `right-start`, `right-end`, `left-start` and `left-end`. ([#45](https://github.com/TiendaNube/nimbus-design-system/pull/45) by [@juniorconquista](https://github.com/juniorconquista))

#### 💡 Others

- Removed styles so that the popover container has a maximum width relative to its anchor size. ([#45](https://github.com/TiendaNube/nimbus-design-system/pull/45) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-10-20 `4.9.0`

### 🎉 New features

- Added new style pack for input component. ([#42](https://github.com/TiendaNube/nimbus-design-system/pull/42) by [@juniorconquista](https://github.com/juniorconquista))
- Added `neutral.textDisabled` color properties from sprinkle icon. ([#42](https://github.com/TiendaNube/nimbus-design-system/pull/42) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-10-18 `4.8.0`

### 🎉 New features

- Added new style pack for textarea component. ([#41](https://github.com/TiendaNube/nimbus-design-system/pull/41) by [@juanchigallego](https://github.com/juanchigallego))

#### 💡 Others

- Adjust focus styles on select component. ([#41](https://github.com/TiendaNube/nimbus-design-system/pull/41) by [@juanchigallego](https://github.com/juanchigallego))

## 2022-10-14 `4.7.0`

### 🎉 New features

- Added new style pack for select component. ([#39](https://github.com/TiendaNube/nimbus-design-system/pull/39) by [@juanchigallego](https://github.com/juanchigallego))
- Added new style pack for stack component. ([#40](https://github.com/TiendaNube/nimbus-design-system/pull/40) by [@juniorconquista](https://github.com/juniorconquista))
- Added box-shadow to popover arrow. ([#40](https://github.com/TiendaNube/nimbus-design-system/pull/40) by [@juniorconquista](https://github.com/juniorconquista))

#### 💡 Others

- Added styles so that the popover container has a maximum width relative to its anchor size. ([#40](https://github.com/TiendaNube/nimbus-design-system/pull/40) by [@juniorconquista](https://github.com/juniorconquista))
- Added styles so that the tooltip container has a maximum width relative to its anchor size. ([#40](https://github.com/TiendaNube/nimbus-design-system/pull/40) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-10-11 `4.6.0`

### 🎉 New features

- Added new style pack for box component. ([#38](https://github.com/TiendaNube/nimbus-design-system/pull/38) by [@juniorconquista](https://github.com/juniorconquista))
- Added new breakpoint tokens to theme base. ([#38](https://github.com/TiendaNube/nimbus-design-system/pull/38) by [@juniorconquista](https://github.com/juniorconquista))

### 📚 3rd party library updates

- Added `rainbow-sprinkles@0.13.0`. ([#38](https://github.com/TiendaNube/nimbus-design-system/pull/38) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-10-06 `4.5.0`

### 🎉 New features

- Added new style pack for popover component. ([#37](https://github.com/TiendaNube/nimbus-design-system/pull/37) by [@juniorconquista](https://github.com/juniorconquista))
- Added new shadow tokens to theme base. ([#37](https://github.com/TiendaNube/nimbus-design-system/pull/37) by [@juniorconquista](https://github.com/juniorconquista))

#### 💡 Others

- Refactored tooltip package color scheme. ([#37](https://github.com/TiendaNube/nimbus-design-system/pull/37) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-10-05 `4.4.0`

### 🎉 New features

- Added new style pack for radio component. ([#36](https://github.com/TiendaNube/nimbus-design-system/pull/36) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-10-03 `4.3.0`

### 🎉 New features

- Added new style pack for link component. ([#35](https://github.com/TiendaNube/nimbus-design-system/pull/35) by [@juanchigallego](https://github.com/juanchigallego))

## 2022-10-01 `4.2.0`

### 🎉 New features

- Added new style pack for tooltip component. ([#34](https://github.com/TiendaNube/nimbus-design-system/pull/34) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-09-30 `4.1.0`

### 🎉 New features

- Added new style pack for list component. ([#33](https://github.com/TiendaNube/nimbus-design-system/pull/33) by [@juanchigallego](https://github.com/juanchigallego))

## 2022-09-28 `4.0.0`

### 🎉 New features

- Added new style pack for button component. ([#32](https://github.com/TiendaNube/nimbus-design-system/pull/32) by [@juniorconquista](https://github.com/juniorconquista))
- Added surface and light theme variations. ([#32](https://github.com/TiendaNube/nimbus-design-system/pull/32) by [@juniorconquista](https://github.com/juniorconquista))
- Added `neutral.background` color properties from sprinkle sppiner. ([#32](https://github.com/TiendaNube/nimbus-design-system/pull/32) by [@juniorconquista](https://github.com/juniorconquista))
- Added `currentColor` color properties from sprinkle text. ([#32](https://github.com/TiendaNube/nimbus-design-system/pull/32) by [@juniorconquista](https://github.com/juniorconquista))

#### 💡 Others

- Removed background colors from `primary`, `success`, `warning` and `danger` scales for basic and dark themes. ([#32](https://github.com/TiendaNube/nimbus-design-system/pull/32) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `primary.background`, `danger.background`, `success.background`, `waring.background` properties from sprinkle colors. ([#32](https://github.com/TiendaNube/nimbus-design-system/pull/32) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `primary.background`, `danger.background`, `success.background`, `waring.background` color properties from sprinkle icon. ([#32](https://github.com/TiendaNube/nimbus-design-system/pull/32) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `primary.background`, `danger.background`, `success.background`, `waring.background` color properties from sprinkle text. ([#32](https://github.com/TiendaNube/nimbus-design-system/pull/32) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-09-27 `3.2.0` - `3.1.0`

### 🎉 New features

- Added new style pack for toggle component. ([#31](https://github.com/TiendaNube/nimbus-design-system/pull/31) by [@juniorconquista](https://github.com/juniorconquista))
- Added transition animation in chip pack styles. ([#30](https://github.com/TiendaNube/nimbus-design-system/pull/30) by [@juniorconquista](https://github.com/juniorconquista))
- Added new style pack for icon button component. ([#30](https://github.com/TiendaNube/nimbus-design-system/pull/30) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-09-24 `3.0.0` - `2.4.0`

#### 💡 Others

- Refactored typography spacing sizes and tokens. ([#29](https://github.com/TiendaNube/nimbus-design-system/pull/29) by [@juniorconquista](https://github.com/juniorconquista))

### 🎉 New features

- Added new interactive color properties to the sprinkle icon. ([#28](https://github.com/TiendaNube/nimbus-design-system/pull/28) by [@juniorconquista](https://github.com/juniorconquista))
- Added new style pack for checkbox component. ([#28](https://github.com/TiendaNube/nimbus-design-system/pull/28) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `text-disabled` and `surface-disabled` colors to the neutral color palette in themes. ([#28](https://github.com/TiendaNube/nimbus-design-system/pull/28) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-09-21 `2.3.1`

### 🎉 New features

- Added new style pack for toast component. ([#27](https://github.com/TiendaNube/nimbus-design-system/pull/27) by [@juniorconquista](https://github.com/juniorconquista))
- Added new animation tokens to theme base. ([#27](https://github.com/TiendaNube/nimbus-design-system/pull/27) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-09-16 `2.3.0`

### 🎉 New features

- Added new style pack for label component. ([#26](https://github.com/TiendaNube/nimbus-design-system/pull/26) by [@juanchigallego](https://github.com/juanchigallego))

## 2022-09-13 `2.2.0`

### 🎉 New features

- Added new style pack for spinner component. ([#25](https://github.com/TiendaNube/nimbus-design-system/pull/25) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-09-12 `2.1.0`

### 🎉 New features

- Global theme contract created. ([#23](https://github.com/TiendaNube/nimbus-design-system/pull/23) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `textAlign` sprinkle pack. ([#23](https://github.com/TiendaNube/nimbus-design-system/pull/23) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `textAlign` sprinkle in `Title` package. ([#23](https://github.com/TiendaNube/nimbus-design-system/pull/23) by [@juniorconquista](https://github.com/juniorconquista))
- Added new `textAlign`, `fontSize`, `lineHeight` and `fontWeight` sprinkle in `Text` package. ([#23](https://github.com/TiendaNube/nimbus-design-system/pull/23) by [@juniorconquista](https://github.com/juniorconquista))

#### 💡 Others

- Removed `textAlign` variant in `Title` package. ([#23](https://github.com/TiendaNube/nimbus-design-system/pull/23) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `textAlign`, `size`, `lineHeight` and `bold` variant in `Text` package. ([#23](https://github.com/TiendaNube/nimbus-design-system/pull/23) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `textAlign` variant in `Tag` package. ([#23](https://github.com/TiendaNube/nimbus-design-system/pull/23) by [@juniorconquista](https://github.com/juniorconquista))
- Removed `textAlign` variant in `Badge` package. ([#23](https://github.com/TiendaNube/nimbus-design-system/pull/23) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-09-01 `2.0.0`

### 📚 3rd party library updates

- Updated `@vanilla-extract/webpack-plugin@2.1.12`. ([#21](https://github.com/TiendaNube/nimbus-design-system/pull/21) by [@juniorconquista](https://github.com/juniorconquista))
- Updated `@vanilla-extract/css@1.7.3`. ([#21](https://github.com/TiendaNube/nimbus-design-system/pull/21) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@vanilla-extract/sprinkles@1.4.1`. ([#21](https://github.com/TiendaNube/nimbus-design-system/pull/21) by [@juniorconquista](https://github.com/juniorconquista))

#### 💡 Others

- Restructured folders and style organization concepts. ([#21](https://github.com/TiendaNube/nimbus-design-system/pull/21) by [@juniorconquista](https://github.com/juniorconquista))

### 🎉 New features

- Added new style pack for chip component. ([#21](https://github.com/TiendaNube/nimbus-design-system/pull/21) by [@juniorconquista](https://github.com/juniorconquista))
- Added new style pack for icon component. ([#21](https://github.com/TiendaNube/nimbus-design-system/pull/21) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-08-25 `1.3.0`

### 🎉 New features

- Added new style pack for badge component. ([#19](https://github.com/TiendaNube/nimbus-design-system/pull/19) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-08-24 `1.2.0`

### 🎉 New features

- Added new style pack for tag component. ([#17](https://github.com/TiendaNube/nimbus-design-system/pull/17) by [@juniorconquista](https://github.com/juniorconquista))

#### 🐛 Bug fixes

- Changed `text` component appearance tokens from interactive color variations to low colors. ([#17](https://github.com/TiendaNube/nimbus-design-system/pull/17) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-08-22 `1.1.0`

### 🎉 New features

- Added new style pack for skeleton component. ([#15](https://github.com/TiendaNube/nimbus-design-system/pull/15) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-08-21 `1.0.1`

### 🎉 New features

- Added success, warning, danger, neutral color system. ([#13](https://github.com/TiendaNube/nimbus-design-system/pull/13) by [@juniorconquista](https://github.com/juniorconquista))
- Added font size and line height system small, caption, base. ([#13](https://github.com/TiendaNube/nimbus-design-system/pull/13) by [@juniorconquista](https://github.com/juniorconquista))
- Added new style pack for text component. ([#13](https://github.com/TiendaNube/nimbus-design-system/pull/13) by [@juniorconquista](https://github.com/juniorconquista))

## 2022-08-09 `1.0.0`

### 📚 3rd party library updates

- Added `@vanilla-extract/babel-plugin@1.1.7`. ([#11](https://github.com/TiendaNube/nimbus-design-system/pull/11) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@vanilla-extract/css@1.7.2`. ([#11](https://github.com/TiendaNube/nimbus-design-system/pull/11) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@vanilla-extract/recipes@0.2.5`. ([#11](https://github.com/TiendaNube/nimbus-design-system/pull/11) by [@juniorconquista](https://github.com/juniorconquista))
- Added `@vanilla-extract/webpack-plugin@2.1.11`. ([#11](https://github.com/TiendaNube/nimbus-design-system/pull/11) by [@juniorconquista](https://github.com/juniorconquista))
- Added `terser-webpack-plugin@5.3.5`. ([#11](https://github.com/TiendaNube/nimbus-design-system/pull/11) by [@juniorconquista](https://github.com/juniorconquista))
- Added `ts-loader@9.3.1`. ([#11](https://github.com/TiendaNube/nimbus-design-system/pull/11) by [@juniorconquista](https://github.com/juniorconquista))
- Added `typescript@4.7.4`. ([#11](https://github.com/TiendaNube/nimbus-design-system/pull/11) by [@juniorconquista](https://github.com/juniorconquista))
- Added `webpack@5.74.0`. ([#11](https://github.com/TiendaNube/nimbus-design-system/pull/11) by [@juniorconquista](https://github.com/juniorconquista))
- Added `webpack-cli@4.10.0`. ([#11](https://github.com/TiendaNube/nimbus-design-system/pull/11) by [@juniorconquista](https://github.com/juniorconquista))

<!-- ### 📚 3rd party library updates -->

<!-- #### 🛠 Breaking changes -->

<!-- ### 🎉 New features -->

<!-- #### 🐛 Bug fixes -->

<!-- #### 💡 Others -->

<!-- ### ⚠️ Notices  -->
