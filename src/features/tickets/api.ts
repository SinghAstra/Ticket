import { SEED_TICKETS } from "./seed";
import type { Ticket, TicketStatus } from "./types";

const LOAD_DELAY_MS = 800;
const SAVE_DELAY_MS = 600;

let store: Ticket[] = SEED_TICKETS.map((ticket) => ({ ...ticket }));
let saveAttempts = 0;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class SaveError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SaveError";
  }
}

export async function fetchTickets(): Promise<Ticket[]> {
  await wait(LOAD_DELAY_MS);
  return store.map((ticket) => ({ ...ticket }));
}

export async function updateTicketStatus(
  id: number,
  status: TicketStatus,
): Promise<Ticket> {
  await wait(SAVE_DELAY_MS);
  saveAttempts += 1;
  if (saveAttempts === 1) {
    throw new SaveError("Server rejected the update. Please retry.");
  }
  const ticket = store.find((item) => item.id === id);
  if (!ticket) {
    throw new SaveError(`Ticket ${id} was not found.`);
  }
  const updated = { ...ticket, status };
  store = store.map((item) => (item.id === id ? updated : item));
  return { ...updated };
}

export function resetMockApi() {
  store = SEED_TICKETS.map((ticket) => ({ ...ticket }));
  saveAttempts = 0;
}
