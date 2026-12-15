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
}) => {
  // Children.toArray drops null, undefined and booleans but keeps 0, so a
  // numeric zero still counts as content for the title row.
  const hasChildren = React.Children.toArray(children).length > 0;

  return (
    <div
      className={[
        className,
        card.subComponents.header.sprinkle({ padding }),
        title && hasChildren && card.classnames.container__header__withTitle,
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
};

export { CardHeader };
