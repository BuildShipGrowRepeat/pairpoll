import { messagesFor } from "../i18n";
import { isLanguage } from "../i18n/language";
import { env } from "cloudflare:workers";
import { isLocalDevelopment } from "./security";

export async function sendSignInEmail(
  db: D1Database,
  request: Request,
  credentialId: string,
  to: string,
  link: string,
  dev: boolean,
): Promise<void> {
  const language = request.headers.get("X-Pairpoll-Language") ?? "en";
  const t = messagesFor(isLanguage(language) ? language : "en");
  if (!isLocalDevelopment(request, dev)) {
    // Resend HTTP API. A failed send is logged, never shown: the page must not reveal which emails exist.
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Pairpoll <signin@pairpoll.com>",
          to,
          subject: t("emailSubject"),
          text: t("emailBody", { link }),
        }),
      });
      if (!response.ok) console.error("Sign-in email failed:", response.status, await response.text());
    } catch (error) {
      console.error("Sign-in email failed:", (error as Error).message);
    }
    return;
  }

  const stored = await db.prepare(`
    INSERT INTO dev_mail (credential_id, link)
    SELECT id, ? FROM credentials WHERE id = ?
  `).bind(link, credentialId).run();
  if (stored.meta.changes === 1) console.info(`Local sign-in link: ${link}`);
}

export async function readDevMail(db: D1Database, request: Request, dev: boolean) {
  if (!isLocalDevelopment(request, dev)) return null;

  const { results } = await db.prepare(`
    SELECT a.email, m.link, c.created_at AS createdAt
    FROM dev_mail m
    JOIN credentials c ON c.id = m.credential_id
    JOIN accounts a ON a.id = c.account_id
    WHERE c.expires_at > ? AND c.revoked_at IS NULL
      AND a.blocked_at IS NULL AND a.deleting_at IS NULL
    ORDER BY c.created_at DESC
    LIMIT 30
  `).bind(Date.now()).all<{ email: string; link: string; createdAt: number }>();
  return results;
}
