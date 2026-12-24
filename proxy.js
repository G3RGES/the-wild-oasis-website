import { auth } from "./app/_lib/auth";

// Next.js 16: middleware.js was renamed to proxy.js.
export const proxy = auth;

export const config = {
  matcher: ["/account"],
};
