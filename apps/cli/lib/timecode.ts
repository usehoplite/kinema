// Times on the command line (--at, --to, --in, --out) use the one timecode
// grammar in shared/timecode.ts; this turns its reasons into usage errors.
// Also the CLI's own m:ss.ss clock for showing a time.

import { parseTimecode } from "#shared/timecode.ts";
import { UsageError } from "./errors.ts";

/** Seconds (rounded to the millisecond). Throws a UsageError on anything else. */
export function parseTimeArg(input: string, frameRate?: number | null): number {
	const parsed = parseTimecode(input, frameRate);
	if (!parsed.ok) throw new UsageError(parsed.reason);
	return parsed.seconds;
}

/** m:ss.ss (or h:mm:ss.ss) for showing a time. Truncates to the centisecond. */
export function formatClock(seconds: number): string {
	// Go through whole milliseconds first: 1.15 * 100 is 114.99999999999999.
	const cs = Math.floor(Math.round(Math.max(0, seconds) * 1000) / 10);
	const h = Math.floor(cs / 360000);
	const m = Math.floor((cs % 360000) / 6000);
	const s = ((cs % 6000) / 100).toFixed(2).padStart(5, "0");
	return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}
