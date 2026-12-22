// Shared visitor count, kept by Abacus (https://jasoncameron.dev/abacus/). It was started at 1230.
const COUNTER = "ve5da974787fd5743d2/visits";
const API = "https://abacus.jasoncameron.dev";
const SEEN_KEY = "visit-counted";

const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);

let request;

/**
 * Resolves to the visitor count, or null if the counter can't be reached.
 * Adds one the first time a browser opens the site. Later visits and local development only read it.
 */
export function loadVisits() {
  request ??= (async () => {
    try {
      const count = !isLocal && !localStorage.getItem(SEEN_KEY);
      const res = await fetch(`${API}/${count ? "hit" : "get"}/${COUNTER}`, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) return null;
      const { value } = await res.json();
      if (count) localStorage.setItem(SEEN_KEY, "1");
      return Number.isFinite(value) ? value : null;
    } catch {
      return null;
    }
  })();
  return request;
}
