"use client";

import { useCallback, useEffect, useState } from "react";

type RemoteState<T> = { data: T | null; status: "loading" | "ready" | "error" };

export function useRemoteData<T>(url: string, parse: (data: unknown) => T) {
  const [state, setState] = useState<RemoteState<T>>({
    data: null,
    status: "loading",
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(
      () => controller.abort("timeout"),
      12_000,
    );
    let disposed = false;

    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Feed unavailable");
        const data = parse(await response.json());
        if (!disposed) setState({ data, status: "ready" });
      } catch {
        if (!disposed)
          setState((previous) => ({ ...previous, status: "error" }));
      } finally {
        window.clearTimeout(timeout);
      }
    }

    void load();
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [url, parse, attempt]);

  const retry = useCallback(() => {
    setState((previous) => ({ ...previous, status: "loading" }));
    setAttempt((previous) => previous + 1);
  }, []);

  return { ...state, retry };
}
