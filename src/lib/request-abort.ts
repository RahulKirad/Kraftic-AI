/** Client closed the connection before SSR finished (refresh, HMR, range cancel). */
export function isBenignRequestAbort(error: unknown): boolean {
  if (!(error instanceof Error)) return false;

  const msg = error.message.toLowerCase();
  if (msg === "aborted" || msg.includes("request aborted")) return true;
  if (msg.includes("ssr stream transform aborted")) return true;

  const code = (error as NodeJS.ErrnoException).code;
  if (
    code === "ECONNRESET" ||
    code === "EPIPE" ||
    code === "ERR_HTTP_REQUEST_ABORTED" ||
    code === "ERR_STREAM_PREMATURE_CLOSE"
  ) {
    return true;
  }

  if (error.cause) return isBenignRequestAbort(error.cause);
  return false;
}