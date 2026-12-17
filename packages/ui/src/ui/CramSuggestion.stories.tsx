// SPDX-FileCopyrightText: 2026 Anton Wiklund and Solid Memo contributors
//
// SPDX-License-Identifier: MIT

import type { Meta, StoryObj } from "@storybook/preact-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { CramSuggestion } from "./CramSuggestion";

const meta = {
  title: "Decks/CramSuggestion",
  component: CramSuggestion,
  args: {
    leeches: 7,
    href: "#/cram?instance=https%3A%2F%2Fpod.example%2Fsolid-memo%2Fa%2F",
    onDismiss: fn(),
  },
} satisfies Meta<typeof CramSuggestion>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Several leeches, linked to their cram; hiding it puts it away for the day. */
export const Several: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: "Cram the leeches" })).toHaveAttribute(
      "href",
      args.href,
    );
    await userEvent.click(canvas.getByRole("button", { name: "Hide for today" }));
    await expect(args.onDismiss).toHaveBeenCalled();
  },
};

/** One leech, in the singular. */
export const One: Story = {
  args: { leeches: 1 },
};
