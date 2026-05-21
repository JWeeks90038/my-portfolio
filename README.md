## Jonas Weeks Portfolio

This project is a Next.js portfolio site with static route generation, route-level metadata, JSON-LD structured data, and generated SEO metadata routes for `robots.txt` and `sitemap.xml`.

## Development

- `npm run dev` starts the local development server.
- `npm run build` creates the production build.
- `npm run preview` starts the production server after a successful build.

## Search Engine Verification

Create a local `.env.local` file based on `.env.example` and add your verification tokens:

- `GOOGLE_SITE_VERIFICATION=...`
- `BING_SITE_VERIFICATION=...`

The values are automatically exposed through the Next metadata configuration and will render the required verification meta tags.

## Sitemap Submission

After deployment, submit the sitemap in both platforms:

1. Google Search Console: submit `https://jonasweeks.com/sitemap.xml`
2. Bing Webmaster Tools: submit `https://jonasweeks.com/sitemap.xml`

This repository cannot perform those submissions for you because they require your account access.
