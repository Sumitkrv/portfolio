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
| `src/components`         | Layout, sections, animations, shadcn/ui source, and the Magic UI theme toggle       |
| `src/app/globals.css`    | Light and dark tokens, typography, and layout styles                                |
| `src/app`                | Site routes, metadata endpoints, favicon, and social share image                    |

Add a résumé PDF at `public/resume.pdf` and rebuild to enable download links in the header, mobile menu, and hero. Both project repositories are linked, as is the public Watch Party demo. Set `demo` in `src/data/projects.ts` when a public demo is available for the Heart Disease Predictor. The detail pages accept optional datasets, methodology, metrics, local figures and captions, and documented outcomes. Store project screenshots in `public/projects` and describe them with meaningful alternative text. Optional research figures can go in `public/images`.

### Contact

The form validates the entered name, email, and message and prepares a `mailto:` draft for the visitor. The visitor sends it from their email app. Visitors can copy the draft or the portfolio email address, or use the direct email link. The site does not submit or store form data and requires no email credentials. Direct delivery from the site would require an email provider, a verified sender, and a server endpoint with validation and spam protection.

## Deploy on Vercel

1. Commit the project and push it to your authorized GitHub repository.
2. Import the repository in Vercel with the Next.js preset and the repository root as the project root. Use Node.js 24.x.
3. Set `SITE_URL` in the Production environment to the final site origin, including `https://`. If omitted, the application uses Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` when exposed. A production origin enables canonical URLs, social previews, and sitemap entries.
4. Deploy and check `/`, both project detail routes, `/robots.txt`, `/sitemap.xml`, `/share-image`, and the project share images at `/share-image/[slug]`. Redeploy after changing the domain or résumé PDF. Pages in Vercel previews include a `noindex` directive. The downloadable PDF also returns a `noindex` header.

No environment variable is required for local development. `.env.example` documents the optional `SITE_URL`. Next.js self-hosts Manrope and DM Mono from their open-source Fontsource packages via `next/font/local`. The hero uses a CSS-styled developer card. Project previews use captures from the running apps and the Watch Party repository, rendered with Next.js Image.

Deployment instructions follow the [Vercel Next.js guide](https://vercel.com/docs/frameworks/full-stack/nextjs) and [Vercel system environment variable reference](https://vercel.com/docs/environment-variables/system-environment-variables). The locally owned UI components follow [shadcn/ui](https://ui.shadcn.com/docs/new) and [Magic UI’s Animated Theme Toggler](https://magicui.design/docs/components/animated-theme-toggler).

## Verification

Run `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run format:check` before deploying. Check the home page and both detail pages in dark and light themes at 320, 375, 390, 768, 1024, 1440, and 1920 CSS pixels. Verify the résumé download, navigation, and the contact form’s email draft and clipboard actions. Local audit reports and screenshots can go in the ignored `.verification` directory.
