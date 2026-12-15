import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Box } from "@nimbus-ds/box";
import { Button } from "@nimbus-ds/button";
import { Link as LinkComponent } from "@nimbus-ds/link";
import { Alert } from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Composite/Alert",
  component: Alert,
  argTypes: {
    children: { control: { disable: true } },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const basic: Story = {
  args: {
    appearance: "neutral",
    title: "Alert title",
    children: "Alert content",
  },
};

export const neutral: Story = {
  args: {
    appearance: "neutral",
    title: "Alert title",
    children: "Alert content",
  },
};

export const primary: Story = {
  args: {
    appearance: "primary",
    title: "Alert title",
    children: "Alert content",
  },
};

export const success: Story = {
  args: {
    appearance: "success",
    title: "Alert title",
    children: "Alert content",
  },
};

export const warning: Story = {
  args: {
    appearance: "warning",
    title: "Alert title",
    children: "Alert content",
  },
};

export const danger: Story = {
  args: {
    appearance: "danger",
    title: "Alert title",
    children: "Alert content",
  },
};

export const stressed: Story = {
  args: {
    title: "Very long title with a lot of characters",
    children:
      "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Suspendisse convallis, urna eu blandit iaculis, lacus ante faucibus dui, ut tempus velit lectus non nunc. Aenean.",
  },
};

export const variableContent: Story = {
  args: {
    title: "Alert with components as children",
    children: (
      <>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc eget.
        <Box display="flex" gap="2" flexWrap="wrap">
          <Button>Primary action</Button>
          <Button>Secondary action</Button>
        </Box>
      </>
    ),
  },
};

const actionAppearances = [
  { alert: "neutral", button: "neutral" },
  { alert: "primary", button: "neutral" },
  { alert: "success", button: "success" },
  { alert: "warning", button: "warning" },
  { alert: "danger", button: "danger" },
] as const;

/**
 * Actions are passed as children: a small Button and a caption Link. Neutral
 * and primary alerts use the neutral Button; success, warning and danger use
 * the Button of their own appearance.
 */
export const withActions: Story = {
  render: () => (
    <Box display="flex" flexDirection="column" gap="4">
      {actionAppearances.map(({ alert, button }) => (
        <Alert
          key={alert}
          appearance={alert}
          title="Alert title"
          onRemove={() => undefined}
        >
          Alert content
          <Box display="flex" alignItems="center" gap="2" flexWrap="wrap">
            {/* type="button" on both: inside a form, a button without a
                type submits it. */}
            <Button type="button" appearance={button} size="small">
              Button
            </Button>
            <LinkComponent
              as="button"
              type="button"
              appearance="neutral"
              fontSize="caption"
              lineHeight="caption"
              textDecoration="underline"
            >
              Link
            </LinkComponent>
          </Box>
        </Alert>
      ))}
    </Box>
  ),
};
