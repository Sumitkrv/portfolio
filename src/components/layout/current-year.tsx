"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getUTCFullYear();

export function CurrentYear({ initialYear }: { initialYear: number }) {
  return useSyncExternalStore(subscribe, getYear, () => initialYear);
}
