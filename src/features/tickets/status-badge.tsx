import { Badge } from "@/components/ui/badge";
import type { TicketStatus } from "./types";

const VARIANTS = {
  Open: "destructive",
  "In progress": "secondary",
  Resolved: "default",
} as const satisfies Record<TicketStatus, string>;

export function StatusBadge({ status }: { status: TicketStatus }) {
  return <Badge variant={VARIANTS[status]}>{status}</Badge>;
}
