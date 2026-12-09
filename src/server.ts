import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { handleApiRequest } from "./lib/api-handler.server";

const ALLOWED_COUNTRIES = new Set(["US", "NP"]);
const SEARCH_CRAWLER_RE =
  /(googlebot|google-inspectiontool|googleother|adsbot-google|apis-google|mediapartners-google|bingbot|applebot|duckduckbot|chrome-lighthouse)/i;

function renderGeoBlockedPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Access Restricted | Brown Lawn Care &amp; Cleaning Service, LLC</title>
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #0a140b; color: #f8fafc; display: grid; place-items: center; min-height: 100vh; padding: 24px; }
    main { max-width: 480px; text-align: center; background: #132215; border: 1px solid rgba(212,175,55,0.35); border-radius: 16px; padding: 36px 28px; }
    h1 { margin: 0 0 12px; font-size: 1.5rem; color: #ffd54f; }
    p { margin: 0 0 12px; line-height: 1.6; color: #cbd5e1; font-size: 0.95rem; }
  </style>
</head>
<body>
  <main>
    <h1>Access Restricted</h1>
    <p>This website for Brown Lawn Care &amp; Cleaning Service, LLC is currently only accessible from the United States and Nepal.</p>
    <p>For local service inquiries in Horn Lake, MS &amp; the Mid-South, call (662) 571-1048.</p>
  </main>
</body>
</html>`;
}

function checkGeoRestriction(request: Request, pathname: string): Response | null {
  const rawCountry =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    "";
  const country = rawCountry.trim().toUpperCase();

  // Allow local development or requests where edge geo headers are not attached
  if (!country) return null;
  if (ALLOWED_COUNTRIES.has(country)) return null;

  // Never block search engine crawlers on public GET/HEAD requests (e.g. Googlebot / GSC)
  const ua = request.headers.get("user-agent") || "";
  if (
    (request.method === "GET" || request.method === "HEAD") &&
    !pathname.startsWith("/api/") &&
    !pathname.startsWith("/dashboard") &&
    SEARCH_CRAWLER_RE.test(ua)
  ) {
    return null;
  }

  if (pathname.startsWith("/api/")) {
    return new Response(
      JSON.stringify({
        error: "Access restricted: this service is only available in the United States and Nepal.",
      }),
      {
        status: 403,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "no-store",
          "x-robots-tag": "noindex, nofollow",
          vary: "x-vercel-ip-country",
        },
      },
    );
  }

  return new Response(renderGeoBlockedPage(), {
    status: 403,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
      vary: "x-vercel-ip-country",
    },
  });
}

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      if (env && typeof env === "object") {
        for (const [key, value] of Object.entries(env as Record<string, unknown>)) {
          if (typeof value === "string" && value) {
            process.env[key] = value;
          }
        }
      }

      const url = new URL(request.url);
      const pathname = url.pathname;

      // 1. Geo-block all countries except United States (US) and Nepal (NP)
      const blocked = checkGeoRestriction(request, pathname);
      if (blocked) return blocked;

      // 2. Permanently removed /careers page -> HTTP 410 Gone for clean deindexing
      if (pathname === "/careers" || pathname === "/careers/") {
        return new Response("This page has been permanently removed.", {
          status: 410,
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "x-robots-tag": "noindex, nofollow",
            "cache-control": "public, max-age=3600",
          },
        });
      }

      // 3. Permanent 301 redirect for clean warehouse spelling -> canonical indexed URL
      if (
        pathname === "/services/residential-warehouse-cleaning" ||
        pathname === "/services/residential-warehouse-cleaning/"
      ) {
        return Response.redirect(
          "https://www.brownlawncarecleaningservicellc.com/services/residential-wire-house-cleaning",
          301,
        );
      }

      const apiResponse = await handleApiRequest(request);
      if (apiResponse) return apiResponse;

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const finalResponse = await normalizeCatastrophicSsrResponse(response);

      // Ensure edge caches respect country restriction headers
      const headers = new Headers(finalResponse.headers);
      const existingVary = headers.get("vary");
      if (!existingVary || !existingVary.toLowerCase().includes("x-vercel-ip-country")) {
        headers.set(
          "vary",
          existingVary ? `${existingVary}, x-vercel-ip-country` : "x-vercel-ip-country",
        );
      }
      return new Response(finalResponse.body, {
        status: finalResponse.status,
        statusText: finalResponse.statusText,
        headers,
      });
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
