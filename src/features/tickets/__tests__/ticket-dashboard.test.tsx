import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { resetMockApi } from "../api";
import { TicketDashboard } from "../ticket-dashboard";

const WAIT = { timeout: 3000 };

async function pickOption(trigger: HTMLElement, name: string) {
  const user = userEvent.setup();
  await user.click(trigger);
  await user.click(await screen.findByRole("option", { name }));
}

function rowFor(id: number) {
  const cell = screen.getByText(String(id));
  const row = cell.closest("tr");
  if (!row) throw new Error(`Row ${id} not found`);
  return row;
}

function savedStatus(id: number) {
  return rowFor(id).querySelector("[data-slot=badge]")?.textContent;
}

describe("TicketDashboard", () => {
  beforeEach(() => {
    resetMockApi();
  });

  it("shows a loading state and then the tickets", async () => {
    render(<TicketDashboard />);
    expect(screen.getByText("Loading tickets…")).toBeInTheDocument();
    expect(
      await screen.findByText("Invoice PDF fails to download", {}, WAIT),
    ).toBeInTheDocument();
    expect(screen.getByText("Showing 3 of 3 tickets")).toBeInTheDocument();
  });

  it("fails the first save, keeps the old status, and succeeds on retry", async () => {
    const user = userEvent.setup();
    render(<TicketDashboard />);
    await screen.findByText("Invoice PDF fails to download", {}, WAIT);

    await pickOption(
      screen.getByRole("combobox", { name: "Change status for ticket 101" }),
      "Resolved",
    );

    const alert = await screen.findByRole("alert", {}, WAIT);
    expect(alert).toHaveTextContent("Could not change ticket 101");
    expect(savedStatus(101)).toBe("Open");

    await user.click(within(alert).getByRole("button", { name: "Retry" }));
    await waitFor(() => expect(savedStatus(101)).toBe("Resolved"), WAIT);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    await pickOption(
      screen.getByRole("combobox", { name: "Filter by status" }),
      "Open",
    );
    expect(
      screen.getByText("No tickets with status “Open”."),
    ).toBeInTheDocument();
  });
});
