import React, { type HTMLAttributes } from "react";
import { avatar } from "@nimbus-ds/styles";

import { type AvatarProps, type AvatarComponents } from "./avatar.types";
import { AvatarSkeleton } from "./components";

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
  badge,
  badgeVariant = "logo",
  outlined = false,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...rest
}: AvatarProps) => {
  const isDecorative = !ariaLabel && !ariaLabelledBy;
  // Content React renders as nothing (null, undefined, booleans, "" or an
  // empty list, as in `badge={channel && <Icon />}`) means no badge; 0 is
  // still content.
  const hasBadge = React.Children.toArray(badge).some((child) => child !== "");
  // An older @nimbus-ds/styles has no badge classes: skip the badge instead of
  // rendering it unpositioned inside the circle.
  const hasBadgeStyles = Boolean(
    avatar.classnames.badge && avatar.classnames.withBadge
  );
  const badgeSize =
    hasBadge && hasBadgeStyles && size !== "small" ? size : null;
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
        outlined && avatar.classnames.outlined,
        badgeSize && avatar.classnames.withBadge
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
      {badgeSize && (
        <span
          aria-hidden="true"
          className={[
            avatar.classnames.badge,
            // An older @nimbus-ds/styles has no dot sizes: fall back to the
            // logo badge size.
            (badgeVariant === "dot" &&
              avatar.classnames.badgeDot?.[badgeSize]) ||
              avatar.classnames.badgeSize?.[badgeSize]
          ]
            .filter(Boolean)
            .join(" ")}
        >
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
