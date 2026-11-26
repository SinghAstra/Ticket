"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TableCell, TableRow } from "@/components/ui/table";
import type { SaveState } from "./reducer";
import { StatusBadge } from "./status-badge";
import { TICKET_STATUSES, type Ticket, type TicketStatus } from "./types";

type TicketRowProps = {
  ticket: Ticket;
  save?: SaveState;
  onChangeStatus: (id: number, status: TicketStatus) => void;
};

export function TicketRow({ ticket, save, onChangeStatus }: TicketRowProps) {
  const saving = save?.phase === "saving";
  const selected = saving ? save.target : ticket.status;
  const labelId = `ticket-${ticket.id}-title`;

  return (
    <TableRow aria-busy={saving}>
      <TableCell className="font-mono">{ticket.id}</TableCell>
      <TableCell id={labelId}>{ticket.title}</TableCell>
      <TableCell>
        <StatusBadge status={ticket.status} />
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <Select
            value={selected}
            disabled={saving}
            onValueChange={(next) => {
              if (next && next !== ticket.status) {
                onChangeStatus(ticket.id, next as TicketStatus);
              }
            }}
          >
            <SelectTrigger
              aria-label={`Change status for ticket ${ticket.id}`}
              aria-describedby={labelId}
              className="min-w-32"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TICKET_STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {saving && (
            <span role="status" className="text-xs text-muted-foreground">
              Saving…
            </span>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
