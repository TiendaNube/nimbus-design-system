import { type HTMLAttributes, type ReactNode } from "react";
import { type AvatarSkeleton } from "./components";

export interface AvatarComponents {
  Skeleton: typeof AvatarSkeleton;
}

/**
 * Size of the avatar. `small` (20px) fits inside a Button and next to a line
 * of text; `medium` (32px) identifies who a list item or a block of content
 * belongs to; `large` (40px) leads a header or a welcome screen. Only `small`
 * fits inside a Button.
 */
export type AvatarSize = "small" | "medium" | "large";

/**
 * Color scheme of the avatar. `neutral` identifies a store or a person;
 * `primary` identifies a person or a contact in the primary color; `ai`
 * identifies an AI assistant.
 */
export type AvatarAppearance = "neutral" | "primary" | "ai";

/**
 * Shape of the corner badge. A `logo` measures 12px on `medium` (18px for
 * `conversation`) and 16px on `large`. A `dot` is a plain circle without a
 * glyph, 8px on `medium` and 10px on `large`.
 */
export type AvatarBadgeVariant = "logo" | "dot";

export interface AvatarProperties {
  /**
   * Content of the avatar: a single initial or an Icon.
   * @TJS-type React.ReactNode
   */
  children: ReactNode;
  /**
   * Size of the avatar.
   * @default medium
   */
  size?: AvatarSize;
  /**
   * Color scheme of the avatar.
   * @default neutral
   */
  appearance?: AvatarAppearance;
  /**
   * Use `conversation` on medium avatars to separate the circle from a
   * selected row and fit an 18px channel logo with its own border.
   * Dot badges keep their size and ring. Small and large avatars keep their usual layout.
   * @default default
   */
  readonly variant?: "default" | "conversation";
  /**
   * Content of the corner badge, such as a channel logo. Shown only on
   * `medium` and `large`, and always hidden from assistive technologies: put
   * what it means in the accessible name or in visible text. Pass only
   * decorative, non-interactive content: a focusable element inside it would
   * be reachable with the keyboard but hidden from screen readers. The content
   * fills the badge and is clipped to a circle, so pass a full-bleed logo,
   * such as the channel's own colored logo. For the medium conversation
   * variant, include the border in the artwork.
   * @TJS-type React.ReactNode
   */
  badge?: ReactNode;
  /**
   * Shape of the corner badge: `logo` for a full-bleed logo, `dot` for a
   * smaller plain dot. For `dot`, pass an element with a background color and
   * no glyph as `badge`.
   * @default logo
   */
  badgeVariant?: AvatarBadgeVariant;
  /**
   * Accessible name of the avatar. Without it the avatar is decorative and
   * hidden from assistive technologies, which is right when the name it
   * represents is visible next to it.
   */
  "aria-label"?: string;
  /**
   * Id of the element that names the avatar. Like `aria-label`, it exposes the
   * avatar as an image with that name.
   */
  "aria-labelledby"?: string;
}

/**
 * The avatar is not interactive, so it does not take `tabIndex`: a focusable
 * avatar would land the focus on an element hidden from assistive technologies.
 */
export type AvatarProps = AvatarProperties &
  Omit<
    HTMLAttributes<HTMLElement>,
    "children" | "aria-label" | "aria-labelledby" | "style" | "tabIndex"
  >;
