import {
  buttonStyles,
  containerStyles,
} from "./nimbus-segmented-control.css";

export const segmentedControl = {
  classnames: { ...containerStyles },
  subcomponents: {
    button: {
      classnames: { ...buttonStyles },
    },
  },
};
