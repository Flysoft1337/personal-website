"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  let interval: number | undefined;
  const resume = () => {
    window.clearInterval(interval);
    if (!document.hidden) interval = window.setInterval(onChange, 1000);
    onChange();
  };
  resume();
  document.addEventListener("visibilitychange", resume);
  return () => {
    window.clearInterval(interval);
    document.removeEventListener("visibilitychange", resume);
  };
}

export default function LocalClock() {
  const seconds = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
  const now = seconds === null ? null : new Date(seconds * 1000);
  return (
    <time
      className="local-clock"
      dateTime={now?.toISOString()}
      title={
        now
          ? `${now.toLocaleDateString()} · ${Intl.DateTimeFormat().resolvedOptions().timeZone}`
          : "访客本地时间"
      }
    >
      {now
        ? now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          })
        : "--:--:--"}
    </time>
  );
}
