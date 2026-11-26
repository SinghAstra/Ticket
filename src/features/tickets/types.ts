export const TICKET_STATUSES = ["Open", "In progress", "Resolved"] as const;

export type TicketStatus = (typeof TICKET_STATUSES)[number];

export type Ticket = {
  id: number;
  title: string;
  status: TicketStatus;
};

export type StatusFilter = TicketStatus | "All";
