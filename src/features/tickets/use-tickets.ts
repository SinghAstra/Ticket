"use client";

import { useCallback, useEffect, useReducer } from "react";
import { fetchTickets, updateTicketStatus } from "./api";
import { initialTicketsState, ticketsReducer } from "./reducer";
import type { TicketStatus } from "./types";

function messageOf(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

export function useTickets() {
  const [state, dispatch] = useReducer(ticketsReducer, initialTicketsState);

  const load = useCallback((isActive: () => boolean = () => true) => {
    dispatch({ type: "load/start" });
    fetchTickets()
      .then((tickets) => {
        if (isActive()) dispatch({ type: "load/success", tickets });
      })
      .catch((error) => {
        if (isActive()) {
          dispatch({ type: "load/failure", error: messageOf(error) });
        }
      });
  }, []);

  useEffect(() => {
    let active = true;
    load(() => active);
    return () => {
      active = false;
    };
  }, [load]);

  const save = useCallback(async (id: number, target: TicketStatus) => {
    dispatch({ type: "save/start", id, target });
    try {
      const ticket = await updateTicketStatus(id, target);
      dispatch({ type: "save/success", ticket });
    } catch (error) {
      dispatch({ type: "save/failure", id, error: messageOf(error) });
    }
  }, []);

  const retry = useCallback(
    (id: number) => {
      const pending = state.saves[id];
      if (pending) save(id, pending.target);
    },
    [state.saves, save],
  );

  const dismiss = useCallback((id: number) => {
    dispatch({ type: "save/dismiss", id });
  }, []);

  const reload = useCallback(() => load(), [load]);

  return { ...state, save, retry, dismiss, reload };
}
