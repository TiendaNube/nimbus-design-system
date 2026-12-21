import React, { type HTMLAttributes } from "react";
import { avatar } from "@nimbus-ds/styles";

import type {
  AvatarBadgeVariant,
  AvatarComponents,
  AvatarProps,
  AvatarSize
} from "./avatar.types";
import { AvatarSkeleton } from "./components";

const getBadgeClassName = (
  size: AvatarSize,
  badge: React.ReactNode,
  badgeVariant: AvatarBadgeVariant
): string | null => {
  const styles = avatar.classnames;
  // Older styles may not support badges at all.
  if (size === "small" || !styles.badge || !styles.withBadge) return null;

  // Ignore empty React children but keep numeric content such as 0.
  const hasContent = React.Children.toArray(badge).some(
    (child) => child !== ""
  );
  if (!hasContent) return null;

  // Fall back to the logo size when older styles lack the dot classes.
  const dot = badgeVariant === "dot" && styles.badgeDot?.[size];
  return [styles.badge, dot || styles.badgeSize?.[size]]
    .filter(Boolean)
    .join(" ");
};

/**
 * Avatar shows the identity of a store, a person or an AI assistant with an
 * initial or an icon inside a circle.
 *
 * @example
 * // whatsappLogo: the channel logo, provided by the product.
 * import whatsappLogo from "./assets/whatsapp-logo.svg";
 *
 * <Avatar size="small">R</Avatar>
 * <Avatar
 *   appearance="primary"
 *   badge={<img src={whatsappLogo} alt="" />}
 * >
 *   <Icon source={<UserIcon />} color="currentColor" />
 * </Avatar>
 */
const Avatar: React.FC<AvatarProps> & AvatarComponents = ({
  className,
  children,
  size = "medium",
  appearance = "neutral",
  variant = "default",
  badge,
  badgeVariant = "logo",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...rest
}: Readonly<AvatarProps>) => {
  const isDecorative = !ariaLabel && !ariaLabelledBy;
  const badgeClassName = getBadgeClassName(size, badge, badgeVariant);
  const isConversation = variant === "conversation" && size === "medium";
  // The types leave out tabIndex, but a wrapper can still forward it at
  // runtime. The avatar is never focusable, so drop it before the span.
  const spanProps: HTMLAttributes<HTMLElement> = { ...rest };
  delete spanProps.tabIndex;

  return (
    <span
      {...spanProps}
      role={isDecorative ? undefined : "img"}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-hidden={isDecorative ? true : undefined}
      className={[
        className,
        avatar.classnames.base,
        avatar.classnames.size[size],
        avatar.classnames.appearance[appearance],
        isConversation && avatar.classnames.conversation,
        badgeClassName && avatar.classnames.withBadge
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
      {badgeClassName && (
        <span aria-hidden="true" className={badgeClassName}>
          {badge}
        </span>
      )}
    </span>
  );
};

Avatar.Skeleton = AvatarSkeleton;
Avatar.displayName = "Avatar";
Avatar.Skeleton.displayName = "Avatar.Skeleton";

export { Avatar };
