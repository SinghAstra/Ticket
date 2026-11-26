"use client";

import { useMemo, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { StatusFilterSelect } from "./status-filter";
import { TicketTable } from "./ticket-table";
import type { StatusFilter } from "./types";
import { useTickets } from "./use-tickets";

export function TicketDashboard() {
  const { phase, tickets, loadError, saves, save, retry, dismiss, reload } =
    useTickets();
  const [filter, setFilter] = useState<StatusFilter>("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? tickets
        : tickets.filter((ticket) => ticket.status === filter),
    [tickets, filter],
  );

  if (phase === "error") {
    return (
      <Alert variant="destructive" role="alert">
        <AlertTitle>Could not load tickets</AlertTitle>
        <AlertDescription>
          <p>{loadError}</p>
          <Button size="sm" className="mt-2" onClick={reload}>
            Try again
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  const loading = phase === "loading";

  return (
    <section aria-labelledby="tickets-heading" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="tickets-heading" className="text-lg font-medium">
          Tickets
        </h2>
        <StatusFilterSelect value={filter} onChange={setFilter} />
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {loading
          ? "Loading tickets…"
          : `Showing ${visible.length} of ${tickets.length} tickets`}
      </p>
      <TicketTable
        loading={loading}
        tickets={visible}
        filter={filter}
        saves={saves}
        onChangeStatus={save}
        onRetry={retry}
        onDismiss={dismiss}
      />
    </section>
  );
}
