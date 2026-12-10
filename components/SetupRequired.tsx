import { Rocket } from "lucide-react";

const ENV_HELP: Record<string, string> = {
  NEXT_PUBLIC_CONVEX_URL:
    "Your Convex deployment URL. Run `npx convex dev` locally, or copy it from the Convex dashboard (Settings -> URL & Deploy Key).",
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY:
    "Your Clerk publishable key from the Clerk dashboard (Configure -> API keys).",
};

/**
 * Rendered instead of the app when required public env vars are missing,
 * so a misconfigured deployment shows a clear message instead of crashing.
 */
export default function SetupRequired({ missing }: { missing: string[] }) {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Rocket className="text-white" size={18} />
          </div>
          <h1 className="text-xl font-bold text-gray-900">
            Rocket needs setup
          </h1>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          The following environment variables are not set, so Rocket can&apos;t
          connect to its backend yet:
        </p>
        <ul className="space-y-3 mb-4">
          {missing.map((name) => (
            <li key={name} className="rounded-lg border bg-gray-50 p-3">
              <code className="text-sm font-semibold text-gray-900">
                {name}
              </code>
              <p className="text-xs text-gray-500 mt-1">{ENV_HELP[name]}</p>
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-500">
          Copy <code>.env.example</code> to <code>.env.local</code> for local
          development, or add the variables in your Vercel project settings and
          redeploy. See the README for the full setup.
        </p>
      </div>
    </main>
  );
}
