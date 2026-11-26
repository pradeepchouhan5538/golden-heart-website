"use client";

import { useEffect, useState } from "react";
import { fetchBlogs, getStaticBlogs } from "./blogsApi";

// Renders instantly with static data, then swaps to API data if it arrives.
export function useBlogs() {
  const [state, setState] = useState(() => ({
    blogs: getStaticBlogs(),
    source: "static",
    loading: true,
  }));

  useEffect(() => {
    let alive = true;
    fetchBlogs().then((result) => {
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