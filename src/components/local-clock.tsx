"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const format = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: site.timeZone,
});

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
}

const getTime = () => format.format(Date.now() + 270 * 60_000);
const getServerTime = () => null;

/** Live local time (UTC+4:30). Rendered on the client only, so the static HTML never shows a stale time. */
export function LocalClock() {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);
  return <span className="tabular-nums">{time ?? "··:··"} my time</span>;
}
