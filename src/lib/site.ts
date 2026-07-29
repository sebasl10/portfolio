/**
 * Canonical origin, used by metadata, the sitemap and robots.txt.
 *
 * Vercel injects VERCEL_PROJECT_PRODUCTION_URL at build time, so preview and
 * production builds stay correct without a hardcoded value. Once you point a
 * custom domain at the project, set NEXT_PUBLIC_SITE_URL in the Vercel project
 * settings to that domain — it wins over everything else.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
