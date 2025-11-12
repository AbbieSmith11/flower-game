import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    controls: { expanded: true },
  },
  argTypes: {
    onClick: { action: "Clicked" },
    size: {
      control: { type: "radio" },
      options: ["s", "m", "l"],
    },
    variant: {
      control: { type: "select" },
      options: ["primary", "secondary"],
    },
    iconEnd: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    label: "Click Me",
  },
};

export const Secondary: Story = {
  args: {
    label: "Secondary",
    variant: "secondary",
    size: "m",
  },
};

export const Sizes: Story = {
  args: {
    label: "Size Example",
    variant: "primary",
  },
  render: (args) => (
    <div style={{ display: "flex", gap: "1rem" }}>
      <Button {...args} size="s" label="small"></Button>
      <Button {...args} size="m" label="medium"></Button>
      <Button {...args} size="l" label="large"></Button>
    </div>
  ),
};

export const WithIcons: Story = {
  args: {
    label: "Flower",
    iconEnd: false,
  },
  render: (args) => (
    <div>
      <Button {...args} label="icon Start" iconEnd={false}></Button>
      <Button {...args} label="icon End" iconEnd={true}></Button>
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    label: "disabled",
    disabled: true,
  },
};
