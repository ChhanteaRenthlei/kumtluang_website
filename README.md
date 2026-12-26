# Kumtluang

The company website for Kumtluang (OPC) Private Limited introduces its custom software services and **Work Hands**, a job platform for construction workers and skilled tradespeople.

The site uses Next.js 16, React 19, TypeScript, and Tailwind CSS 4. It builds as a static website.

## Run locally

Install Node.js 20.9 or newer and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No environment variables are required. The initial build needs internet access to download Inter from Google Fonts.

## Update the site

| Change | File or directory |
| --- | --- |
| Company details, navigation, Work Hands content, services, and inquiry topics | [src/lib/site.ts](src/lib/site.ts) |
| Homepage sections and copy | [src/app/page.tsx](src/app/page.tsx) |
| Metadata and fonts | [src/app/layout.tsx](src/app/layout.tsx) |
| Global styles and theme | [src/app/globals.css](src/app/globals.css) |
| Logos and images | [public/images](public/images) |

The [contact form](src/components/ContactForm.tsx) prepares an email addressed to `site.email`. Visitors can open the draft in their email app or copy the message. They must send it themselves.

## Check, build, and preview

```sh
npm run lint
npm run build
npm start
```

- `npm run lint` checks TypeScript types with `tsc --noEmit`.
- `npm run build` exports the site to `out/`.
- `npm start` serves the latest export locally using `npx serve out`. Open the URL printed in the terminal. Rebuild after edits to refresh the preview.

## Deploy

Run `npm run build` and publish the contents of `out/` at the root of a static host. For hosts that build from Git, set the build command to `npm run build` and the publish directory to `out`. No Node.js server is needed in production.
