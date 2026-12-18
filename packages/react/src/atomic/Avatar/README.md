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

- `badge` shows a logo or an icon at the bottom-right corner, such as the channel a conversation comes from. It sits in a 12px circle on `medium` and a 16px circle on `large`, with a ring in the page background color, and its icon is centered at 8px or 10px so no corner is cut.
- It is not shown on `small`, where it would be too small to read.
- It is always hidden from assistive technologies: put what it means in `aria-label` or in visible text next to the avatar.
- Pass only decorative, non-interactive content, such as an `Icon`. A button or a link inside it would be reachable with the keyboard but hidden from screen readers.

## Usage recommendations

- Show one initial, not a full name or several letters.
- Keep the name visible next to the avatar whenever possible. The avatar is decorative by default and hidden from assistive technologies; when no name is visible next to it, pass `aria-label`.

## Usage

```jsx
import { Avatar } from "@nimbus-ds/avatar";
import { Icon } from "@nimbus-ds/icon";
import { UserIcon, WhatsappIcon } from "@nimbus-ds/icons";

<Avatar size="small">R</Avatar>;

<Avatar
  appearance="primary"
  aria-label="Customer on WhatsApp"
  badge={<Icon color="primary-interactive" source={<WhatsappIcon />} />}
>
  <Icon color="currentColor" source={<UserIcon />} />
</Avatar>;
```

## Related components

Thumbnail - Used to show an image of a product or a file.

<img alt="Nimbus" style="margin-bottom: 30px;" src="https://tiendanube.github.io/design-system-nimbus/static/media/nimbus-logo.ab60bd79.png" height="30" />
