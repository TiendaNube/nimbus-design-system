# Avatar Component Contract

> This document defines the public and behavioral contract of the component independently of its implementation technology.

## 1. Purpose

Avatar shows the identity of a store, a person or an AI assistant with a single initial or an icon inside a circle. It can also show a small badge at its corner, such as the logo of the channel a conversation comes from.

Use it:

- next to a name, to identify who a block of content, a message or a list item belongs to;
- inside a Button, next to the name of the store account, with `size="small"`;
- at the top of a header or a welcome screen.

Do not use it:

- for product or content images: use Thumbnail;
- for a status or a count: use Tag or Badge outside the avatar;
- as an interactive control: wrap it in a Button or a Link when an action is needed.

---

## 2. Anatomy

| Part | Required | Description |
|---|---:|---|
| Circle | Yes | The circular container. Its diameter and colors come from `size` and `appearance`. |
| Content | Yes | A single initial or an icon, centered in the circle. |
| Badge | No | A small circle at the bottom-right corner of the circle, filled by its content, with a ring in the page background color that cuts into the circle. |

### Rules

- The content is centered in the circle; icons take the icon size of the avatar's `size`.
- The badge is shown only on `medium` and `large` avatars (B-007).
- The badge slightly overflows the circle at the bottom-right corner and is not clipped by it; its own content is clipped to the badge circle.

---

## 3. Public API

### Inputs

| Name | Type | Required | Default | Description |
|---|---|---:|---|---|
| `children` | node | Yes | — | A single initial or an Icon. |
| `size` | `"small"` \| `"medium"` \| `"large"` | No | `"medium"` | Diameter of the avatar: 20px, 32px or 40px. |
| `appearance` | `"neutral"` \| `"primary"` \| `"ai"` | No | `"neutral"` | Color scheme of the avatar. |
| `variant` | `"default"` \| `"conversation"` | No | `"default"` | Layout for medium avatars in conversation lists (B-013). |
| `badge` | node | No | — | Content of the corner badge, such as a channel logo. Ignored on `small`. |
| `badgeVariant` | `"logo"` \| `"dot"` | No | `"logo"` | Shape of the badge: a full-bleed logo, or a smaller plain dot (B-012). |
| `aria-label` | string | No | — | Accessible name. Exposes the avatar as an image. |
| `aria-labelledby` | string | No | — | Id of the element that names the avatar. Exposes the avatar as an image. |
| Other HTML attributes | — | No | — | Forwarded to the root element, except `style`, `children` and `tabIndex`. |

### Events

Not applicable — the avatar is not interactive.

### API Rules

- Each input MUST have one clear responsibility.
- Inputs MUST represent supported use cases.
- Equivalent behaviors SHOULD NOT be exposed through competing inputs.
- Internal implementation details MUST NOT be part of the public API.
- Default values MUST be explicitly documented when applicable.

---

## 4. Variants

| Variant | Purpose | When to use |
|---|---|---|
| `size="small"` (20px) | Fits inside a medium Button and next to a line of text. | Store account button, lists of stores, the author of an AI assistant message. |
| `size="medium"` (32px) | Identifies the owner of a list item or a block of content. | Conversation lists, comments. Not inside a Button. |
| `size="large"` (40px) | Leads a header or a welcome screen. | Welcome screens, profile headers. |
| `appearance="neutral"` | A store or a person, in gray. | Default. |
| `appearance="primary"` | A person or a contact, in the primary color. | Customer conversations and contacts. |
| `appearance="ai"` | An AI assistant. | With an Icon in the `ai-generative` color. |

### Rules

- Every size works with every appearance.
- The badge combines with every appearance on `medium` and `large`.

---

## 5. States

| State | Trigger | Expected behavior |
|---|---|---|
| Default | Rendered | Shows the circle and its content (B-001, B-002). |
| With badge | `badge` on `medium` or `large` | Shows the badge at the corner (B-006). |
| Loading | `Avatar.Skeleton` rendered instead | A circular skeleton with the same diameter as the avatar of that size (B-009). |

---

## 6. Behavioral Contract

### B-001 - Size

When `size` is `small`, `medium` or `large`, the avatar MUST render a circle of 20px, 32px or 40px respectively. Without `size`, it MUST render the `medium` circle.

### B-002 - Content size

The avatar MUST size an icon child to 12px on `small`, 20px on `medium` and 24px on `large`, whatever size the icon declares, and MUST center it.

### B-003 - Appearance

The avatar MUST use the colors of its `appearance` in the active theme: `neutral` a gray surface, `primary` the primary surface with primary-colored content and no border, `ai` the AI surface. Without `appearance`, it MUST use `neutral`.

### B-004 - Decorative by default

Without `aria-label` and `aria-labelledby`, the avatar MUST be hidden from assistive technologies.

### B-005 - Named image

With `aria-label` or `aria-labelledby`, the avatar MUST be exposed as an image with that name and MUST NOT be hidden from assistive technologies.

### B-006 - Badge

When `badge` is provided and `size` is `medium` or `large`, the avatar MUST show a round badge at its bottom-right corner. By default, the badge measures 12px on `medium` and 16px on `large`, overflows by 1px and has a 1.5px ring in the page background color. B-012 defines dot sizes and B-013 defines the medium conversation layout. An svg or img passed straight as the badge content, the element passed as its content, and an svg directly inside that element MUST fill the badge; deeper nested content keeps its own size. All badge content MUST be clipped to the badge circle. The circle MUST NOT clip the badge.

### B-007 - Badge ignored on small

When `badge` is provided and `size` is `small`, the avatar MUST NOT render the badge.

### B-008 - Badge hidden from assistive technologies

The badge MUST always be hidden from assistive technologies. Information it carries belongs in the avatar's accessible name or in visible text next to it.

### B-009 - Skeleton

`Avatar.Skeleton` MUST render a circular skeleton whose diameter matches the avatar of the same `size`: 20px, 32px or 40px, `medium` by default, and MUST NOT shrink inside a narrow flex row.

### B-010 - Not focusable

The avatar MUST NOT be reachable with the keyboard, even when a `tabIndex` is forwarded to it at runtime.

### B-011 - Unchanged structure without badge

Without a rendered badge, the avatar MUST render a single element containing only its content.

### B-012 - Dot badge

When `badgeVariant` is `dot` and the badge is rendered, the badge MUST be 8px on `medium` and 10px on `large`, with its center on the avatar's edge at the bottom-right (45°), and the same 1.5px ring and clipping as B-006. Without `badgeVariant`, or with `logo`, the badge MUST keep the B-006 sizes except for the medium conversation logo (B-013).

### B-013 - Conversation variant

A `medium` avatar with `variant="conversation"` MUST have a 1px outer ring in the page background color, even without a badge. When provided, a logo badge MUST measure 18px, extend 6px to the right and 2px below the circle, and use only the border in the logo. A dot MUST keep its B-012 size, position and ring. This variant MUST preserve the default layout on `small` and `large`.

---

## 7. Interaction Contract

### Pointer

Not applicable — the avatar has no pointer behavior of its own.

### Keyboard

Not applicable — the avatar is not focusable (B-010).

### Touch

Not applicable — the avatar has no touch behavior of its own.

### Focus

The avatar never receives focus (B-010). When it is placed inside a Button or a Link, focus belongs to that control.

---

## 8. Content Contract

### Labels

- One initial, not a full name or several letters. The initial is shown in uppercase.

### Supporting Content

- The name the avatar represents should be visible next to it. When it is not, the avatar needs `aria-label` (B-005).

### Icons

- An Icon as content takes the avatar's icon size (B-002).
- The badge takes a full-bleed logo, such as the channel's own colored logo, which fills its circle (B-006). It is not meant for text or numbers. Nimbus has no brand logos: the product provides them.

### Long Content

- More than one character is not supported content; the circle keeps its diameter and does not grow.

### Localization

- The initial comes from the consumer, already localized. Placement of the badge does not change in right-to-left layouts.

---

## 9. Layout and Responsive Behavior

### Sizing

- The avatar keeps its diameter and does not shrink inside a flex row (B-001).
- The badge takes no layout space. Allow for the default 1px overflow plus the 1.5px ring (B-006), the dot position (B-012), or the conversation logo offsets (B-013).

### Alignment

- The avatar is an inline element whose content is centered in the circle.

### Overflow

- Content larger than the circle is not supported; the badge is not clipped by the circle, and its content is clipped to the badge (B-006).

### Responsive Behavior

| Condition | Expected behavior |
|---|---|
| Any viewport | The avatar keeps the diameter of its `size`. |

---

## 10. Composition Contract

### Supported Composition

- Inside a Button, next to a Text, with `size="small"`.
- Next to a Text or a Title in lists, headers and messages.
- With an Icon as content.

### Unsupported Composition

- `size="medium"` or `size="large"` inside a Button: they are taller than a Button's content.
- Interactive elements as content or as badge.

### Nesting Rules

- An avatar does not contain another avatar.

### Multiple Instances

- Several avatars on the same page are independent.

---

## 11. Accessibility Contract

### Semantics

Decorative by default (B-004); an image when named (B-005).

### Accessible Name

From `aria-label` or `aria-labelledby` (B-005). The badge does not contribute to it (B-008).

### Keyboard Access

Not applicable — not focusable (B-010).

### Focus

Not applicable — not focusable (B-010).

### Screen Reader Behavior

A decorative avatar is not announced. A named avatar is announced as an image with its name. The badge is never announced (B-008).

### Visual Accessibility

- The content color of each appearance reaches at least 3:1 against its surface in every theme, so icons stay legible. `primary` reaches 4.5:1 in every theme, so its initials meet the text minimum too: the dark themes (`dark`, `next-dark`, `next-norteui-dark`) use `primary.textLow` for its content, because `primary.interactive` stays under 4.5:1 there.
- The default badge ring separates the logo from the circle. For the conversation variant, supply a logo with its own border. Include the channel in the visible text or accessible name.

---

## 12. Edge Cases

| Case | Expected behavior |
|---|---|
| `badge` on `small` | No badge is rendered (B-007). |
| `badge` with `aria-label` | The avatar keeps its name; the badge stays hidden (B-005, B-008). |
| `badge` set to `null` or `undefined` | No badge is rendered and the structure stays a single element (B-011). |
| `tabIndex` forwarded at runtime | Dropped; the avatar stays out of the tab order (B-010). |
| Icon larger than the icon size | Sized to the icon size of the avatar (B-002). |

---

## 13. Acceptance Criteria

### AC-001 - Size

**Given** an avatar with `size` small, medium, large or no size
**When** it is rendered
**Then** its circle measures 20px, 32px, 40px and 32px respectively (B-001).

### AC-002 - Icon size

**Given** an avatar of each size with an Icon as content
**When** it is rendered
**Then** the icon measures 12px, 20px and 24px respectively and is centered (B-002).

### AC-003 - Appearance

**Given** an avatar with `appearance` neutral, primary, ai or none
**When** it is rendered in each theme
**Then** it uses that appearance's colors, primary has no border, and neutral is used when none is given (B-003).

### AC-004 - Decorative

**Given** an avatar without `aria-label` or `aria-labelledby`
**When** it is rendered
**Then** it is hidden from assistive technologies and has no image role (B-004).

### AC-005 - Named

**Given** an avatar with `aria-label`, or with `aria-labelledby` pointing to a named element
**When** it is rendered
**Then** it is exposed as an image with that name (B-005).

### AC-006 - Badge on medium and large

**Given** an avatar of size medium or large with a `badge` and the default layout and logo variant
**When** it is rendered
**Then** the badge appears at the bottom-right corner, 12px or 16px respectively, with its 1.5px ring, its immediate content (and an svg directly inside it, as in `Icon`) fills it while deeper content keeps its own size, and all content is clipped to its circle, so nothing larger than the badge is visible outside it (B-006).

### AC-007 - Badge on small

**Given** an avatar of size small with a `badge`
**When** it is rendered
**Then** no badge is rendered (B-007).

### AC-008 - Badge hidden

**Given** an avatar with a rendered badge, named or decorative
**When** assistive technologies read it
**Then** the badge is not exposed and the avatar's name, if any, is unchanged (B-008).

### AC-009 - Skeleton

**Given** `Avatar.Skeleton` with size small, medium, large or no size
**When** it is rendered
**Then** it is a circle of 20px, 32px, 40px and 32px respectively that does not shrink in a narrow flex row (B-009).

### AC-010 - Not focusable

**Given** an avatar that receives `tabIndex` at runtime
**When** it is rendered
**Then** it has no `tabindex` and is not in the tab order (B-010).

### AC-011 - Structure without badge

**Given** an avatar without a rendered badge
**When** it is rendered
**Then** it is a single element containing only its content (B-011).

### AC-012 - Dot badge

**Given** an avatar of size medium or large with a `badge` and `badgeVariant="dot"`
**When** it is rendered
**Then** the badge is 8px or 10px respectively, centered on the avatar's edge at the bottom-right, with its 1.5px ring and its content clipped to its circle; the default layout with `logo` or no `badgeVariant` keeps 12px or 16px (B-012).

### AC-013 - Conversation variant

**Given** a medium conversation avatar on a selected or unselected row
**When** rendered with or without a channel
**Then** a 1px ring surrounds the 32px avatar. A supplied logo measures 18px including its border, extends 6px right and 2px down, and has no additional ring. A dot keeps its 8px diameter, position and ring. Other sizes keep their default layout (B-013).

### Acceptance Criteria Rules

- Every normative behavior MUST be covered by at least one Acceptance Criterion.
- Each Acceptance Criterion MUST reference the behavior IDs (such as `B-001`) or exact contract sections it verifies.
- Acceptance Criteria MUST be testable.
- Acceptance Criteria MUST describe user- or consumer-observable outcomes.
- Acceptance Criteria MUST NOT refer to implementation details.
- Acceptance Criteria SHOULD cover core behavior, states, interactions, accessibility and relevant edge cases.

---

## 14. Origin of Guarantees

| Acceptance Criterion | Behavior or contract section | Origin | Contract basis | Source or proposal rationale |
|---|---|---|---|---|
| AC-001 | B-001 (small, large) | Supported | reconstructed | Existing size stories and README, issue #662 |
| AC-001 | B-001 (medium 32px) | Supported | established | Issue #740: medium becomes 32px for conversation lists |
| AC-002 | B-002 | Supported | established | Issue #740 (20px icon on 32px); small and large reconstructed from the existing theme values |
| AC-003 | B-003 (neutral, ai) | Supported | reconstructed | Existing appearance stories and README |
| AC-003 | B-003 (primary) | Supported | established | Issue #740: the conversation list avatar uses the primary color |
| AC-004 | B-004 | Supported | reconstructed | `avatar.spec.tsx` accessibility tests |
| AC-005 | B-005 | Supported | reconstructed | `avatar.spec.tsx` accessibility tests |
| AC-006 | B-006 | Supported | established | Issue #740: channel badge at the bottom-right corner |
| AC-006 | B-006 (16px on large, ring, full-bleed content) | Supported | established | Issue #740 asks the badge to scale with the avatar; the Nuvem Chat design fills the badge with the channel logo and a 1.5px white ring |
| AC-007 | B-007 | Supported | established | Issue #740: badge on medium and large only |
| AC-008 | B-008 | Design choice | — | §11 requires a single source for the name; the channel goes in the name or visible text |
| AC-009 | B-009 | Supported | reconstructed | `avatarSkeleton.spec.tsx`, updated for the 32px medium |
| AC-010 | B-010 | Supported | reconstructed | `avatar.spec.tsx` tabIndex test |
| AC-011 | B-011 | Design choice | — | Keeps existing consumers' structure unchanged when no badge is used |
| AC-012 | B-012 | Design choice | — | A dot without a glyph needs less room than a logo; sizes reuse the badge iconSize tokens |
| AC-013 | B-013 | Design choice | — | Nuvem Chat proposal on PR #747 for selected rows and bordered channel logos |

---

## 15. Compatibility and Migration

| Area | Impact | Affected contract reference |
|---|---|---|
| Public API | Adds `appearance="primary"` and the optional `badge`, `badgeVariant` and `variant` inputs. | §3 |
| Behavior and defaults | `medium`, the default size, grows from 24px to 32px, with a 20px icon and a larger initial. | B-001, B-002 |
| Layout and content | Avatars without `size` or with `size="medium"` take 8px more in width and height. | §9 |
| Accessibility and interactions | No change. | §11 |
| Supported composition | `medium` no longer fits inside a Button; only `small` does. | §10 |

- Backward compatibility: compatible for `small` and `large`; `medium` changes its visual size.
- Migration required: Yes, for layouts that need the previous 24px avatar.
- Consumer migration steps, when required: where a 24px avatar was intended, or a `medium` avatar sits inside a Button, use `size="small"` (20px) and review the spacing next to it.

---

## 16. Test Traceability

| Acceptance Criterion | Behavior or contract section | Verification scenario | Storybook or preview reference | Automated test reference |
|---|---|---|---|---|
| AC-001 | B-001 | Each size renders its size class; medium is the default. | `atomic/Avatar` Sizes story | `avatar.spec.tsx` size tests |
| AC-002 | B-002 | An icon in each size renders at the icon size. | `atomic/Avatar` Sizes story | — |
| AC-003 | B-003 | Each appearance renders its class; neutral is the default. | `atomic/Avatar` Appearances story, each theme | `avatar.spec.tsx` appearance tests |
| AC-004 | B-004 | No name: `aria-hidden` and no `img` role. | — | `avatar.spec.tsx` decorative test |
| AC-005 | B-005 | `aria-label` and `aria-labelledby` give an `img` with that name. | — | `avatar.spec.tsx` named tests |
| AC-006 | B-006 | Medium and large render the badge; it is visible and unclipped. | `atomic/Avatar` WithBadge story | `avatar.spec.tsx` badge tests |
| AC-007 | B-007 | Small with a badge renders no badge. | — | `avatar.spec.tsx` badge on small test |
| AC-008 | B-008 | The badge is `aria-hidden` and the name is unchanged. | — | `avatar.spec.tsx` badge accessibility test |
| AC-009 | B-009 | The skeleton measures each size, 32px by default. | `atomic/Avatar/Avatar.Skeleton` stories | `avatarSkeleton.spec.tsx` |
| AC-010 | B-010 | A forwarded `tabIndex` does not reach the element. | — | `avatar.spec.tsx` tabIndex test |
| AC-011 | B-011 | Without a badge the root has only the content as child. | — | `avatar.spec.tsx` structure test |
| AC-012 | B-012 | `dot` uses the dot size, `logo` the logo size. | `atomic/Avatar` Conversation list story | `avatar.spec.tsx` badgeVariant tests |
| AC-013 | B-013 | Only medium uses the conversation layout. | `atomic/Avatar` ConversationWithBorderedLogo story | `avatar.spec.tsx` conversation tests |
