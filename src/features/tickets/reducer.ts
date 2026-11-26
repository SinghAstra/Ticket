import type { Ticket, TicketStatus } from "./types";

export type SaveState = {
  target: TicketStatus;
  phase: "saving" | "failed";
  error?: string;
};

export type TicketsState = {
  phase: "loading" | "ready" | "error";
  tickets: Ticket[];
  loadError?: string;
  saves: Record<number, SaveState>;
};

export type TicketsAction =
  | { type: "load/start" }
  | { type: "load/success"; tickets: Ticket[] }
  | { type: "load/failure"; error: string }
  | { type: "save/start"; id: number; target: TicketStatus }
  | { type: "save/success"; ticket: Ticket }
  | { type: "save/failure"; id: number; error: string }
  | { type: "save/dismiss"; id: number };

export const initialTicketsState: TicketsState = {
  phase: "loading",
  tickets: [],
  saves: {},
};

function withoutSave(saves: TicketsState["saves"], id: number) {
  const { [id]: _removed, ...rest } = saves;
  return rest;
}

export function ticketsReducer(
  state: TicketsState,
  action: TicketsAction,
): TicketsState {
  switch (action.type) {
    case "load/start":
      return { ...state, phase: "loading", loadError: undefined };
    case "load/success":
      return { phase: "ready", tickets: action.tickets, saves: {} };
    case "load/failure":
      return { ...state, phase: "error", loadError: action.error };
    case "save/start":
      return {
        ...state,
        saves: {
          ...state.saves,
          [action.id]: { target: action.target, phase: "saving" },
        },
      };
    case "save/success":
      return {
        ...state,
        tickets: state.tickets.map((ticket) =>
          ticket.id === action.ticket.id ? action.ticket : ticket,
        ),
        saves: withoutSave(state.saves, action.ticket.id),
      };
    case "save/failure": {
      const current = state.saves[action.id];
      if (!current) return state;
      return {
        ...state,
        saves: {
          ...state.saves,
          [action.id]: { ...current, phase: "failed", error: action.error },
        },
      };
    }
    case "save/dismiss":
      return { ...state, saves: withoutSave(state.saves, action.id) };
  }
}
