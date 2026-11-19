import React from "react";
import { Title } from "@nimbus-ds/title";
import { card } from "@nimbus-ds/styles";

import { type CardHeaderProps } from "./cardHeader.types";

const CardHeader: React.FC<CardHeaderProps> = ({
  className,
  style: _style,
  padding = "none",
  title,
  children,
  ...rest
}) => (
  <div
    className={[
      className,
      card.subComponents.header.sprinkle({ padding }),
      title && children && card.classnames.container__header__withTitle,
    ]
      .filter(Boolean)
      .join(" ")}
    {...rest}
  >
    {title && (
      <Title
        data-testid="header-title"
        as="h4"
        className={card.classnames.container__header__title}
      >
        {title}
      </Title>
    )}
    {children}
  </div>
);

export { CardHeader };
