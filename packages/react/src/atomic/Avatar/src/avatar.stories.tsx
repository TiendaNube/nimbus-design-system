import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Box } from "@nimbus-ds/box";
import { Button } from "@nimbus-ds/button";
import { Icon } from "@nimbus-ds/icon";
import {
  GenerativeStarsIcon,
  InstagramIcon,
  TiendanubeIcon,
  UserIcon,
  WhatsappIcon
} from "@nimbus-ds/icons";
import { themeVars } from "@nimbus-ds/styles";
import { Text } from "@nimbus-ds/text";

import { Avatar } from "./Avatar";

/*
 * Stand-in for a channel logo, which fills the badge. Products pass the
 * channel's own logo; Nimbus has no brand logos. The colors come from the
 * theme, as in the Nuvem Chat design: WhatsApp in success.interactive,
 * Instagram in the darker AI pink, the online store (Tiendanube logo) in
 * primary.interactive. The glyph is optional: without it, and with
 * badgeVariant="dot", the badge is a smaller plain dot in the channel color.
 */
const channelColors = {
  whatsapp: themeVars.colors.success.interactive,
  instagram: themeVars.colors.aiGradient.pinkHigh,
  store: themeVars.colors.primary.interactive
};

const ChannelLogo = ({
  channel,
  source
}: {
  channel: keyof typeof channelColors;
  source: React.ReactNode;
}) => (
  <span
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "50%",
      background: channelColors[channel]
    }}
  >
    {source && <Icon color="neutral-background" source={source} />}
  </span>
);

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
    badge: (
      <ChannelLogo channel="whatsapp" source={<WhatsappIcon size={8} />} />
    ),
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
        {
          name: "Avatar WhatsApp",
          channel: "whatsapp" as const,
          icon: <WhatsappIcon size={8} />
        },
        {
          name: "Avatar Instagram",
          channel: "instagram" as const,
          icon: <InstagramIcon size={8} />
        },
        {
          name: "Avatar Store",
          channel: "store" as const,
          icon: <TiendanubeIcon size={8} />
        }
      ].map(({ name, channel: logo, icon }) => (
        <Box key={name} display="flex" alignItems="center" gap="2">
          <Avatar
            appearance="primary"
            badge={<ChannelLogo channel={logo} source={icon} />}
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
          badge={
            <ChannelLogo
              channel="whatsapp"
              source={<WhatsappIcon size={10} />}
            />
          }
        >
          <Icon color="currentColor" source={<UserIcon />} />
        </Avatar>
        <Text fontWeight="bold">Avatar large WhatsApp</Text>
      </Box>
      <Box display="flex" alignItems="center" gap="2">
        <Avatar
          appearance="primary"
          badgeVariant="dot"
          badge={<ChannelLogo channel="store" source={null} />}
        >
          <Icon color="currentColor" source={<UserIcon />} />
        </Avatar>
        <Text fontWeight="bold">Avatar Store dot</Text>
      </Box>
    </Box>
  )
};

/** The product supplies one bordered image. The example simulates it with a padded logo. */
export const ConversationWithBorderedLogo: Story = {
  args: {
    appearance: "primary",
    variant: "conversation",
    "aria-label": "Customer on WhatsApp",
    children: <Icon color="currentColor" source={<UserIcon />} />,
    badge: (
      <Box
        as="span"
        display="flex"
        alignItems="center"
        justifyContent="center"
        backgroundColor="neutral-background"
      >
        <ChannelLogo channel="whatsapp" source={<WhatsappIcon size={14} />} />
      </Box>
    )
  },
  render: (args) => (
    <Box display="flex" flexDirection="column">
      <Box backgroundColor="primary-surface" padding="4">
        <Avatar {...args} />
      </Box>
      <Box backgroundColor="neutral-background" padding="4">
        <Avatar {...args} />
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
