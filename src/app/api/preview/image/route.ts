import { draftMode, cookies } from "next/headers";
import { KEYSTATIC_TOKEN_COOKIE, fetchRepoFile } from "@/lib/preview";

const types: Record<string, string> = {
  webp: "image/webp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  avif: "image/avif",
};

// A picture that you added in Keystatic but that is not on the site yet (it is only in GitHub).
// Only in preview mode, with the Keystatic sign-in token.
export async function GET(request: Request) {
  const src = new URL(request.url).searchParams.get("path") ?? "";
  const ext = src.split(".").pop()?.toLowerCase() ?? "";
  if (!src.startsWith("/images/work/") || src.includes("..") || !types[ext]) {
    return new Response("Not found", { status: 404 });
  }
  const token = (await cookies()).get(KEYSTATIC_TOKEN_COOKIE)?.value;
  if (!(await draftMode()).isEnabled || !token) return new Response("Not found", { status: 404 });
  const file = await fetchRepoFile(token, `public${src}`);
  if (!file) return new Response("Not found", { status: 404 });
  return new Response(file, { headers: { "content-type": types[ext], "cache-control": "private, no-store" } });
}
