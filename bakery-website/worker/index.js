import { handleContact } from "./contact.js";

// Serves the prerendered site from static assets. Requests under /api/ run
// here first (see run_worker_first in wrangler.jsonc): the contact form
// endpoint, and a JSON 404 for anything else.
export default {
  fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") return handleContact(request, env);
    if (pathname.startsWith("/api/")) {
      return new Response(JSON.stringify({ ok: false, error: "not_found" }), {
        status: 404,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      });
    }
    return env.ASSETS.fetch(request);
  },

  scheduled(controller) {
    console.log("Simulated scheduled event", {
      cron: controller.cron,
      scheduledTime: new Date(controller.scheduledTime).toISOString(),
    });
  },
};
