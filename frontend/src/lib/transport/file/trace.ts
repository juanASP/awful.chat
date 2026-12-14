/**
 * A console trace of every file link, for a transfer that fails between two
 * real networks and works on one machine. Off unless this browser opts in:
 *
 *   localStorage.setItem("awful:debug-files", "1")
 *
 * One line per step, so the step that never happens is the one missing. File
 * and peer are shortened, and no candidate address is ever printed: only its
 * type (host, srflx, relay).
 */
export function traceFileLink(
  what: string,
  infoHash: string,
  peerId: string,
  d?: Record<string, unknown>
): void {
  try {
    if (globalThis.localStorage?.getItem("awful:debug-files") !== "1") return;
  } catch {
    return;
  }
  console.info(`[file-link] ${new Date().toISOString()} ${what}`, {
    file: infoHash.slice(0, 8),
    peer: peerId.slice(-8),
    ...d,
  });
}
