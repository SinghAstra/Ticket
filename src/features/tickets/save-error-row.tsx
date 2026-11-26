"use client";

import { CircleAlertIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import type { SaveState } from "./reducer";
import type { Ticket } from "./types";

type SaveErrorRowProps = {
  ticket: Ticket;
  save: SaveState;
  onRetry: (id: number) => void;
  onDismiss: (id: number) => void;
};

export function SaveErrorRow({
  ticket,
  save,
  onRetry,
  onDismiss,
}: SaveErrorRowProps) {
  const retryRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    retryRef.current?.focus();
  }, []);

  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={4} className="whitespace-normal">
        <Alert variant="destructive" role="alert">
          <CircleAlertIcon aria-hidden="true" />
          <AlertTitle>
            Could not change ticket {ticket.id} to “{save.target}”
          </AlertTitle>
          <AlertDescription>
            <p>
              {save.error} The status is still “{ticket.status}”.
            </p>
            <div className="mt-2 flex gap-2">
              <Button
                ref={retryRef}
                size="sm"
                onClick={() => onRetry(ticket.id)}
              >
                Retry
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onDismiss(ticket.id)}
              >
                Dismiss
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      </TableCell>
    </TableRow>
  );
}
