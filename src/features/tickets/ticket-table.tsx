"use client";

import { Fragment } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { SaveState } from "./reducer";
import { SaveErrorRow } from "./save-error-row";
import { TicketRow } from "./ticket-row";
import type { StatusFilter, Ticket, TicketStatus } from "./types";

type TicketTableProps = {
  loading: boolean;
  tickets: Ticket[];
  filter: StatusFilter;
  saves: Record<number, SaveState>;
  onChangeStatus: (id: number, status: TicketStatus) => void;
  onRetry: (id: number) => void;
  onDismiss: (id: number) => void;
};

export function TicketTable(props: TicketTableProps) {
  const { loading, tickets, filter, saves } = props;

  return (
    <Table aria-busy={loading}>
      <TableHeader>
        <TableRow>
          <TableHead className="w-16">ID</TableHead>
          <TableHead>Title</TableHead>
          <TableHead className="w-28">Status</TableHead>
          <TableHead className="w-52">Change status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading &&
          [1, 2, 3].map((key) => (
            <TableRow key={key}>
              <TableCell colSpan={4}>
                <Skeleton className="h-6 w-full" />
              </TableCell>
            </TableRow>
          ))}
        {!loading && tickets.length === 0 && (
          <TableRow>
            <TableCell colSpan={4} className="py-8 text-center">
              {filter === "All"
                ? "There are no tickets yet."
                : `No tickets with status “${filter}”.`}
            </TableCell>
          </TableRow>
        )}
        {!loading &&
          tickets.map((ticket) => {
            const save = saves[ticket.id];
            return (
              <Fragment key={ticket.id}>
                <TicketRow
                  ticket={ticket}
                  save={save}
                  onChangeStatus={props.onChangeStatus}
                />
                {save?.phase === "failed" && (
                  <SaveErrorRow
                    ticket={ticket}
                    save={save}
                    onRetry={props.onRetry}
                    onDismiss={props.onDismiss}
                  />
                )}
              </Fragment>
            );
          })}
      </TableBody>
    </Table>
  );
}
