import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { AuthBlock } from "@/widgets/blocks/auth-block";
import { HeroBlock } from "@/widgets/blocks/hero-block";
import { DashboardShellBlock } from "@/widgets/blocks/dashboard-shell";
import { PricingBlock } from "@/widgets/blocks/pricing-block";
import { NavbarBlock } from "@/widgets/blocks/navbar-block";
import { BentoFeaturesBlock } from "@/widgets/blocks/bento-features-block";
import { FaqBlock } from "@/widgets/blocks/faq-block";
import { SettingsBlock } from "@/widgets/blocks/settings-block";
import { FooterBlock } from "@/widgets/blocks/footer-block";

const meta: Meta = {
  title: "Blocks/Page Layouts",
};

export default meta;

export const Navbar: StoryObj = {
  render: () => <NavbarBlock />,
};

export const HeroCentered: StoryObj = {
  render: () => <HeroBlock variant="centered" />,
};

export const HeroSplit: StoryObj = {
  render: () => <HeroBlock variant="split" />,
};

export const BentoFeatures: StoryObj = {
  render: () => <BentoFeaturesBlock />,
};

export const Pricing: StoryObj = {
  render: () => <PricingBlock />,
};

export const FaqAEO: StoryObj = {
  render: () => <FaqBlock />,
};

export const AuthCentered: StoryObj = {
  render: () => <AuthBlock layout="centered" />,
};

export const AuthSplit: StoryObj = {
  render: () => <AuthBlock layout="split" />,
};

export const DashboardShell: StoryObj = {
  render: () => <DashboardShellBlock />,
};

export const SettingsPage: StoryObj = {
  render: () => <SettingsBlock />,
};

export const Footer: StoryObj = {
  render: () => <FooterBlock />,
};
