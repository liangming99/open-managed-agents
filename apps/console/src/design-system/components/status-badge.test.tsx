import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import {
  MetadataBadge,
  RecordStatusBadge,
  SessionStatusBadge,
  StatusBadge,
} from "./status-badge";

describe("Design System status badges", () => {
  it("renders a generic status badge with semantic tone classes", () => {
    render(<StatusBadge tone="warning">Delayed</StatusBadge>);
    expect(screen.getByText("Delayed")).toHaveClass("bg-warning-subtle", "text-warning");
  });

  it("maps active and archived resources to shared record states", () => {
    const { rerender } = render(<RecordStatusBadge archived={false} />);
    expect(screen.getByText("active")).toHaveClass("bg-success-subtle", "text-success");

    rerender(<RecordStatusBadge archived />);
    expect(screen.getByText("archived")).toHaveClass("bg-bg-surface", "text-fg-muted");
  });

  it("marks running sessions as live", () => {
    render(<SessionStatusBadge status="running" />);
    expect(screen.getByText("running")).toHaveClass("bg-info-subtle", "text-info");
    expect(screen.getByText("running").querySelector("[aria-hidden='true']")).toBeInTheDocument();
  });

  it("keeps metadata badges compact", () => {
    render(<MetadataBadge tone="violet">Slack</MetadataBadge>);
    expect(screen.getByText("Slack")).toHaveClass("text-[11px]", "text-accent-violet");
  });
});
