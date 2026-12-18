import { draftMode } from "next/headers";
import { NextResponse } from "next/server";
import { safeTarget } from "@/lib/preview";

// "Exit preview" button: turns draft mode off and goes back to the page as visitors see it.
export async function POST(request: Request) {
  const url = new URL(request.url);
  (await draftMode()).disable();
  // 303 makes the browser open the page with a plain GET after the POST.
  return NextResponse.redirect(new URL(safeTarget(url.searchParams.get("to")), url), 303);
}
