import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// In GitHub mode the handler needs the Keystatic variables (client id, secret, key).
// It is created on the first request, not when the file loads, so the build passes
// even before the variables exist.
let handler: ReturnType<typeof makeRouteHandler> | undefined;

function run(method: "GET" | "POST", req: Request) {
  try {
    handler ??= makeRouteHandler({ config });
  } catch (error) {
    console.error(error);
    return new Response("Keystatic is not set up yet: the GitHub variables are missing.", { status: 503 });
  }
  return handler[method](req);
}

export const GET = (req: Request) => run("GET", req);
export const POST = (req: Request) => run("POST", req);
