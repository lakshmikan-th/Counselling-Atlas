type Account = { userId: string; email: string };

function reply(status: number, body: object) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      "Cross-Origin-Resource-Policy": "same-origin",
      "X-Content-Type-Options": "nosniff",
      Vary: "Cookie, Origin",
    },
  });
}

// Detect a stale tab if the active account changes between reading and saving.
// Ownership always comes from the authenticated server context.
async function accountTag(id: string) {
  const bytes = new TextEncoder().encode("atlas-saves:" + id);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}

type Change = { ids: string[]; saved: boolean };

function validChange(value: unknown, catalogue: Set<string>): value is Change {
  if (!value || typeof value !== "object") return false;
  const change = value as Change;
  return Object.keys(value).length === 2 &&
    typeof change.saved === "boolean" &&
    Array.isArray(change.ids) &&
    change.ids.length > 0 &&
    change.ids.length <= catalogue.size &&
    change.ids.every(id => catalogue.has(id)) &&
    new Set(change.ids).size === change.ids.length;
}

export async function savedRequest(
  request: Request,
  user: Account | null,
  db: D1Database,
  catalogue: Set<string>,
) {
  if (!user?.userId || !user.email) return reply(401, { error: "Sign in required" });
  const url = new URL(request.url);
  const site = request.headers.get("Sec-Fetch-Site");
  if (site && site !== "same-origin") return reply(403, { error: "Same site required" });
  if (url.search) return reply(400, { error: "Unexpected parameters" });
  const tag = await accountTag(user.userId);
  const read = db.prepare("SELECT technique_id FROM saved_techniques WHERE owner_id = ?")
    .bind(user.userId);
  let result;
  try {
    if (request.method === "GET") {
      result = await read.all<{ technique_id: string }>();
    } else if (request.method === "POST") {
      if (request.headers.get("Origin") !== url.origin ||
          request.headers.get("Content-Type")?.split(";")[0] !== "application/json") {
        return reply(403, { error: "Invalid request origin or format" });
      }
      if (request.headers.get("X-Atlas-Account") !== tag) {
        return reply(409, { error: "Account changed" });
      }
      const change = await request.json().catch(() => null);
      if (!validChange(change, catalogue)) return reply(400, { error: "Invalid technique selection" });
      const sql = change.saved
        ? "INSERT OR IGNORE INTO saved_techniques (owner_id, technique_id) SELECT ?, value FROM json_each(?)"
        : "DELETE FROM saved_techniques WHERE owner_id = ? AND technique_id IN (SELECT value FROM json_each(?))";
      const update = db.prepare(sql).bind(user.userId, JSON.stringify(change.ids));
      [, result] = await db.batch<{ technique_id: string }>([update, read]);
    } else {
      return reply(405, { error: "Method not supported" });
    }
  } catch {
    return reply(503, { error: "Saved techniques unavailable" });
  }
  return reply(200, {
    account: tag,
    email: user.email,
    ids: result.results.map(row => row.technique_id).filter(id => catalogue.has(id)),
  });
}
