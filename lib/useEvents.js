"use client";

import { useEffect, useState } from "react";
import { fetchEvents, getStaticEvents } from "./eventsApi";

// Renders instantly with static data, then swaps to API data if it arrives.
export function useEvents() {
  const [state, setState] = useState(() => ({
    events: getStaticEvents(),
    source: "static",
    loading: true,
  }));

  useEffect(() => {
    let alive = true;
    fetchEvents().then((result) => {
      if (!alive) return;
      setState((prev) =>
        result.source === "api"
          ? { ...result, loading: false }
          : { ...prev, loading: false }
      );
    });
    return () => {
      alive = false;
    };
  }, []);

  return state;
}