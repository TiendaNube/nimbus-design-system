# `@nimbus-ds/avatar`

[![@nimbus-ds/avatar](https://img.shields.io/npm/v/@nimbus-ds/avatar?label=%40nimbus-ds%2Favatar)](https://www.npmjs.com/package/@nimbus-ds/avatar)

The Avatar component shows the identity of a store, a person or an AI assistant with an initial or an icon inside a circle. It can show a badge in its corner, such as the channel a conversation comes from.

## Installation

```sh
$ yarn add @nimbus-ds/avatar
# or
$ npm install @nimbus-ds/avatar
```

## Component Anatomy

A circle with a background color and a single initial or an icon centered inside it, and an optional badge at its bottom-right corner. Sizes and colors come from the theme, so the same component follows the current themes and Norte UI.

## Guidelines

### Sizes

- `small` (20px): inside a Button or next to a line of text, such as the store account button of the global bar, a list of stores or the answers of an AI assistant in a chat. It is the only size that fits inside a Button.
- `medium` (32px, default): next to the name of who a list item or a block of content belongs to, such as a conversation list.
- `large` (40px): at the top of a header or a welcome screen, such as the welcome screen of an AI assistant chat.

### Appearances

- `neutral` (default): a store or a person.
- `primary`: a person or a contact in the primary color, such as a customer in a conversation list.
- `ai`: an AI assistant. Use it with an `Icon` in the `ai-generative` color.

### Badge

- `badge` shows a logo at the bottom-right corner, such as the channel a conversation comes from. It is a 12px circle on `medium` and a 16px circle on `large`, with a 1.5px ring in the page background color that cuts into the avatar. Its content fills the circle and is clipped to it, so pass a full-bleed logo, such as the channel's own colored logo. Nimbus has no brand logos: the product provides them. What fills it: an `svg` or `img` passed straight as `badge`, the element passed, and an `svg` directly inside that element (as in `Icon`); deeper content keeps its own size, so a small image inside a wrapper stays small. It needs `@nimbus-ds/styles` 9.83.0 or later: 9.82.0 shows a centered icon instead, and older versions no badge.
- `badgeVariant="dot"` makes it a smaller plain dot without a glyph: 8px on `medium` and 10px on `large`, centered on the avatar's edge at the bottom-right, with the same ring. Pass an element with a background color as `badge`, such as a `span` with `display: block`. A dot alone does not say which channel it is: keep that in the accessible name or in visible text.
- It is not shown on `small`, where it would be too small to read.
- It is always hidden from assistive technologies: put what it means in `aria-label` or in visible text next to the avatar.
- Pass only decorative, non-interactive content, such as an `img` or an `svg`. A button or a link inside it would be reachable with the keyboard but hidden from screen readers.

### Conversation lists

Set `variant="conversation"` on a `medium` avatar when the selected row shares its background. A 1px outer ring in the page background color keeps the 32px circle visible, even without a badge. The icon stays at 20px.

For the default `badgeVariant="logo"`, pass an 18px channel logo **including its own border**. The logo extends 6px to the right and 2px below the avatar. Leave room for it in the row. The avatar adds no second ring around the image. With `badgeVariant="dot"`, the dot keeps its 8px diameter, position and ring. Other avatar sizes keep their default layout.

## Usage recommendations

- Show one initial, not a full name or several letters.
- Keep the name visible next to the avatar whenever possible. The avatar is decorative by default and hidden from assistive technologies; when no name is visible next to it, pass `aria-label`.

## Usage

```jsx
import { Avatar } from "@nimbus-ds/avatar";
import { Icon } from "@nimbus-ds/icon";
import { UserIcon } from "@nimbus-ds/icons";
// Channel logo provided by your product; Nimbus has no brand logos.
import whatsappLogo from "./assets/whatsapp-logo.svg";
import borderedWhatsappLogo from "./assets/whatsapp-logo-bordered.svg";

<Avatar size="small">R</Avatar>;

<Avatar
  appearance="primary"
  aria-label="Customer on WhatsApp"
  badge={<img src={whatsappLogo} alt="" />}
>
  <Icon color="currentColor" source={<UserIcon />} />
</Avatar>;

<Avatar
  appearance="primary"
  variant="conversation"
  aria-label="Customer on WhatsApp"
  badge={<img src={borderedWhatsappLogo} alt="" />}
>
  <Icon color="currentColor" source={<UserIcon />} />
</Avatar>;
```

## Related components

Thumbnail - Used to show an image of a product or a file.

<img alt="Nimbus" style="margin-bottom: 30px;" src="https://tiendanube.github.io/design-system-nimbus/static/media/nimbus-logo.ab60bd79.png" height="30" />
