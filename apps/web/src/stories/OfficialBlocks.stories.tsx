import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import OfficialDashboardPage from "@/app/dashboard/page";
import OfficialLoginPage from "@/app/login/page";

const meta: Meta = {
  title: "Blocks/shadcn Official Blocks",
};

export default meta;

export const Dashboard01: StoryObj = {
  render: () => <OfficialDashboardPage />,
};

export const Login04: StoryObj = {
  render: () => <OfficialLoginPage />,
};
