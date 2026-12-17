"use client";

import { useEffect, useState } from "react";

type State = "checking" | "online" | "offline";

export function ServiceStatus() {
  const [state, setState] = useState<State>("checking");

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/health", { signal: ctrl.signal, cache: "no-store" })
      .then((r) => r.json() as Promise<{ status?: string }>)
      .then((d) => setState(d.status === "ok" ? "online" : "offline"))
      .catch(() => {
        if (!ctrl.signal.aborted) setState("offline");
      });
    return () => ctrl.abort();
  }, []);

  const dot =
    state === "online" ? "bg-good" : state === "offline" ? "bg-low" : "bg-muted/50";
  const text =
    state === "online"
      ? "Prediction service online"
      : state === "offline"
        ? "Prediction service offline"
        : "Checking prediction service";

  return (
    <p role="status" className="flex items-center gap-2 text-sm text-muted">
      <span className={`size-2 rounded-full ${dot}`} aria-hidden="true" />
      {text}
    </p>
  );
}
