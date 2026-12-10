# Rocket

Rocket is a lightweight, browser-based API client in the spirit of Postman. Build
HTTP requests, inspect responses, and organize everything into nested
collections that sync to your account in real time.

Built with Next.js (App Router), Convex and Clerk.

## Features

- **Request builder**: all common HTTP methods, a URL bar (press Enter to send),
  a header editor with common-header suggestions and per-row toggles, and a
  Monaco-powered JSON body editor.
- **Auth helpers**: Bearer token and Basic auth, added to the request
  automatically.
- **Response viewer**: status, timing and size; pretty or raw body with syntax
  highlighting (JSON, HTML, XML...); response headers; copy and download.
- **Collections**: nested folders in a tree view with context menus, plus
  rich-text documentation per folder (Tiptap).
- **Realtime sync**: requests and collections are stored in Convex and update
  live across tabs and devices.
- **Works signed out**: requests created while signed out or offline are kept
  in the browser and synced to your account once you sign in.
- **Resizable layout** that remembers its size, with a collapsible sidebar on
  mobile.

## Tech stack

| Area      | Tools                                                    |
| --------- | -------------------------------------------------------- |
| Framework | Next.js 15 (App Router, Turbopack), React 19, TypeScript |
| Backend   | [Convex](https://convex.dev) (database + functions)      |
| Auth      | [Clerk](https://clerk.com) via `ConvexProviderWithClerk` |
| State     | Zustand (offline store), localStorage                    |
| UI        | Tailwind CSS v4, shadcn/ui, Base UI, Radix, lucide-react |
| Editors   | Monaco (`@monaco-editor/react`), Tiptap                  |
| Layout    | `react-resizable-panels`                                 |

## Project structure

```
app/          Next.js app (layout, page, providers, icon)
components/   UI: sidebar, request/response panels, folder panel, editors
convex/       Convex schema, functions (collections.ts, users.ts), auth config
store/        Zustand stores (app status, offline requests)
hooks/, lib/  Helpers (localStorage state, URL/auth utilities)
types/        Shared TypeScript types
```

## Local development

### Prerequisites

- Node.js 20+ and [pnpm](https://pnpm.io)
- A free [Convex](https://dashboard.convex.dev) account
- A free [Clerk](https://dashboard.clerk.com) account

### 1. Install

```bash
pnpm install
cp .env.example .env.local
```

### 2. Set up Clerk

1. Create an application in the [Clerk dashboard](https://dashboard.clerk.com).
2. Copy the **Publishable key** from **Configure → API keys** into
   `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` in `.env.local`.
3. Connect Clerk to Convex: go to **Configure → JWT templates**, create a new
   template from the **Convex** preset and keep its name as `convex` (or
   activate the Convex integration if your dashboard offers it). Copy the
   **Issuer** / Frontend API URL, for example
   `https://your-app.clerk.accounts.dev`. This is your `CLERK_JWT_ISSUER_DOMAIN`.

### 3. Set up Convex

```bash
npx convex dev
```

On the first run this logs you in, creates a project and writes
`CONVEX_DEPLOYMENT` and `NEXT_PUBLIC_CONVEX_URL` to `.env.local`. Leave it
running: it pushes the functions in `convex/` and regenerates types as you edit.

Then tell Convex which Clerk instance to trust (read by `convex/auth.config.ts`):

```bash
npx convex env set CLERK_JWT_ISSUER_DOMAIN https://your-app.clerk.accounts.dev
```

### 4. Run the app

In a second terminal:

```bash
pnpm dev
```

Open http://localhost:3000. If a required variable is missing, the app shows a
setup screen listing what to add instead of crashing. If you can sign in but
the header shows **Not synced**, Convex is rejecting the Clerk token: check the
JWT template name and `CLERK_JWT_ISSUER_DOMAIN`.

### Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `pnpm dev`        | Start the Next.js dev server     |
| `pnpm convex:dev` | Run the Convex dev deployment    |
| `pnpm build`      | Production build                 |
| `pnpm start`      | Serve the production build       |
| `pnpm lint`       | ESLint                           |
| `pnpm typecheck`  | TypeScript (`tsc --noEmit`)      |

## Environment variables

See [`.env.example`](./.env.example) for details on each variable.

| Name                                | Where to set it       | Notes                                                                      |
| ----------------------------------- | --------------------- | -------------------------------------------------------------------------- |
| `NEXT_PUBLIC_CONVEX_URL`            | `.env.local`          | Written by `npx convex dev`. On Vercel it is provided by `npx convex deploy`. |
| `CONVEX_DEPLOYMENT`                 | `.env.local`          | Written by `npx convex dev`. Local only.                                   |
| `CONVEX_DEPLOY_KEY`                 | Vercel                | Production deploy key from the Convex dashboard.                           |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | `.env.local`, Vercel  | Clerk → Configure → API keys.                                              |
| `CLERK_JWT_ISSUER_DOMAIN`           | Convex (not Vercel)   | Issuer of the Clerk `convex` JWT template. Set it on each Convex deployment. |

## Deploying to Vercel

Rocket deploys as a standard Next.js app. The Convex functions are deployed as
part of the Vercel build with `npx convex deploy`.

1. **Prepare the Convex production deployment.** In the
   [Convex dashboard](https://dashboard.convex.dev), open your project, switch
   to the **Production** deployment, then:
   - under **Settings → Environment Variables**, add `CLERK_JWT_ISSUER_DOMAIN`
     (use the issuer of your production Clerk instance if you have one);
   - under **Settings → URL & Deploy Key**, generate a **Production deploy key**.
2. **Import the repository in Vercel** with these settings:

   | Setting          | Value                                  |
   | ---------------- | -------------------------------------- |
   | Framework preset | Next.js                                |
   | Root directory   | `./` (repository root)                 |
   | Install command  | `pnpm install` (auto-detected)         |
   | Build command    | `npx convex deploy --cmd 'pnpm build'` |
   | Output directory | default                                |

3. **Add environment variables** (Project → Settings → Environment Variables):
   - `CONVEX_DEPLOY_KEY`: the production deploy key from step 1
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: your Clerk publishable key

   You don't need to set `NEXT_PUBLIC_CONVEX_URL` on Vercel.
   `npx convex deploy --cmd 'pnpm build'` pushes the Convex functions, then
   runs the Next.js build with `NEXT_PUBLIC_CONVEX_URL` pointing at the
   production deployment.

4. **Deploy.** If you use a production Clerk instance, add your Vercel domain
   to it so sign-in works on the deployed site.

> **Preview deployments:** only use the production deploy key for the
> Production environment. For previews, generate a Convex *preview* deploy key
> and add it as `CONVEX_DEPLOY_KEY` for the Preview environment.

## Known limitations

- Requests are sent straight from the browser with `fetch`, so the target API
  must allow cross-origin requests (CORS). Cookies, and headers the server
  doesn't expose to browsers, can't be shown.
- OAuth 2.0 token fetching isn't implemented yet. Paste an access token as a
  Bearer token instead.
- Environments/variables are not implemented yet.
