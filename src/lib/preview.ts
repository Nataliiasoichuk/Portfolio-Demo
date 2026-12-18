import { cookies, draftMode } from "next/headers";
import keystaticConfig, { githubRepo } from "../../keystatic.config";

/** Cookie that Keystatic sets after you sign in with GitHub. We reuse its token, no extra token. */
export const KEYSTATIC_TOKEN_COOKIE = "keystatic-gh-access-token";

/** The branch that Keystatic saves to. There are no other branches. */
export const PREVIEW_REF = "main";

export const repoPath = `${githubRepo.owner}/${githubRepo.name}` as const;

/** How the preview reads the newest saved version of a case. */
export type Preview = { kind: "github"; token: string } | { kind: "local" };

const isGitHubStorage = keystaticConfig.storage.kind === "github";

/**
 * Preview mode of this request, or null for an ordinary visitor.
 * Needs both the Next.js draft-mode cookie and the Keystatic sign-in token.
 * Call it in a request (not inside `use cache`).
 */
export async function getPreview(): Promise<Preview | null> {
  if (!(await draftMode()).isEnabled) return null;
  if (isGitHubStorage) {
    const token = (await cookies()).get(KEYSTATIC_TOKEN_COOKIE)?.value;
    return token ? { kind: "github", token } : null;
  }
  // Local files on your computer: drafts are right in the project, no token needed.
  return process.env.NODE_ENV === "production" ? null : { kind: "local" };
}

/** Address to go to after start or exit. Only case pages and the list are allowed. */
export function safeTarget(to: string | null, fallback = "/work"): string {
  return to && /^\/work(\/[a-z0-9-]+)?$/.test(to) ? to : fallback;
}

/** Reads a file of the repository (the newest version on main) as bytes. Null if it does not exist. */
export async function fetchRepoFile(token: string, filePath: string): Promise<ArrayBuffer | null> {
  const res = await fetch(
    `https://api.github.com/repos/${repoPath}/contents/${filePath.split("/").map(encodeURIComponent).join("/")}?ref=${PREVIEW_REF}`,
    {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.raw+json" },
      cache: "no-store",
    },
  );
  return res.ok ? res.arrayBuffer() : null;
}
