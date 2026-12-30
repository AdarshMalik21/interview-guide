import { useEffect, useState } from "react";
import { pages, useNavigation } from "./stores/navigation";
import { APP_NAME } from "../../shared/constants";
const descriptions = {
  Dashboard: "No session is running. Audio capture is off.",
  "Live Session":
    "Live audio and transcription are unavailable in this version.",
  "Knowledge Base": "Document upload and search are planned for Phase 7.",
  Settings: "There are no configurable options yet.",
};
export default function App() {
  const { page, select } = useNavigation();
  const [status, setStatus] = useState("Checking connection");
  useEffect(() => {
    async function check() {
      try {
        const result = await window.desktop.health();
        setStatus(
          result.status === "ok" ? "Desktop connected" : "Disconnected",
        );
      } catch {
        setStatus("Disconnected");
      }
    }
    void check();
  }, []);
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <aside className="flex w-60 flex-col bg-slate-950 p-5 text-slate-200">
        <div className="my-5 font-semibold text-white">{APP_NAME}</div>
        <nav className="mt-6 space-y-2">
          {pages.map((name) => (
            <button
              key={name}
              aria-current={name === page ? "page" : undefined}
              className="w-full cursor-pointer rounded-lg px-4 py-3 text-left hover:bg-slate-800 aria-[current=page]:bg-teal-800"
              onClick={() => select(name)}
            >
              {name}
            </button>
          ))}
        </nav>
        <div role="status" className="mt-auto text-sm text-slate-300">
          {status}
        </div>
      </aside>
      <main className="p-12">
        <h1 className="text-3xl font-semibold">{page}</h1>
        <p className="mt-4 text-slate-600">{descriptions[page]}</p>
      </main>
    </div>
  );
}
