import { Folder, Rocket, Send, Shield } from "lucide-react";

const TIPS = [
  {
    icon: <Send className="text-green-600" size={18} />,
    title: "Send requests",
    text: "Pick a method, enter a URL and hit Send. JSON responses are pretty-printed.",
  },
  {
    icon: <Folder className="text-blue-600" size={18} />,
    title: "Organize collections",
    text: "Group requests into nested folders and document them with rich text.",
  },
  {
    icon: <Shield className="text-purple-600" size={18} />,
    title: "Headers & auth",
    text: "Add custom headers, Bearer tokens or Basic auth per request.",
  },
];

/** Shown in the main area when no request or folder is selected. */
export default function WelcomePanel({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <div className="h-full overflow-auto flex items-center justify-center p-6">
      <div className="max-w-xl w-full text-center">
        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <Rocket className="text-white" size={26} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome to Rocket
        </h2>
        <p className="text-gray-500 mb-8">
          Select a request from the sidebar, or create one with{" "}
          <span className="font-medium text-gray-700">New</span>.
          {!isSignedIn &&
            " You're signed out, so new requests are kept in this browser and synced once you sign in."}
        </p>
        <div className="grid gap-3 sm:grid-cols-3 text-left">
          {TIPS.map((tip) => (
            <div
              key={tip.title}
              className="rounded-xl border border-gray-200 bg-white p-4"
            >
              <div className="mb-2">{tip.icon}</div>
              <p className="text-sm font-medium text-gray-900">{tip.title}</p>
              <p className="text-xs text-gray-500 mt-1">{tip.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
