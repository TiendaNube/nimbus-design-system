import React from "react";
import { alert, useTheme } from "@nimbus-ds/styles";
import { CloseIcon } from "@nimbus-ds/icons";
import { Title } from "@nimbus-ds/title";
import { Icon } from "@nimbus-ds/icon";

import { AlertSkeleton } from "./components";
import { type AlertProps, type AlertComponents } from "./alert.types";
import { alertVariants, isNorteUiTheme } from "./alert.definitions";

const Alert: React.FC<AlertProps> & AlertComponents = ({
  className,
  style: _style,
  title,
  appearance = "neutral",
  children,
  onRemove,
  show = true,
  ...rest
}: AlertProps) => {
  const { currentTheme } = useTheme();
  const AlertIcon = alertVariants[appearance].icon;

  if (!show) {
    return null;
  }

  const icon = <Icon color={`${appearance}-textLow`} source={<AlertIcon />} />;
  const heading = title && (
    <Title as="h6" color={`${appearance}-textHigh`} lineHeight="4">
      {title}
    </Title>
  );
  // Norte UI puts the icon in a row with the title, so the content starts at
  // the left edge of the Alert. The other themes keep the icon in its own
  // column beside the title and the content. So does an Alert without a title,
  // which would leave the icon alone in the row, and an older @nimbus-ds/styles
  // that does not have the row class yet.
  const titleRowClass: string | undefined = alert.classnames.container__title;
  const titleRow =
    isNorteUiTheme(currentTheme) && Boolean(title) && Boolean(titleRowClass);

  return (
    <div
      {...rest}
      aria-live="polite"
      role={alertVariants[appearance].role}
      className={[className, alert.classnames.appearance[appearance]]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={alert.classnames.container}>
        {!titleRow && icon}
        <div className={alert.classnames.container__body}>
          {titleRow ? (
            <div className={titleRowClass}>
              {icon}
              {heading}
            </div>
          ) : (
            heading
          )}
          <div className={alert.classnames.container__content}>{children}</div>
        </div>
      </div>
      {onRemove && (
        <button
          aria-label="Dismiss alert"
          className={alert.classnames.container__close_appearance[appearance]}
          data-testid="dismiss-alert-button"
          type="button"
          onClick={onRemove}
          tabIndex={0}
        >
          <Icon color={`${appearance}-textLow`} source={<CloseIcon />} />
        </button>
      )}
    </div>
  );
};

Alert.Skeleton = AlertSkeleton;
Alert.displayName = "Alert";
Alert.Skeleton.displayName = "Alert.Skeleton";

export { Alert };
