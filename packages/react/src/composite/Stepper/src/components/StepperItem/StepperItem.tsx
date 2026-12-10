import React, { useCallback, useContext, useMemo } from "react";
import { Icon } from "@nimbus-ds/icon";
import { Text } from "@nimbus-ds/text";
import { CheckCircleIcon, CheckIcon } from "@nimbus-ds/icons";
import { stepper, useTheme } from "@nimbus-ds/styles";

import { type StepperItemProps } from "./stepperItem.types";
import { StepperContext } from "../StepperContext";
import {
  isNorteUiTheme,
  joinClassNames,
  StepperItemState,
} from "./StepperItem.definitions";

/**
 * StepperItem represents a single step in the stepper component.
 * It displays the step number or check icon, label, and connecting line.
 */
const StepperItem: React.FC<StepperItemProps> = ({
  className,
  style: _style,
  step,
  label,
  ...rest
}: StepperItemProps) => {
  const { totalSteps, activeStep, selectedStep, onSelect } =
    useContext(StepperContext);
  const { currentTheme } = useTheme();
  const norteUi = isNorteUiTheme(currentTheme);

  // Determine step state based on context
  const stepState = useMemo(() => {
    if (selectedStep === step) return StepperItemState.SELECTED;
    if (step === activeStep) return StepperItemState.STARTED;
    if (step < activeStep) return StepperItemState.COMPLETED;
    return StepperItemState.PENDING;
  }, [activeStep, selectedStep, step]);

  const isPendingStep = stepState === StepperItemState.PENDING;
  const isSelectedStep = stepState === StepperItemState.SELECTED;
  const isCompletedStep = stepState === StepperItemState.COMPLETED;
  const isLastStep = step === totalSteps - 1;
  // Pending steps and the current one do nothing when activated, so they stay
  // out of the tab order.
  const isSelectable = Boolean(onSelect) && !isPendingStep && !isSelectedStep;

  const handleInteraction = (event?: React.KeyboardEvent) => {
    if (event && event.key !== "Enter" && event.key !== " ") return;

    event?.preventDefault();

    // Only allow interaction with non-pending and non-selected steps
    if (onSelect && isSelectable) {
      onSelect(step);
    }
  };

  const renderStepIcon = useCallback(() => {
    if (isCompletedStep) {
      return (
        <Icon
          // Norte UI uses the plain check; other themes keep the circled one.
          source={
            norteUi ? (
              <CheckIcon size="small" />
            ) : (
              <CheckCircleIcon size="small" />
            )
          }
          // Norte UI inherits the check color from the completed icon class,
          // which also changes it on hover. Other themes keep the explicit
          // color, so they look the same with an older @nimbus-ds/styles.
          color={norteUi ? "currentColor" : "success-textHigh"}
        />
      );
    }

    return (
      <Text
        as="span"
        color="currentColor" // Inherits color from parent item state classes
        fontSize="caption"
        fontWeight="medium"
      >
        {step + 1}
      </Text>
    );
  }, [isCompletedStep, norteUi, step]);

  return (
    <>
      <div
        className={joinClassNames(
          className,
          stepper.classnames.item,
          (isPendingStep || isSelectedStep) && stepper.classnames.item__disabled
        )}
        role="button"
        tabIndex={isSelectable ? 0 : -1}
        aria-current={isSelectedStep ? "step" : undefined}
        aria-disabled={isPendingStep ? true : undefined}
        onKeyDown={handleInteraction}
        onClick={() => handleInteraction()}
        {...rest}
      >
        <div
          className={joinClassNames(
            stepper.classnames.item__icon,
            stepper.classnames[`item__icon_${stepState}`]
          )}
        >
          {renderStepIcon()}
        </div>

        {label && (
          <span
            className={joinClassNames(
              stepper.classnames.item__label,
              stepper.classnames[`item__label_${stepState}`]
            )}
          >
            {label}
          </span>
        )}
      </div>
      {!isLastStep && <div className={stepper.classnames.item__line} />}
    </>
  );
};

StepperItem.displayName = "Stepper.Item";

export { StepperItem };
