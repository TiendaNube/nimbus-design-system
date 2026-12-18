import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Box } from "@nimbus-ds/box";
import { Button } from "@nimbus-ds/button";
import { Icon } from "@nimbus-ds/icon";
import {
  GenerativeStarsIcon,
  InstagramIcon,
  OnlineStoreIcon,
  UserIcon,
  WhatsappIcon
} from "@nimbus-ds/icons";
import { Text } from "@nimbus-ds/text";

import { Avatar } from "./Avatar";

const meta: Meta<typeof Avatar> = {
  title: "Atomic/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {
    children: { control: { disable: true } }
  }
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const basic: Story = {
  args: {
    children: "A"
  }
};

export const small: Story = {
  args: {
    size: "small",
    children: "A"
  }
};

export const large: Story = {
  args: {
    size: "large",
    children: "A"
  }
};

/** Welcome screen of an AI assistant chat. */
export const aiLarge: Story = {
  args: {
    size: "large",
    appearance: "ai",
    children: <Icon color="ai-generative" source={<GenerativeStarsIcon />} />
  }
};

export const withIcon: Story = {
  args: {
    children: <Icon color="currentColor" source={<UserIcon />} />
  }
};

export const ai: Story = {
  args: {
    appearance: "ai",
    children: <Icon color="ai-generative" source={<GenerativeStarsIcon />} />
  }
};

/** A person or a contact, such as a customer in a conversation list. */
export const primary: Story = {
  args: {
    appearance: "primary",
    children: <Icon color="currentColor" source={<UserIcon />} />
  }
};

/** Channel of a conversation in the corner. The badge shows on medium and large only. */
export const withBadge: Story = {
  args: {
    appearance: "primary",
    "aria-label": "Avatar WhatsApp",
    badge: <Icon color="primary-interactive" source={<WhatsappIcon />} />,
    children: <Icon color="currentColor" source={<UserIcon />} />
  }
};

export const sizes: Story = {
  render: () => (
    <Box display="flex" alignItems="center" gap="4">
      <Avatar size="small">A</Avatar>
      <Avatar>A</Avatar>
      <Avatar size="large">A</Avatar>
      <Avatar size="small">
        <Icon color="currentColor" source={<UserIcon />} />
      </Avatar>
      <Avatar>
        <Icon color="currentColor" source={<UserIcon />} />
      </Avatar>
      <Avatar size="large">
        <Icon color="currentColor" source={<UserIcon />} />
      </Avatar>
    </Box>
  )
};

/** Customer conversations, each with the channel it comes from. */
export const conversationList: Story = {
  render: () => (
    <Box display="flex" flexDirection="column" gap="4">
      {[
        { name: "Avatar WhatsApp", channel: <WhatsappIcon /> },
        { name: "Avatar Instagram", channel: <InstagramIcon /> },
        { name: "Avatar Store", channel: <OnlineStoreIcon /> }
      ].map(({ name, channel }) => (
        <Box key={name} display="flex" alignItems="center" gap="2">
          <Avatar
            appearance="primary"
            badge={<Icon color="primary-interactive" source={channel} />}
          >
            <Icon color="currentColor" source={<UserIcon />} />
          </Avatar>
          <Text fontWeight="bold">{name}</Text>
        </Box>
      ))}
      <Box display="flex" alignItems="center" gap="2">
        <Avatar
          size="large"
          appearance="primary"
          badge={<Icon color="primary-interactive" source={<WhatsappIcon />} />}
        >
          <Icon color="currentColor" source={<UserIcon />} />
        </Avatar>
        <Text fontWeight="bold">Avatar large WhatsApp</Text>
      </Box>
    </Box>
  )
};

export const withAccessibleName: Story = {
  args: {
    "aria-label": "Avatar",
    children: "A"
  }
};

/** Store account button of the Admin global bar. */
export const insideButton: Story = {
  render: () => (
    <Button appearance="transparent">
      <Avatar size="small">A</Avatar>
      Avatar
    </Button>
  )
};

/** Header of an AI assistant answer in a chat. */
export const aiAssistantHeader: Story = {
  render: () => (
    <Box display="flex" alignItems="center" gap="2">
      <Avatar size="small" appearance="ai">
        <Icon color="ai-generative" source={<GenerativeStarsIcon />} />
      </Avatar>
      <Text fontWeight="bold">Lumi</Text>
    </Box>
  )
};
