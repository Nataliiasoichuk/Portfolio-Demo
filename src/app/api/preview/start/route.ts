import { draftMode, cookies } from "next/headers";
import { redirect } from "next/navigation";
import { KEYSTATIC_TOKEN_COOKIE, repoPath, safeTarget } from "@/lib/preview";
import keystaticConfig from "../../../../../keystatic.config";

// The "Preview" link in the Keystatic admin opens this address.
// It checks that you are signed in to Keystatic and may write to the repository,
// turns on Next.js draft mode and sends you to the case.
export async function GET(request: Request) {
  const to = safeTarget(new URL(request.url).searchParams.get("to"));

  if (keystaticConfig.storage.kind === "github") {
    const token = (await cookies()).get(KEYSTATIC_TOKEN_COOKIE)?.value;
    // Not signed in: the admin asks for the GitHub sign-in.
    if (!token) redirect("/keystatic");
    const res = await fetch(`https://api.github.com/repos/${repoPath}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
      cache: "no-store",
    });
    const repo = res.ok ? ((await res.json()) as { permissions?: { push?: boolean } }) : null;
    if (!repo?.permissions?.push) {
      return new Response("Preview is only for people who can edit this repository.", { status: 403 });
    }
  } else if (process.env.NODE_ENV === "production") {
    return new Response("Preview is not available.", { status: 403 });
  }

  (await draftMode()).enable();
  redirect(to);
}
