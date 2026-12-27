# Sumit Kumar Verma’s portfolio

A Next.js App Router portfolio. Page routes and shared styles are in `src/app`.

## Run locally

Use Node.js 24 LTS and npm. On Windows PowerShell, use `npm.cmd` if script execution policy blocks the `npm` shim.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check and run the production build:

```sh
npm run lint
npm run typecheck
npm run format:check
npm run build
npm start
```

## Maintain the portfolio

| Location                 | Purpose                                                                             |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `src/data/portfolio.ts`  | Identity, education, coding achievements, navigation, and social profiles           |
| `src/data/experience.ts` | Internship contributions and technologies                                           |
| `src/data/projects.ts`   | Project summaries, technical case studies, screenshot references, and project links |
| `src/data/skills.ts`     | Technical skills by category                                                        |
| `src/components`         | Layout, sections, animations, theme toggle, and shadcn/ui source                    |
| `src/app/globals.css`    | Light and dark tokens, typography, and layout styles                                |
| `src/app`                | Site routes, metadata endpoints, favicon, and social share image                    |

Add a résumé PDF at `public/resume.pdf` and rebuild to enable viewing from Education and downloading from the hero, header, and mobile menu. The case studies share a layout with responsive diagrams, attributed contributions, screenshots, limitations, and source links. Add verified experiments and results to `src/data/projects.ts`. The project cards and case studies show demo links when the project record includes one. Store screenshots in `public/projects` and provide meaningful alternative text.

### Coding activity

The 550+ DSA milestone and Code Cubicle 2.0 result come from the portfolio résumé. GitHub’s public REST endpoints provide the public repository count and a short feed of recent public events. The browser requests the feed near the coding section. Successful responses are cached for 30 minutes on the server and CDN, and unavailable responses retry after a shorter cache interval. Both profile links continue to work independently of the feed. LeetCode’s profile blocked automated checks, so the page uses the résumé milestone and the profile link for LeetCode. [GitHub Events API](https://docs.github.com/en/rest/activity/events#list-public-events-for-a-user)

### Contact

By default, the form prepares a `mailto:` draft. Visitors can open their email app, copy the draft, email the listed address directly, or use the LinkedIn link. Draft mode requires no accounts, credentials, or server submission.

#### Optional online delivery

1. Set `SITE_URL` to your exact public HTTPS origin in the deployment environment.
2. Use a domain you control in [Resend](https://resend.com/docs/dashboard/domains/introduction). Add the DNS records displayed by Resend and wait for domain verification. Set `CONTACT_FROM_EMAIL` to an address on that domain, then set `RESEND_API_KEY` to a key with sending access. The recipient is the existing portfolio email address.
3. Create a [Cloudflare Turnstile widget](https://developers.cloudflare.com/turnstile/get-started/) for the exact portfolio hostname. Set `CONTACT_TURNSTILE_SITE_KEY` and `CONTACT_TURNSTILE_SECRET_KEY` from the widget settings.
4. Create an [Upstash Redis database](https://upstash.com/docs/redis/overall/getstarted), then set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` from its REST connection settings. Use a database with permissions for `INCR`, `EXPIRE`, and transactions. The endpoint uses one shared budget of ten verified submissions per ten-minute window across server instances.
5. Rebuild and redeploy after setting all variables from [.env.example](.env.example). The Turnstile site key is the public widget identifier. Keep the Resend key, Turnstile secret, and Redis token in deployment secrets.

The optional endpoint validates contact fields, verifies the Turnstile token and hostname, checks the shared rate limit, and submits plaintext email to Resend. It reports success when Resend accepts the message and leaves the email draft mode available during service failures. The contact endpoint does not store submitted form content. Choose free plans if you enable these services and confirm your own usage limits. [Resend email API](https://resend.com/docs/api-reference/emails/send-email) · [Turnstile token validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [Upstash REST API](https://upstash.com/docs/redis/features/restapi)

Vercel previews and custom non-production environments use email drafts.

## Deploy on Vercel

1. Commit the project and push it to your authorized GitHub repository.
2. Import the repository in Vercel with the Next.js preset and the repository root as the project root. Use Node.js 24.x.
3. Set `SITE_URL` in the Production environment to the public site origin, including `https://`, without a path, query, or fragment. If omitted, the application uses Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` when exposed. A valid production origin enables canonical URLs, social previews, and sitemap entries. Pages without a valid production origin and Vercel non-production builds use `noindex`.
4. Open the intended production URL in a signed-out browser and confirm it reaches the portfolio directly. Review Deployment Protection if it redirects to Vercel login. Keep previews protected as appropriate. Verify the home page, both detail pages, the résumé, `/robots.txt`, `/sitemap.xml`, `/share-image`, and the project share images at `/share-image/[slug]`. Rebuild after changing the origin or résumé PDF. The PDF has a `noindex` header.

No environment variable is required for local development. `.env.example` documents the optional `SITE_URL`. Next.js self-hosts Manrope from Fontsource via `next/font/local`. Labels and code use the system monospace stack. The hero includes a diagram of Watch Party’s playback synchronization. Project previews use captures from the running apps and the Watch Party repository, rendered with Next.js Image.

The Watch Party frontend links to a separately hosted demo with a Render backend. The portfolio and its case study render without contacting Render. If the service is idle, allow time for it to start. For a hosting incident, check the backend’s documented `/health` and `/ready` endpoints and its allowed frontend origin. Verify that the frontend serves its SPA entry point for direct visits to invitation routes such as `/room/ABC234`. [Watch Party deployment guide](https://github.com/Sumitkrv/WatchPartyApp/blob/main/docs/DEPLOYMENT.md) · [Render free web services](https://render.com/docs/free#spinning-down-on-idle)

Deployment references include the [Vercel Next.js guide](https://vercel.com/docs/frameworks/full-stack/nextjs), [system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables), and [Deployment Protection](https://vercel.com/docs/deployment-protection). The locally owned UI components follow [shadcn/ui](https://ui.shadcn.com/docs/new).

## Verification

Run `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run format:check` before deploying. With optional delivery credentials unset, run the browser suite against the built site:

```sh
npx playwright install chromium
npm test
```

The suite starts the production build on port 3100. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use an existing Chromium installation. To assert production canonicals and sharing URLs, build with a test HTTPS `SITE_URL` and run the suite with the same value in `SMOKE_CANONICAL_ORIGIN`. The test browser still connects to port 3100 locally. Local audit reports and screenshots can go in the ignored `.verification` directory.
