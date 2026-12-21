import { ServerError } from "./errors.js";
import { DAILY_UPLOAD_LIMIT, TOTAL_STORAGE_LIMIT, utcDay } from "./polls.js";

export const ABANDONED_UPLOAD_AGE = 60 * 60 * 1000;

export const HAS_UPLOAD_BUDGET = `COALESCE(
  (SELECT uploaded_bytes FROM usage WHERE account_id = p.owner_id AND day = ?), 0
) + ? <= ?
  AND (SELECT COALESCE(SUM(bytes + poster_bytes), 0) FROM items) + ? <= ?`;

export function uploadBudgetParameters(now: number, size: number): [string, number, number, number, number] {
  return [utcDay(now), size, DAILY_UPLOAD_LIMIT, size, TOTAL_STORAGE_LIMIT];
}

// Which budget refused a reservation of this size, if either did.
export async function uploadBudgetError(db: D1Database, ownerId: string, size: number, now: number) {
  const row = await db.prepare(`
    SELECT COALESCE((SELECT uploaded_bytes FROM usage WHERE account_id = ? AND day = ?), 0) AS today,
      (SELECT COALESCE(SUM(bytes + poster_bytes), 0) FROM items) AS stored
  `).bind(ownerId, utcDay(now)).first<{ today: number; stored: number }>();
  if ((row?.today ?? 0) + size > DAILY_UPLOAD_LIMIT) {
    return new ServerError(429, "upload_limit", "You have reached today's upload limit.");
  }
  if ((row?.stored ?? 0) + size > TOTAL_STORAGE_LIMIT) {
    return new ServerError(503, "storage_full", "Pairpoll's file storage is full right now. Try again in a day or two.");
  }
  return null;
}

export function chargeUpload(db: D1Database, ownerId: string, marker: string, size: number, now: number) {
  return db.prepare(`
    INSERT INTO usage (account_id, day, uploaded_bytes)
    SELECT ?, ?, ? WHERE EXISTS (SELECT 1 FROM uploads WHERE object_key = ? AND deleting_at IS NULL)
    ON CONFLICT(account_id, day) DO UPDATE SET uploaded_bytes = uploaded_bytes + excluded.uploaded_bytes
  `).bind(ownerId, utcDay(now), size, marker);
}

export async function discardUploads(db: D1Database, bucket: R2Bucket, keys: string[], now: number) {
  if (keys.length === 0) return;
  const { results } = await db.prepare(`
    UPDATE uploads SET deleting_at = COALESCE(deleting_at, ?)
    WHERE object_key IN (SELECT value FROM json_each(?))
    RETURNING object_key
  `).bind(now, JSON.stringify(keys)).all<{ object_key: string }>();
  const claimed = results.map((row) => row.object_key);
  if (claimed.length === 0) return;

  await bucket.delete(claimed);
  const identifiers = JSON.stringify(claimed);
  await db.batch([
    db.prepare(`
      DELETE FROM items WHERE status = 'uploading' AND object_key IN (SELECT value FROM json_each(?))
    `).bind(identifiers),
    db.prepare(`DELETE FROM uploads WHERE object_key IN (SELECT value FROM json_each(?))`).bind(identifiers),
  ]);
}

export async function discardFailedUploads(db: D1Database, bucket: R2Bucket, keys: string[], now: number) {
  try {
    await discardUploads(db, bucket, keys, now);
  } catch {
    // The reservation remains in D1 for the next cleanup run.
    console.warn("Could not remove unfinished media. Scheduled cleanup will retry.");
  }
}
