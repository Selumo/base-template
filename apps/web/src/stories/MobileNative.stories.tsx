import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  MobileHomeAppBlock,
  MobileOnboardingBlock,
  MobileSettingsBlock,
} from "@/widgets/blocks/mobile-native-blocks";

const meta: Meta = {
  title: "Blocks/Mobile Native (Expo)",
};

export default meta;

export const AllMobileScreens: StoryObj = {
  render: () => (
    <div className="flex flex-wrap items-start justify-center gap-8">
      <MobileHomeAppBlock />
      <MobileOnboardingBlock />
      <MobileSettingsBlock />
    </div>
  ),
};

export const HomeAndTabs: StoryObj = {
  render: () => <MobileHomeAppBlock />,
};

export const OnboardingAuth: StoryObj = {
  render: () => <MobileOnboardingBlock />,
};

export const NativeSettings: StoryObj = {
  render: () => <MobileSettingsBlock />,
};
