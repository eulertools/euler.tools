// Reconstructed from the deployed bundle of the Worker "euler-tools" (version 4, 2026-08-28).
const CANONICAL_HOST = "euler.tools";

interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.hostname === "www.euler.tools") {
      url.hostname = CANONICAL_HOST;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === "/") {
      url.pathname = "/en/";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === "/en" || url.pathname === "/es") {
      url.pathname = `${url.pathname}/`;
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
