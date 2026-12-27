import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Alle Seiten, aber keine internen Pfade und keine Dateien (alles mit Punkt).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
