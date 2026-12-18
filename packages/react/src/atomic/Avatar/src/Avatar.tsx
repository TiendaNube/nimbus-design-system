import React, { type HTMLAttributes } from "react";
import { avatar } from "@nimbus-ds/styles";

import { type AvatarProps, type AvatarComponents } from "./avatar.types";
import { AvatarSkeleton } from "./components";

/**
 * Avatar shows the identity of a store, a person or an AI assistant with an
 * initial or an icon inside a circle.
 *
 * @example
 * <Avatar size="small">R</Avatar>
 * <Avatar appearance="primary" badge={<WhatsappIcon />}>
 *   <Icon source={<UserIcon />} color="currentColor" />
 * </Avatar>
 */
const Avatar: React.FC<AvatarProps> & AvatarComponents = ({
  className,
  children,
  size = "medium",
  appearance = "neutral",
  badge,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...rest
}: AvatarProps) => {
  const isDecorative = !ariaLabel && !ariaLabelledBy;
  // React renders null, undefined and booleans as nothing, so they mean no
  // badge (`badge={hasChannel && <Icon />}`); 0 is still content.
  const hasBadge =
    badge !== null && badge !== undefined && typeof badge !== "boolean";
  const badgeSize = hasBadge && size !== "small" ? size : null;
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
        badgeSize && avatar.classnames.withBadge,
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
            avatar.classnames.badgeSize?.[badgeSize],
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
