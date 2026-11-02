import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import favicon from "@/assets/logo.svg";

// Starlight only resolves favicons from public/, so point its icon link at the bundled asset instead.
export const onRequest = defineRouteMiddleware(({ locals }) => {
  for (const { tag, attrs } of locals.starlightRoute.head) {
    if (tag === "link" && attrs?.rel === "shortcut icon") {
      attrs.href = favicon.src;
    }
  }
});
