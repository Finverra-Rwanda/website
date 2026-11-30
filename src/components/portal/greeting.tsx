"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};
const partOfDay = () => {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
};

/** By the visitor's own clock; the prebuilt page says "Welcome" until the browser takes over. */
export function Greeting({ name }: { name: string }) {
  const hello = useSyncExternalStore(never, partOfDay, () => "Welcome");
  return <p className="text-[1.0625rem] font-semibold text-leaf">{hello}, {name}.</p>;
}
