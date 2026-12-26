import { AsyncLocalStorage } from "async_hooks";
import { readFileSync } from "fs";

export function syncReadFile(filename: string): string[] {
  const contents = readFileSync(filename, "utf-8");
  const arr = contents.split(/\r?\n/);
  return arr.filter((line) => line.length > 0);
}

export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

// Tracks whether the code currently running was started by withDebug().
const debugEnabled = new AsyncLocalStorage<boolean>();

/** Like console.log, but silent unless called (directly or not) from inside withDebug(). */
export function debug(...args: unknown[]): void {
  if (debugEnabled.getStore()) {
    console.log(...args);
  }
}

/** Runs fn with debug() output turned on for everything fn calls, and only for that. */
export function withDebug<T>(fn: () => T): T {
  return debugEnabled.run(true, fn);
}
